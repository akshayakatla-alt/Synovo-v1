import fs from "node:fs";
import path from "node:path";
import { createDatabase } from "../db.js";
import { getConfig } from "../config.js";

const config = getConfig();
const db = createDatabase(config.databasePath);
const cutoff = new Date(Date.now() - config.candidateRetentionDays * 24 * 60 * 60 * 1000)
  .toISOString();
const applications = db.prepare(`
  SELECT id, resume_path FROM applications WHERE created_at < ?
`).all(cutoff);
const remove = db.transaction(() => {
  for (const application of applications) {
    db.prepare("DELETE FROM applications WHERE id = ?").run(application.id);
    if (application.resume_path) {
      const resolved = path.resolve(application.resume_path);
      const root = path.resolve(config.resumeDir);
      if (resolved.startsWith(`${root}${path.sep}`)) {
        fs.rmSync(resolved, { force: true });
      }
    }
  }
});
remove();
db.close();
console.log(`Purged ${applications.length} candidate records older than ${config.candidateRetentionDays} days.`);
