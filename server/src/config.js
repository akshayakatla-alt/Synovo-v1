import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

export function getConfig(env = process.env) {
  const production = env.NODE_ENV === "production";
  const databasePath = path.resolve(rootDir, env.DATABASE_PATH || "server/data/synovo.db");
  const resumeDir = path.resolve(rootDir, env.RESUME_DIR || "server/data/resumes");
  const backupDir = path.resolve(rootDir, env.BACKUP_DIR || "server/data/backups");

  return {
    rootDir,
    production,
    port: Number(env.PORT || 5000),
    frontendOrigin: env.FRONTEND_ORIGIN || "http://localhost:5173",
    databasePath,
    resumeDir,
    backupDir,
    sessionSecret: env.SESSION_SECRET || (production ? "" : "development-session-secret"),
    csrfSecret: env.CSRF_SECRET || (production ? "" : "development-csrf-secret"),
    adminEmail: env.ADMIN_EMAIL || "",
    adminPassword: env.ADMIN_PASSWORD || "",
    adminName: env.ADMIN_NAME || "Synovo Administrator",
    candidateRetentionDays: Number(env.CANDIDATE_RETENTION_DAYS || 365),
    email: {
      host: env.SMTP_HOST || "",
      port: Number(env.SMTP_PORT || 587),
      secure: env.SMTP_SECURE === "true",
      user: env.SMTP_USER || "",
      pass: env.SMTP_PASS || "",
      from: env.SMTP_FROM || "",
      notifyTo: env.SMTP_NOTIFY_TO || ""
    }
  };
}
