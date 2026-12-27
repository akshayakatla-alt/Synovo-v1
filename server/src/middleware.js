import crypto from "node:crypto";

export function requireAdmin(req, res, next) {
  if (!req.session?.adminId) {
    res.status(401).json({ error: "Authentication required." });
    return;
  }
  next();
}

export function csrfProtection(req, res, next) {
  if (!["POST", "PUT", "PATCH", "DELETE"].includes(req.method)) {
    next();
    return;
  }
  const supplied = req.get("X-CSRF-Token");
  if (!supplied || supplied !== req.session?.csrfToken) {
    res.status(403).json({ error: "Invalid or missing CSRF token." });
    return;
  }
  next();
}

export function createCsrfToken(req) {
  const random = crypto.randomBytes(32).toString("hex");
  const token = crypto.createHmac("sha256", req.app.locals.config.csrfSecret)
    .update(`${req.sessionID}:${random}`)
    .digest("hex");
  req.session.csrfToken = token;
  return token;
}

export function audit(db, req, action, targetType, targetId = "", details = {}) {
  db.prepare(`
    INSERT INTO audit_logs (admin_id, action, target_type, target_id, details_json, ip_address, user_agent)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    req.session?.adminId || null,
    action,
    targetType,
    String(targetId),
    JSON.stringify(details),
    req.ip || "",
    req.get("user-agent") || ""
  );
}
