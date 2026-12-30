# STALLCRUZ workspace — Phase 2

## Delivered interface
- Authenticated creator workspace at `/workspace`.
- Account overview with available credit balance, project count and generation history count.
- Project creation through the existing authenticated `/api/projects` endpoint.
- Brand voice profile form, persisted per account through `/api/brand-profile`.
- Recent generation history through the existing authenticated `/api/generations` endpoint.
- Login now redirects to the workspace after successful authentication.

## Database
Apply migrations in order:
1. `db/migrations/0001_initial.sql`
2. `db/migrations/0002_add_password_hash.sql`
3. `db/migrations/0002_auth_password.sql` (idempotent compatibility migration)
4. `db/migrations/0003_brand_profiles.sql`

The brand profile migration must be applied before using the profile settings endpoint.

## Deliberate limitations
- AI tool cards are preview-only; generation remains disabled until a provider is configured and cost/safety controls are implemented.
- Credit balance is displayed from the account API; there is no client-side credit mutation.
- Payment and subscription controls are not enabled.
- The workspace requires the Next.js server runtime and a working PostgreSQL connection. A static-only export is not sufficient.

## Verification still required
Run `npm ci`, `npm run lint`, `npm run build`, apply migrations in a staging database, and test registration/login/logout, project creation, profile save/load and per-user data isolation before merging or deploying.
