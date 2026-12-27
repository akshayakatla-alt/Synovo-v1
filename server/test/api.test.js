import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import request from "supertest";
import { createApp } from "../src/app.js";

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "synovo-test-"));
const config = {
  rootDir: tempDir,
  production: false,
  port: 0,
  frontendOrigin: "http://localhost:5173",
  databasePath: path.join(tempDir, "synovo.db"),
  resumeDir: path.join(tempDir, "resumes"),
  backupDir: path.join(tempDir, "backups"),
  sessionSecret: "test-session-secret",
  csrfSecret: "test-csrf-secret",
  adminEmail: "admin@example.test",
  adminPassword: "TestAdminPassword123!",
  adminName: "Test Administrator",
  candidateRetentionDays: 365,
  email: {
    host: "",
    port: 587,
    secure: false,
    user: "",
    pass: "",
    from: "",
    notifyTo: ""
  }
};

const { app, db } = await createApp({ config, serveFrontend: false });
const agent = request.agent(app);

async function csrf() {
  const response = await agent.get("/api/auth/csrf").expect(200);
  return response.body.csrfToken;
}

test.after(() => {
  db.close();
  fs.rmSync(tempDir, { recursive: true, force: true });
});

test("health and active jobs are available", async () => {
  await request(app).get("/api/health").expect(200, { status: "ok" });
  const response = await request(app).get("/api/jobs").expect(200);
  assert.ok(response.body.jobs.length >= 1);
  assert.equal(response.body.jobs[0].accepting_applications, true);
});

test("unsafe public requests require a valid CSRF token", async () => {
  await request(app)
    .post("/api/contact")
    .send({ name: "Test" })
    .expect(403);
});

test("admin endpoints require authentication and reject bad origins", async () => {
  const unauthenticated = request.agent(app);
  await unauthenticated.get("/api/admin/auth/me").expect(401);
  await unauthenticated.get("/api/admin/dashboard").expect(401);
  await unauthenticated.get("/api/admin/applications/1/resume").expect(401);

  const token = await csrfFor(unauthenticated);
  await unauthenticated
    .post("/api/admin/auth/login")
    .set("X-CSRF-Token", token)
    .send({ email: "admin@example.test", password: "IncorrectPassword123!" })
    .expect(401);

  await request(app)
    .get("/api/jobs")
    .set("Origin", "https://untrusted.example")
    .expect(403);
});

test("admin login, session access and logout controls work", async () => {
  const authAgent = request.agent(app);
  const initialToken = await csrfFor(authAgent);
  await authAgent
    .post("/api/admin/auth/login")
    .set("X-CSRF-Token", initialToken)
    .send({ email: "admin@example.test", password: "IncorrectPassword123!" })
    .expect(401);

  const loginToken = await csrfFor(authAgent);
  const login = await authAgent
    .post("/api/admin/auth/login")
    .set("X-CSRF-Token", loginToken)
    .send({ email: "admin@example.test", password: "TestAdminPassword123!" })
    .expect(200);
  await authAgent.get("/api/admin/auth/me").expect(200);

  await authAgent
    .post("/api/admin/auth/logout")
    .set("X-CSRF-Token", login.body.csrfToken)
    .send({})
    .expect(200);
  await authAgent.get("/api/admin/auth/me").expect(401);
});

