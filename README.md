# SYNOVO V1.0

SYNOVO is a React/Vite frontend with a Node/Express backend and persistent SQLite database. The V1.0 scope covers the public company website, careers portal, candidate applications, secure resume storage, contact and partnership enquiries, and secure administration.

Synovo AI and Synovo BlastRadius remain frontend product previews and are not part of the V1.0 backend scope.

## Requirements

- Node.js 22 or newer
- npm
- Windows, Linux or macOS

## Local development

1. Copy `.env.example` to `.env`.
2. Set a secure `SESSION_SECRET`, `CSRF_SECRET`, `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
3. Install dependencies:

   `npm install`

4. Run both servers:

   `npm run dev`

The frontend runs on `http://localhost:5173`. The backend runs on `http://localhost:5000`.

To run only the backend:

`npm run dev:backend`

Do not start a second Vite server when one is already running.

## Available scripts

- `npm run dev` — run frontend and backend together.
- `npm run dev:frontend` — run Vite only.
- `npm run dev:backend` — run the backend with Node watch mode.
- `npm run build` — create the production frontend build.
- `npm run lint` — lint frontend and backend source.
- `npm test` — run backend API automated tests.
- `npm start` — run the production server.
- `npm run create-admin` — create the initial admin account from environment variables.
- `npm run backup` — create a SQLite database backup.
- `npm run retention:purge` — purge candidate records after the configured retention period.
- `npm run email:check` — verify SMTP connectivity without sending email.

## Environment variables

See `.env.example`.

Production requires:

- `SESSION_SECRET`
- `CSRF_SECRET`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `FRONTEND_ORIGIN`
- `DATABASE_PATH`
- `RESUME_DIR`
- `BACKUP_DIR`

SMTP variables are optional. When absent, email notification delivery is disabled.

For exact production and SMTP setup instructions, see `docs/DEPLOYMENT.md`.

## API contract

The frontend uses `VITE_API_URL`, defaulting to `http://localhost:5000/api`.

Public endpoints:

- `GET /api/health`
- `GET /api/auth/csrf`
- `GET /api/jobs`
- `POST /api/applications`
- `POST /api/contact`
- `POST /api/partnerships`
- `POST /api/early-access`

Admin endpoints:

- `POST /api/admin/auth/login`
- `GET /api/admin/auth/me`
- `POST /api/admin/auth/logout`
- `GET /api/admin/dashboard`
- `GET /api/admin/applications`
- `PATCH /api/admin/applications/:id/status`
- `GET /api/admin/applications/:id/resume`
- `GET /api/admin/jobs`
- `POST /api/admin/jobs`
- `PATCH /api/admin/jobs/:id`
- `GET /api/admin/interviews`
- `POST /api/admin/interviews`
- `PATCH /api/admin/interviews/:id`
- `GET /api/admin/contacts`
- `PATCH /api/admin/contacts/:id/status`
- `GET /api/admin/partnerships`
- `PATCH /api/admin/partnerships/:id/status`
- `GET /api/admin/early-access`
- `PATCH /api/admin/early-access/:id/status`
- `GET /api/admin/settings`
- `PATCH /api/admin/settings`

All unsafe requests require a CSRF token obtained from `/api/auth/csrf`.

## Database and storage

SQLite is used for portable local and low-cost deployment. The database is created and migrated automatically on server startup.

Resume files are stored on the local filesystem under `RESUME_DIR`. For production, mount a persistent volume at the configured resume directory.

Database backups:

`npm run backup`

The backup script writes to `BACKUP_DIR`.

Candidate retention:

`npm run retention:purge`

The script deletes applications and resume files older than `CANDIDATE_RETENTION_DAYS`.

Run retention and backup commands on a scheduled deployment job or host cron service.

## Security

- bcrypt password hashing
- server-side session cookies
- SQLite session persistence
- CSRF token validation
- Helmet CSP and security headers
- CORS allow-list
- login and public endpoint rate limits
- 5 MB resume limit
- PDF/DOCX extension and content validation
- admin-only resume downloads
- audit logs for authentication and administrative actions

Production should terminate TLS at the hosting platform or reverse proxy.

## Deployment

The root `Dockerfile` builds the frontend and runs the API server.

Local container deployment:

`docker compose up --build`

The compose configuration mounts a persistent volume for database, resumes and backups.

`render.yaml` provides a low-cost Render deployment template with a persistent disk. Set `FRONTEND_ORIGIN`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` in the hosting dashboard.

## Testing

Run:

- `npm run lint`
- `npm test`
- `npm run build`

The backend test suite uses a temporary SQLite database and temporary resume directory. It does not send real email or contact external services.

## Founder review

The privacy policy, terms and candidate privacy notice are drafts under `/privacy`, `/terms` and `/candidate-privacy`. They require founder and legal review before public launch.
