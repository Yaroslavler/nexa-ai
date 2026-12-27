# Deployment guide

## Current deployment posture
This repository is prepared for a container-based deployment, but it is not deployed. Choose a hosting provider and a Russian data region only after reviewing the data-flow and personal-data obligations. Do not collect real customer data until the legal and infrastructure checks are complete.

## Required infrastructure
- Linux host or managed container platform with Docker support.
- PostgreSQL 15+ in the approved region, with private networking and automated encrypted backups.
- Redis with authentication and private networking when the background worker is introduced.
- Private S3-compatible object storage in an approved region for user uploads and generated files.
- TLS termination, domain and DNS.
- Secret manager for DATABASE_URL, session/auth secrets and future provider credentials.
- Monitoring, alerting and a tested restore procedure.

## Environment
Set these variables in the host secret manager (not in Git):
- DATABASE_URL
- DATABASE_SSL=true when the database endpoint requires TLS
- APP_ENV=production
- NEXT_PUBLIC_APP_URL=https://your-domain.example

The sample .env file is for local development only. Replace all local credentials before any shared environment.

## Database bootstrap
Create a fresh PostgreSQL database and apply migrations in order using a restricted migration role:

```bash
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f db/migrations/0001_initial.sql
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f db/migrations/0002_auth_password.sql
```

The application role should not own the schema and should receive only the privileges it needs. Keep migration credentials separate from runtime credentials.

## Container
Build with `docker build -t nexa-ai:<release> .` and run with the production environment injected by the platform. Put the app behind HTTPS. Do not expose PostgreSQL or Redis ports publicly.

## Health checks
- `GET /api/health` is a liveness endpoint and does not require the database.
- `GET /api/health/ready` checks PostgreSQL connectivity and returns HTTP 503 when unavailable.

## Before opening registration
- Configure rate limiting at the edge for login and registration.
- Add email verification and password reset with short-lived, single-use tokens.
- Configure abuse monitoring, logging redaction and alerting.
- Complete security testing and backup restore drills.
- Review privacy notice, consent, data localization and cross-border transfer plan with qualified Russian counsel.

## Not enabled
AI provider execution, payment creation/webhooks, credit top-ups, production object storage and public registration must not be enabled until provider agreements, data processing and billing controls are implemented and tested.
