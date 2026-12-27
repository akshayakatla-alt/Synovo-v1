import { createDatabase } from "../db.js";
import { getConfig } from "../config.js";
import { bootstrapAdmin } from "../seed.js";

const config = getConfig();
if (!config.adminEmail || !config.adminPassword) {
  console.error("ADMIN_EMAIL and ADMIN_PASSWORD are required.");
  process.exit(1);
}
const db = createDatabase(config.databasePath);
await bootstrapAdmin(db, config);
console.log(`Admin account is ready for ${config.adminEmail}.`);
db.close();
