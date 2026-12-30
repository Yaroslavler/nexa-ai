# STALLCRUZ

Independent AI creative workspace for bloggers, SMM specialists and content creators. The repository contains the marketing landing page, creator workspace, authentication UI and an initial backend foundation. AI execution, payment processing and production deployment remain disabled until their providers and infrastructure are configured.

## Stack
- Next.js 15, React 19, TypeScript
- PostgreSQL session/auth/project APIs and per-user brand profiles
- Initial credit-account and generation-history APIs
- Redis and private object storage (planned)
- Server-side AI provider adapters (planned)
- Russian-market billing integration (planned)

## Local development
Requires Node.js 20 and Docker.

```bash
npm install
cp .env.example .env.local
docker compose up -d postgres redis
npm run db:migrate
npm run dev
```

Open http://localhost:3000. Sign in at `/login`; the creator workspace is at `/workspace`. Account creation is hidden and disabled by default.

## Database setup
Apply migrations in filename order. Migration `0003_brand_profiles.sql` creates the per-user brand voice profile table. Set `DATABASE_URL` in `.env.local` to match your local PostgreSQL service.

Registration is disabled by default. To enable it in a local development environment only, set both `PUBLIC_REGISTRATION_ENABLED=true` and `NEXT_PUBLIC_PUBLIC_REGISTRATION_ENABLED=true`. Do not enable public registration in production until rate limiting, email verification, abuse controls and privacy/legal requirements are in place.

## Deployment
The app uses Next.js Node.js Route Handlers and PostgreSQL. Deploy it to a host that supports the Next.js server runtime; a static HTML export is not sufficient. Configure `DATABASE_URL`, `DATABASE_SSL`, `NEXT_PUBLIC_APP_URL` and the registration flag in the hosting provider's environment settings. Run database migrations as a controlled release step before opening the app to users.

The `/api/health` endpoint is a basic process health check, not a database readiness check.

## Safety
Never commit API keys, payment secrets or production credentials. Do not accept real payments or personal data until backend security, legal documents and provider contracts are ready. AI generation and billing endpoints intentionally remain unavailable until configured and tested.
