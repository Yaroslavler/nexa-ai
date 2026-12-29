# STALLCRUZ

Independent multi-provider AI creative workspace. The repository contains the STALLCRUZ dashboard, authentication UI and an initial backend foundation. AI execution, payment processing and production deployment remain disabled until their providers and infrastructure are configured.

## Stack
- Next.js 15, React 19, TypeScript
- PostgreSQL session/auth/project APIs and transactional credit-ledger primitives (initial implementation)
- Redis and private object storage (planned)
- Server-side AI provider adapters (planned)
- Russian-market billing integration (planned)

## Local development
Requires Node.js 20.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The sign-in and registration screen is at `/login`.

## Database setup

Start the local services with `docker compose up -d db redis`, then apply migrations in order:

```bash
npm run db:migrate
```

Set `DATABASE_URL` in `.env.local` to match your local PostgreSQL service. The API routes for registration, login, logout, current user and projects require these migrations. Do not apply development defaults to production.

## Safety
Never commit API keys, payment secrets or production credentials. Do not accept real payments or personal data until backend security, legal documents and provider contracts are ready.
