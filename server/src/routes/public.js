import express from "express";
import { audit, createCsrfToken } from "../middleware.js";
import { applicationReference, clean, validateEmail, validateUrl } from "../utils.js";
import { removeResume, validateResume } from "../storage.js";

export function createPublicRouter({ db, uploadResume, resumeDir, email }) {
  const router = express.Router();

  router.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  router.get("/auth/csrf", (req, res) => {
    res.json({ csrfToken: createCsrfToken(req) });
  });

  router.get("/jobs", (_req, res) => {
    const jobs = db.prepare(`
      SELECT id, title, slug, department, type, mode, description, requirements_json, status, accepting_applications
      FROM jobs
      WHERE status = 'active' AND accepting_applications = 1
      ORDER BY created_at DESC
    `).all().map((job) => ({
      ...job,
      requirements: JSON.parse(job.requirements_json || "[]"),
      accepting_applications: Boolean(job.accepting_applications)
    }));
    res.json({ jobs });
  });

  router.post("/applications", (req, res, next) => {
    uploadResume(req, res, (uploadError) => {
      if (uploadError) {
        res.status(400).json({ error: uploadError.message });
        return;
      }
      next();
    });
  }, (req, res) => {
    try {
      validateResume(req.file);
      const body = req.body;
      const required = [
        "job_id", "full_name", "email", "phone", "organization",
        "experience", "skills", "cover_letter", "privacy_consent"
      ];
      if (required.some((field) => !clean(body[field]))) {
        removeResume(req.file.path, resumeDir);
        res.status(400).json({ error: "Please complete all required application fields." });
        return;
      }
      if (!validateEmail(body.email)) {
        removeResume(req.file.path, resumeDir);
        res.status(400).json({ error: "Enter a valid email address." });
        return;
      }
      if (!validateUrl(body.linkedin) || !validateUrl(body.portfolio)) {
        removeResume(req.file.path, resumeDir);
        res.status(400).json({ error: "LinkedIn and portfolio URLs must be valid HTTP(S) URLs." });
        return;
      }

      const job = db.prepare("SELECT id, title FROM jobs WHERE id = ? AND status = 'active' AND accepting_applications = 1")
        .get(Number(body.job_id));
      if (!job) {
        removeResume(req.file.path, resumeDir);
        res.status(400).json({ error: "The selected role is not currently accepting applications." });
        return;
      }

      const reference = applicationReference();
      const result = db.prepare(`
        INSERT INTO applications (
          application_reference, job_id, full_name, email, phone, organization,
          degree, graduation_year, experience, skills, linkedin, portfolio,
          availability, cover_letter, privacy_consent, resume_path,
          resume_original_name, resume_mime, resume_size
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?)
      `).run(
        reference,
        job.id,
        clean(body.full_name),
        clean(body.email).toLowerCase(),
        clean(body.phone),
        clean(body.organization),
        clean(body.degree),
        body.graduation_year ? Number(body.graduation_year) : null,
        clean(body.experience),
        clean(body.skills),
        clean(body.linkedin),
        clean(body.portfolio),
        clean(body.availability),
        clean(body.cover_letter),
        req.file.path,
        req.file.originalname,
        req.file.mimetype,
        req.file.size
      );

      audit(db, req, "application.submitted", "application", result.lastInsertRowid, {
        reference,
        jobId: job.id
      });
      email.send(
        "New SYNOVO application",
        `A new application was submitted for ${job.title}. Reference: ${reference}`
      ).catch((error) => console.error("Application email notification failed:", error.message));

      res.status(201).json({
        id: result.lastInsertRowid,
        applicationReference: reference
      });
    } catch (error) {
      if (req.file) removeResume(req.file.path, resumeDir);
      res.status(400).json({ error: error.message || "Application could not be submitted." });
    }
  });

  router.post("/contact", (req, res) => {
    const body = req.body;
    if (!clean(body.name) || !validateEmail(body.email) || !clean(body.enquiry_type)
      || !clean(body.subject) || !clean(body.message) || body.consent !== true) {
      res.status(400).json({ error: "Please complete the required enquiry fields and consent." });
      return;
    }
    const result = db.prepare(`
      INSERT INTO contact_enquiries (
        name, email, phone, organization, enquiry_type, subject,
        project_requirements, budget, timeline, message, consent
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `).run(
      clean(body.name),
      clean(body.email).toLowerCase(),
      clean(body.phone),
      clean(body.organization),
      clean(body.enquiry_type),
      clean(body.subject),
      clean(body.project_requirements),
      clean(body.budget),
      clean(body.timeline),
      clean(body.message)
    );
    audit(db, req, "contact.submitted", "contact", result.lastInsertRowid);
    email.send("New SYNOVO contact enquiry", `A new contact enquiry was submitted. Reference: ${result.lastInsertRowid}`)
      .catch((error) => console.error("Contact email notification failed:", error.message));
    res.status(201).json({ id: result.lastInsertRowid });
  });

  router.post("/partnerships", (req, res) => {
    const body = req.body;
    if (!clean(body.name) || !validateEmail(body.email) || !clean(body.organization)
      || !clean(body.partnership_type) || !clean(body.message) || body.consent !== true) {
      res.status(400).json({ error: "Please complete the required partnership fields and consent." });
      return;
    }
    const result = db.prepare(`
      INSERT INTO partnership_enquiries (
        name, email, phone, organization, partnership_type, message, consent
      ) VALUES (?, ?, ?, ?, ?, ?, 1)
    `).run(
      clean(body.name),
      clean(body.email).toLowerCase(),
      clean(body.phone),
      clean(body.organization),
      clean(body.partnership_type),
      clean(body.message)
    );
    audit(db, req, "partnership.submitted", "partnership", result.lastInsertRowid);
    email.send("New SYNOVO partnership enquiry", `A new partnership enquiry was submitted. Reference: ${result.lastInsertRowid}`)
      .catch((error) => console.error("Partnership email notification failed:", error.message));
    res.status(201).json({ id: result.lastInsertRowid });
  });

  router.post("/early-access", (req, res) => {
    const body = req.body;
    const required = [
      "full_name", "work_email", "company_name", "job_role",
      "company_size", "ai_security_requirements"
    ];
    if (required.some((field) => !clean(body[field]))
      || !validateEmail(body.work_email) || body.privacy_consent !== true) {
      res.status(400).json({ error: "Complete the required fields and confirm privacy consent." });
      return;
    }
    const result = db.prepare(`
      INSERT INTO early_access_requests (
        full_name, work_email, company_name, job_role, company_size,
        ai_security_requirements, message, privacy_consent
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 1)
    `).run(
      clean(body.full_name),
      clean(body.work_email).toLowerCase(),
      clean(body.company_name),
      clean(body.job_role),
      clean(body.company_size),
      clean(body.ai_security_requirements),
      clean(body.message)
    );
    audit(db, req, "early_access.submitted", "early_access", result.lastInsertRowid);
    email.send("New SYNOVO early access request", `A new early access request was submitted. Reference: ${result.lastInsertRowid}`)
      .catch((error) => console.error("Early access email notification failed:", error.message));
    res.status(201).json({ id: result.lastInsertRowid });
  });

  return router;
}
