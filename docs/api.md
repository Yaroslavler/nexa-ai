# API reference (initial backend)

All endpoints are same-origin. JSON request bodies are validated server-side. User IDs are always derived from the session cookie.

## Authentication
- `POST /api/auth/register` — `{ email, password, displayName? }`; password minimum 12 characters.
- `POST /api/auth/login` — `{ email, password }`.
- `POST /api/auth/logout` — revokes the current opaque session.
- `GET /api/auth/me` — returns the authenticated user.

Sessions use a random opaque token in an HttpOnly, SameSite=Lax cookie; only its SHA-256 hash is stored in PostgreSQL. Production cookies are Secure.

## Projects
- `GET /api/projects` — list up to 100 active projects for the current user.
- `POST /api/projects` — `{ title, description? }`.

## Generations
- `GET /api/generations` — list recent generation history for the current user.
- `POST /api/generations` — intentionally returns 503 until a provider adapter, privacy/data-flow review and credit reservation service are configured.

## Required migrations
Apply `db/migrations/0001_initial.sql`, then `db/migrations/0002_auth_password.sql` to an empty PostgreSQL database before using auth and project routes.
