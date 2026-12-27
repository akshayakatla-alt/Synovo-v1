# SYNOVO Security Controls

## Implemented controls

- bcrypt password hashing.
- server-side session cookies with HttpOnly and SameSite attributes.
- persistent SQLite session storage.
- CSRF token validation for unsafe requests.
- Helmet security headers and CSP.
- CORS origin allow-list.
- login and public endpoint rate limits.
- admin authorization on all administrative endpoints.
- resume size, extension and content validation.
- admin-only resume downloads.
- audit logging for authentication and administrative actions.
- candidate data retention script.

## Production responsibilities

- Use HTTPS and secure cookies.
- Keep session and CSRF secrets stable and private.
- Restrict database and resume directory permissions.
- Use a host-level firewall and private database where available.
- Rotate admin credentials and secrets.
- Monitor audit logs and failed login attempts.
- Schedule database backups and retention purge.
- Configure malware scanning for resumes before accepting high-risk uploads.
- Complete legal review of privacy and retention behavior.

## Not implemented in V1.0

- MFA.
- Password reset email.
- External malware scanning.
- SIEM integration.
- Advanced intrusion detection.
