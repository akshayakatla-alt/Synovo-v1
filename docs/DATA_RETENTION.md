# SYNOVO Data Retention

## Candidate data

Candidate applications and resume files are retained for `CANDIDATE_RETENTION_DAYS`, defaulting to 365 days.

Run:

`npm run retention:purge`

The command deletes application records and their resume files older than the configured period.

## Database backups

Run:

`npm run backup`

Backups are written to `BACKUP_DIR`. Retain backups according to the approved backup policy and remove them securely when expired.

## Founder/legal review

Before public launch, confirm:

- Candidate retention period.
- Resume retention period.
- Backup retention period.
- Candidate deletion request process.
- Applicable regional privacy requirements.
- Legal entity and official contact details.