test("candidate application, status, resume download and interview workflow", async () => {
  const jobs = await request(app).get("/api/jobs").expect(200);
  const job = jobs.body.jobs[0];
  const token = await csrf();
  const application = await agent
    .post("/api/applications")
    .set("X-CSRF-Token", token)
    .field("job_id", String(job.id))
    .field("full_name", "Test Candidate")
    .field("email", "candidate@example.test")
    .field("phone", "1234567890")
    .field("organization", "Test University")
    .field("degree", "B.Tech")
    .field("graduation_year", "2026")
    .field("experience", "Student / Fresher")
    .field("skills", "JavaScript")
    .field("linkedin", "https://example.test/candidate")
    .field("portfolio", "https://example.test/portfolio")
    .field("availability", "Immediately")
    .field("cover_letter", "I want to contribute to Synovo.")
    .field("privacy_consent", "true")
    .attach("resume", Buffer.from("%PDF-1.4\nTest PDF"), {
      filename: "resume.pdf",
      contentType: "application/pdf"
    })
    .expect(201);

  assert.match(application.body.applicationReference, /^SYN-/);

  const loginToken = await csrf();
  const login = await agent
    .post("/api/admin/auth/login")
    .set("X-CSRF-Token", loginToken)
    .send({ email: "admin@example.test", password: "TestAdminPassword123!" })
    .expect(200);
  assert.ok(login.body.csrfToken);

  const adminToken = login.body.csrfToken;
  await agent
    .patch(`/api/admin/applications/${application.body.id}/status`)
    .set("X-CSRF-Token", adminToken)
    .send({ status: "screening" })
    .expect(200);
  await agent
    .patch(`/api/admin/applications/${application.body.id}/status`)
    .set("X-CSRF-Token", adminToken)
    .send({ status: "interview" })
    .expect(200);
  await agent
    .patch(`/api/admin/applications/${application.body.id}/status`)
    .set("X-CSRF-Token", adminToken)
    .send({ status: "offer" })
    .expect(200);

  const download = await agent
    .get(`/api/admin/applications/${application.body.id}/resume`)
    .expect(200);
  assert.match(download.headers["content-type"], /application\/pdf/);
  assert.match(download.headers["content-disposition"], /resume\.pdf/);

  const interview = await agent
    .post("/api/admin/interviews")
    .set("X-CSRF-Token", adminToken)
    .send({
      application_id: application.body.id,
      scheduled_at: "2030-01-01T10:00:00.000Z",
      timezone: "Asia/Kolkata",
      duration_minutes: 45,
      mode: "video",
      location_or_link: "https://example.test/interview",
      interviewer: "Test Interviewer",
      notes: "Test interview"
    })
    .expect(201);
  assert.ok(interview.body.id);
});

test("contact, partnership, admin dashboard and settings work", async () => {
  const token = await csrf();
  const contact = await agent
    .post("/api/contact")
    .set("X-CSRF-Token", token)
    .send({
      name: "Test Contact",
      email: "contact@example.test",
      phone: "1234567890",
      organization: "Test Org",
      enquiry_type: "Software Development",
      subject: "Test project",
      project_requirements: "A website",
      budget: "Optional",
      timeline: "Optional",
      message: "Test message",
      consent: true
    })
    .expect(201);
  assert.ok(contact.body.id);

  const partnership = await agent
    .post("/api/partnerships")
    .set("X-CSRF-Token", token)
    .send({
      name: "Test Partner",
      email: "partner@example.test",
      organization: "Partner Org",
      partnership_type: "Technology Partnership",
      message: "Test partnership",
      consent: true
    })
    .expect(201);
  assert.ok(partnership.body.id);

  const earlyAccess = await agent
    .post("/api/early-access")
    .set("X-CSRF-Token", token)
    .send({
      full_name: "Test Requester",
      work_email: "requester@example.test",
      company_name: "Test Company",
      job_role: "Security Engineer",
      company_size: "51-200",
      ai_security_requirements: "Runtime policy enforcement",
      message: "Test early access request",
      privacy_consent: true
    })
    .expect(201);
  assert.ok(earlyAccess.body.id);

  const loginToken = await csrf();
  const login = await agent
    .post("/api/admin/auth/login")
    .set("X-CSRF-Token", loginToken)
    .send({ email: "admin@example.test", password: "TestAdminPassword123!" })
    .expect(200);
  const adminToken = login.body.csrfToken;

  await agent.get("/api/admin/dashboard").expect(200);
  await agent.get("/api/admin/contacts").expect(200);
  await agent.get("/api/admin/partnerships").expect(200);
  const earlyAccessItems = await agent.get("/api/admin/early-access").expect(200);
  assert.ok(earlyAccessItems.body.items.some((item) => item.id === earlyAccess.body.id));
  await agent
    .patch(`/api/admin/early-access/${earlyAccess.body.id}/status`)
    .set("X-CSRF-Token", adminToken)
    .send({ status: "in_progress" })
    .expect(200);

  const jobCreate = await agent
    .post("/api/admin/jobs")
    .set("X-CSRF-Token", adminToken)
    .send({
      title: "Test Role",
      slug: "test-role",
      department: "Engineering",
      type: "Full-time",
      mode: "Remote",
      description: "Test role description",
      requirements: ["Testing"],
      status: "active",
      accepting_applications: true
    })
    .expect(201);
  assert.ok(jobCreate.body.id);

  await agent
    .patch("/api/admin/settings")
    .set("X-CSRF-Token", adminToken)
    .send({
      full_name: "Updated Administrator",
      current_password: "TestAdminPassword123!",
      new_password: "UpdatedTestPassword123!"
    })
    .expect(200);
});

async function csrfFor(agent) {
  const response = await agent.get("/api/auth/csrf").expect(200);
  return response.body.csrfToken;
}
