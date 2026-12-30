# STALLCRUZ MVP architecture

## Current repository foundation
- Next.js App Router, React and TypeScript.
- PostgreSQL-backed auth/session and initial project/credit primitives.
- Netlify deployment configuration exists; production compatibility must be verified before enabling dynamic server features.

## Target request flow
Browser -> Next.js route handler -> authenticated user/session -> validated tool input -> provider adapter -> usage/credit ledger -> saved generation record -> response.

## Core domains
- Identity: users, sessions, account recovery.
- Workspace: projects, creator profile, brand voice.
- Generation: tool definitions, provider adapters, jobs, outputs.
- Billing: plans, subscriptions, orders, webhook events.
- Usage: credit ledger, reservations, refunds/reversals.
- Operations: audit log, rate limits, admin controls.

## Suggested data entities
- users
- sessions
- projects
- project_brand_profiles
- generations
- generation_versions
- credit_accounts
- credit_ledger_entries
- plans
- subscriptions
- payment_orders
- payment_webhook_events
- audit_events

## Security and reliability requirements
- Keep AI and payment secrets server-side only.
- Validate all inputs with schemas and enforce per-user limits server-side.
- Verify payment webhook signatures and deduplicate events by provider event ID.
- Use database transactions for credit reservations and grants.
- Never trust client-side plan names, prices, balances or payment success redirects.
- Record provider/model, usage, latency and failure reason without logging secrets.
- Add retention/deletion rules for personal data and generated content.

## Hosting note
The current static-export deployment must not be assumed to support authenticated API routes or webhook processing. Confirm the production build mode and server runtime before Phase 2/3. If the current host cannot run required Next.js server routes reliably, move the application to a compatible Node/serverless host before enabling billing.
