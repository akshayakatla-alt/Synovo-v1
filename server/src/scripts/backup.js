import fs from "node:fs";
import path from "node:path";
import { createDatabase } from "../db.js";
import { getConfig } from "../config.js";

const config = getConfig();
fs.mkdirSync(config.backupDir, { recursive: true });
const db = createDatabase(config.databasePath);
const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
const destination = path.join(config.backupDir, `synovo-${timestamp}.db`);
await db.backup(destination);
db.close();
console.log(`Database backup created: ${destination}`);
