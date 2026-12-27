# NEXA AI

Independent multi-provider AI workspace. This repository starts in demo mode; no real AI provider, authentication, payment processing or production database is active yet.

## Stack
- Next.js 15, React 19, TypeScript
- PostgreSQL, Redis and object storage (planned)
- Server-side AI provider adapters (planned)
- Russian-market billing integration (planned)

## Local development
Requires Node.js 20.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Safety
Never commit API keys, payment secrets or production credentials. Do not accept real payments or personal data until backend security, legal documents and provider contracts are ready.
