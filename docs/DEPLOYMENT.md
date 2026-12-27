# SYNOVO Deployment

## Recommended low-cost architecture

- One container for the frontend and API.
- Persistent disk mounted at `/app/server/data`.
- SQLite database at `/app/server/data/synovo.db`.
- Resume files at `/app/server/data/resumes`.
- Backups at `/app/server/data/backups`.
- TLS terminated by the hosting provider.

## Docker Compose

Create `.env` from `.env.example`, set secure secrets and admin credentials, then validate the configuration:

`docker compose config`

The compose file uses `${ENV_FILE:-.env}`. To validate a different environment file:

`$env:ENV_FILE=".env"; docker compose config`

Start the container:

`docker compose up --build -d`

The compose volume preserves database and resume files across container recreation.

Docker is not required for deployment. On a Node 22 host, an alternative is:

1. Install dependencies: `npm ci`
2. Build the frontend: `npm run build`
3. Set `NODE_ENV=production` and the required environment variables.
4. Start the server: `npm start`
5. Reverse proxy the application through HTTPS and persist the configured database, resume and backup directories.

The production server serves both the built frontend and API from the same process.

## Render

The root `render.yaml` describes a Docker web service with a 1 GB persistent disk.

Set these values in the Render dashboard:

- `FRONTEND_ORIGIN` — the public SYNOVO URL.
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `SMTP_*` values if email notifications are needed.

The deployment template generates session and CSRF secrets. Keep them stable across deploys.

## Production environment

Do not commit `.env` or place real credentials in source control.

Required values:

- `NODE_ENV=production`
- `PORT=5000` (or the host-provided port)
- `FRONTEND_ORIGIN=https://your-public-domain.example`
- `SESSION_SECRET=<long random value>`
- `CSRF_SECRET=<different long random value>`
- `ADMIN_EMAIL=<approved administrator email>`
- `ADMIN_PASSWORD=<strong initial administrator password>`
- `DATABASE_PATH=<persistent database path>`
- `RESUME_DIR=<persistent resume directory>`
- `BACKUP_DIR=<persistent backup directory>`

Generate independent secrets with Node:

`node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

Run the command twice and place the two results in `SESSION_SECRET` and `CSRF_SECRET`.

The server loads `.env` automatically for `npm start`, `npm run dev:backend`, and the admin/backup/retention scripts. Docker Compose loads its `env_file` directly.

## SMTP readiness

SMTP is optional. Email notifications remain disabled until `SMTP_HOST`, `SMTP_FROM`, and `SMTP_NOTIFY_TO` are set.

Exact variables:

- `SMTP_HOST=<approved SMTP server host>`
- `SMTP_PORT=587` (or the provider-approved port)
- `SMTP_SECURE=false` for STARTTLS on port 587, or `true` for implicit TLS
- `SMTP_USER=<SMTP username, if authentication is required>`
- `SMTP_PASS=<SMTP password or app password, if authentication is required>`
- `SMTP_FROM=<verified sender address>`
- `SMTP_NOTIFY_TO=<approved notification recipient>`

After setting the variables, verify the connection without sending an email:

`npm run email:check`

The command exits unsuccessfully if SMTP is not configured or the connection cannot be verified. It does not send an email. Confirm sender verification and recipient allow-listing with the SMTP provider before enabling notifications.

## Backups

Run `npm run backup` on a scheduled host job. Copy backups outside the application host for disaster recovery.

## Candidate retention

Run `npm run retention:purge` on a scheduled host job. Set `CANDIDATE_RETENTION_DAYS` to the approved founder/legal period.

## Production checklist

- Set a public domain and `FRONTEND_ORIGIN`.
- Set secure session and CSRF secrets.
- Set initial admin credentials.
- Validate SMTP with `npm run email:check` without sending real email.
- Mount persistent storage.
- Configure HTTPS.
- Configure backups.
- Configure retention scheduling.
- Configure SMTP only after sender verification.
- Run build, lint and tests.
- Verify login, application submission, resume download and contact workflows.
