import nodemailer from "nodemailer";

export function createEmailService(config) {
  const enabled = Boolean(config.host && config.from && config.notifyTo);
  if (!enabled) {
    return {
      enabled: false,
      async send() {
        return false;
      },
      async verify() {
        return false;
      }
    };
  }

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: config.user ? { user: config.user, pass: config.pass } : undefined
  });

  return {
    enabled: true,
    async send(subject, text) {
      await transporter.sendMail({
        from: config.from,
        to: config.notifyTo,
        subject,
        text
      });
      return true;
    },
    async verify() {
      await transporter.verify();
      return true;
    }
  };
}
