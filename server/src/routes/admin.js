import express from "express";
import bcrypt from "bcryptjs";
import path from "node:path";
import fs from "node:fs";
import { audit, createCsrfToken, requireAdmin } from "../middleware.js";
import { clean, isIsoDate, parseJson } from "../utils.js";

const applicationTransitions = {
  new: ["screening", "rejected", "withdrawn"],
  screening: ["interview", "offer", "rejected", "withdrawn"],
  interview: ["offer", "rejected", "withdrawn"],
  offer: ["rejected", "withdrawn"],
  rejected: [],
  withdrawn: []
};

export function createAdminRouter({ db, resumeDir }) {
  const router = express.Router();

  router.post("/auth/login", async (req, res) => {
    const email = clean(req.body.email).toLowerCase();
    const password = clean(req.body.password);
    const admin = db.prepare("SELECT * FROM admins WHERE email = ?").get(email);
    if (!admin || !await bcrypt.compare(password, admin.password_hash)) {
      audit(db, req, "admin.login.failed", "admin", "", { email });
      res.status(401).json({ error: "Invalid email or password." });
      return;
    }
    req.session.regenerate((error) => {
      if (error) {
        res.status(500).json({ error: "Could not create a secure session." });
        return;
      }
      req.session.adminId = admin.id;
      req.session.save((saveError) => {
        if (saveError) {
          res.status(500).json({ error: "Could not save the secure session." });
          return;
        }
        const csrfToken = createCsrfToken(req);
        audit(db, req, "admin.login", "admin", admin.id);
        res.json({
          admin: { id: admin.id, email: admin.email, full_name: admin.full_name },
          csrfToken
        });
      });
    });
  });

  router.get("/auth/me", requireAdmin, (req, res) => {
    const admin = db.prepare("SELECT id, email, full_name FROM admins WHERE id = ?").get(req.session.adminId);
    if (!admin) {
      res.status(401).json({ error: "Authentication required." });
      return;
    }
    res.json({ admin });
  });

  router.post("/auth/logout", requireAdmin, (req, res) => {
    const adminId = req.session.adminId;
    req.session.destroy((error) => {
      if (error) {
        res.status(500).json({ error: "Could not end the session." });
        return;
      }
      res.clearCookie("synovo.sid");
      audit(db, req, "admin.logout", "admin", adminId);
      res.json({ ok: true });
    });
  });

  router.use(requireAdmin);

  router.get("/dashboard", (_req, res) => {
    const totals = {
      applications: db.prepare("SELECT COUNT(*) AS count FROM applications").get().count,
      activeJobs: db.prepare("SELECT COUNT(*) AS count FROM jobs WHERE status = 'active'").get().count,
      enquiries: db.prepare("SELECT COUNT(*) AS count FROM contact_enquiries").get().count,
      interviews: db.prepare("SELECT COUNT(*) AS count FROM interviews WHERE status = 'scheduled'").get().count,
      earlyAccess: db.prepare("SELECT COUNT(*) AS count FROM early_access_requests").get().count
    };
    const applicationStatuses = db.prepare(`
      SELECT status, COUNT(*) AS count FROM applications GROUP BY status ORDER BY status
    `).all();
    res.json({ totals, applicationStatuses });
  });

  router.get("/applications", (_req, res) => {
    const items = db.prepare(`
      SELECT a.id, a.application_reference, a.full_name, a.email, a.phone, a.organization,
             a.degree, a.graduation_year, a.experience, a.skills, a.linkedin, a.portfolio,
             a.availability, a.cover_letter, a.status, a.created_at,
             j.title AS job_title
      FROM applications a JOIN jobs j ON j.id = a.job_id
      ORDER BY a.created_at DESC
    `).all();
    res.json({ items });
  });

  router.patch("/applications/:id/status", (req, res) => {
    const application = db.prepare("SELECT id, status FROM applications WHERE id = ?").get(req.params.id);
    const status = clean(req.body.status);
    if (!application || !applicationTransitions[application.status]?.includes(status)) {
      res.status(400).json({ error: "Invalid application status transition." });
      return;
    }
    db.prepare("UPDATE applications SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?")
      .run(status, application.id);
    audit(db, req, "application.status.changed", "application", application.id, { status });
    res.json({ ok: true });
  });

  router.get("/applications/:id/resume", (req, res, next) => {
    const application = db.prepare(`
      SELECT resume_path, resume_original_name, resume_mime FROM applications WHERE id = ?
    `).get(req.params.id);
    if (!application) {
      res.status(404).json({ error: "Application not found." });
      return;
    }
    const resolved = path.resolve(application.resume_path);
    const root = path.resolve(resumeDir);
    if (!resolved.startsWith(`${root}${path.sep}`) || !fs.existsSync(resolved)) {
      res.status(404).json({ error: "Resume file not found." });
      return;
    }
    audit(db, req, "application.resume.downloaded", "application", req.params.id);
    res.setHeader("Content-Type", application.resume_mime);
    const downloadName = path.basename(application.resume_original_name).replace(/["\\\r\n]/g, "_");
    res.setHeader("Content-Disposition", `attachment; filename="${downloadName}"`);
    const stream = fs.createReadStream(resolved);
    stream.once("error", (error) => {
      if (!res.headersSent) {
        next(error);
        return;
      }
      res.destroy(error);
    });
    stream.pipe(res);
  });

  router.get("/jobs", (_req, res) => {
    const jobs = db.prepare("SELECT * FROM jobs ORDER BY created_at DESC").all().map((job) => ({
      ...job,
      requirements: parseJson(job.requirements_json),
      accepting_applications: Boolean(job.accepting_applications)
    }));
    res.json({ jobs });
  });

  router.post("/jobs", (req, res) => {
    const body = req.body;
    const requirements = Array.isArray(body.requirements) ? body.requirements : [];
    if (!clean(body.title) || !clean(body.slug) || !clean(body.department)
      || !clean(body.type) || !clean(body.mode) || !clean(body.description)
      || !requirements.length) {
      res.status(400).json({ error: "Complete all required job fields." });
      return;
    }
    try {
      const result = db.prepare(`
        INSERT INTO jobs (title, slug, department, type, mode, description, requirements_json, status, accepting_applications)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        clean(body.title), clean(body.slug), clean(body.department), clean(body.type),
        clean(body.mode), clean(body.description), JSON.stringify(requirements),
        body.status === "active" ? "active" : "inactive",
        body.accepting_applications ? 1 : 0
      );
      audit(db, req, "job.created", "job", result.lastInsertRowid);
      res.status(201).json({ id: result.lastInsertRowid });
    } catch {
      res.status(409).json({ error: "A job with that slug already exists." });
    }
  });

  router.patch("/jobs/:id", (req, res) => {
    const current = db.prepare("SELECT * FROM jobs WHERE id = ?").get(req.params.id);
    if (!current) {
      res.status(404).json({ error: "Job not found." });
      return;
    }
    const body = req.body;
    const payload = {
      title: body.title !== undefined ? clean(body.title) : current.title,
      slug: body.slug !== undefined ? clean(body.slug) : current.slug,
      department: body.department !== undefined ? clean(body.department) : current.department,
      type: body.type !== undefined ? clean(body.type) : current.type,
      mode: body.mode !== undefined ? clean(body.mode) : current.mode,
      description: body.description !== undefined ? clean(body.description) : current.description,
      requirements_json: body.requirements !== undefined
        ? JSON.stringify(body.requirements)
        : current.requirements_json,
      status: body.status !== undefined ? (body.status === "active" ? "active" : "inactive") : current.status,
      accepting_applications: body.accepting_applications !== undefined
        ? (body.accepting_applications ? 1 : 0)
        : current.accepting_applications
    };
    try {
      db.prepare(`
        UPDATE jobs SET title=?, slug=?, department=?, type=?, mode=?, description=?,
          requirements_json=?, status=?, accepting_applications=?, updated_at=CURRENT_TIMESTAMP
        WHERE id=?
      `).run(
        payload.title, payload.slug, payload.department, payload.type, payload.mode,
        payload.description, payload.requirements_json, payload.status,
        payload.accepting_applications, current.id
      );
      audit(db, req, "job.updated", "job", current.id);
      res.json({ ok: true });
    } catch {
      res.status(409).json({ error: "A job with that slug already exists." });
    }
  });

  router.get("/interviews", (_req, res) => {
    const interviews = db.prepare(`
      SELECT i.*, a.full_name, j.title AS job_title
      FROM interviews i
      JOIN applications a ON a.id = i.application_id
      JOIN jobs j ON j.id = a.job_id
      ORDER BY i.scheduled_at DESC
    `).all();
    res.json({ interviews });
  });

  router.post("/interviews", (req, res) => {
    const body = req.body;
    if (!Number(body.application_id) || !isIsoDate(body.scheduled_at)
      || !clean(body.timezone) || !clean(body.mode)) {
      res.status(400).json({ error: "Complete the required interview fields." });
      return;
    }
    const application = db.prepare("SELECT id FROM applications WHERE id = ?").get(Number(body.application_id));
    if (!application) {
      res.status(404).json({ error: "Application not found." });
      return;
    }
    const result = db.prepare(`
      INSERT INTO interviews (
        application_id, scheduled_at, timezone, duration_minutes, mode,
        location_or_link, interviewer, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      application.id,
      new Date(body.scheduled_at).toISOString(),
      clean(body.timezone),
      Number(body.duration_minutes) || 45,
      clean(body.mode),
      clean(body.location_or_link),
      clean(body.interviewer),
      clean(body.notes)
    );
    audit(db, req, "interview.scheduled", "interview", result.lastInsertRowid);
    res.status(201).json({ id: result.lastInsertRowid });
  });

  router.patch("/interviews/:id", (req, res) => {
    const status = clean(req.body.status);
    if (!["scheduled", "completed", "cancelled", "no_show"].includes(status)) {
      res.status(400).json({ error: "Invalid interview status." });
      return;
    }
    const result = db.prepare("UPDATE interviews SET status=?, updated_at=CURRENT_TIMESTAMP WHERE id=?")
      .run(status, req.params.id);
    if (!result.changes) {
      res.status(404).json({ error: "Interview not found." });
      return;
    }
    audit(db, req, "interview.status.changed", "interview", req.params.id, { status });
    res.json({ ok: true });
  });

  router.get("/contacts", (_req, res) => {
    res.json({ items: db.prepare("SELECT * FROM contact_enquiries ORDER BY created_at DESC").all() });
  });

  router.patch("/contacts/:id/status", (req, res) => {
    updateRequestStatus(db, req, res, "contact_enquiries", "contact");
  });

  router.get("/partnerships", (_req, res) => {
    res.json({ items: db.prepare("SELECT * FROM partnership_enquiries ORDER BY created_at DESC").all() });
  });

  router.patch("/partnerships/:id/status", (req, res) => {
    updateRequestStatus(db, req, res, "partnership_enquiries", "partnership");
  });

  router.get("/early-access", (_req, res) => {
    res.json({ items: db.prepare("SELECT * FROM early_access_requests ORDER BY created_at DESC").all() });
  });

  router.patch("/early-access/:id/status", (req, res) => {
    updateRequestStatus(db, req, res, "early_access_requests", "early_access");
  });

  router.get("/settings", (req, res) => {
    const admin = db.prepare("SELECT id, email, full_name FROM admins WHERE id = ?").get(req.session.adminId);
    res.json({
      admin,
      integrations: {
        emailEnabled: Boolean(req.app.locals.email.enabled),
        aiEnabled: false,
        aiProvider: "none"
      }
    });
  });

  router.patch("/settings", async (req, res) => {
    const admin = db.prepare("SELECT * FROM admins WHERE id = ?").get(req.session.adminId);
    const fullName = clean(req.body.full_name);
    if (!fullName) {
      res.status(400).json({ error: "Full name is required." });
      return;
    }
    let passwordHash = admin.password_hash;
    if (req.body.new_password) {
      if (!req.body.current_password || !await bcrypt.compare(req.body.current_password, admin.password_hash)) {
        res.status(400).json({ error: "Current password is incorrect." });
        return;
      }
      if (String(req.body.new_password).length < 8) {
        res.status(400).json({ error: "New password must be at least 8 characters." });
        return;
      }
      passwordHash = await bcrypt.hash(req.body.new_password, 12);
    }
    db.prepare("UPDATE admins SET full_name=?, password_hash=?, updated_at=CURRENT_TIMESTAMP WHERE id=?")
      .run(fullName, passwordHash, admin.id);
    audit(db, req, "admin.settings.updated", "admin", admin.id);
    res.json({ ok: true });
  });

  return router;
}

function updateRequestStatus(db, req, res, table, targetType) {
  const status = clean(req.body.status);
  if (!["new", "in_progress", "closed"].includes(status)) {
    res.status(400).json({ error: "Invalid request status." });
    return;
  }
  const result = db.prepare(`UPDATE ${table} SET status=?, updated_at=CURRENT_TIMESTAMP WHERE id=?`)
    .run(status, req.params.id);
  if (!result.changes) {
    res.status(404).json({ error: "Request not found." });
    return;
  }
  audit(db, req, `${targetType}.status.changed`, targetType, req.params.id, { status });
  res.json({ ok: true });
}
