import { getConfig } from "../config.js";
import { createEmailService } from "../email.js";

const config = getConfig();
const email = createEmailService(config.email);

if (!email.enabled) {
  console.error("SMTP is not configured. Set SMTP_HOST, SMTP_FROM and SMTP_NOTIFY_TO.");
  process.exit(1);
}

try {
  await email.verify();
  console.log("SMTP connection verified. No email was sent.");
} catch (error) {
  console.error(`SMTP verification failed: ${error.message}`);
  process.exit(1);
}
