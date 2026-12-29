# STALLCRUZ architecture baseline

## Current state
The web application is a demo UI. The CI build is green. No authentication, production database, AI provider, storage, billing or payment webhook is active.

## Backend boundaries
- PostgreSQL is the source of truth for users, projects, generations, subscriptions and the credit ledger.
- Redis is intended for rate limits and asynchronous job coordination, not as the financial ledger.
- Binary uploads and generated media belong in private object storage. Store opaque object keys in PostgreSQL; issue short-lived signed URLs after authorization.
- Provider credentials stay in server-side secret storage. Never expose them to browser bundles or store plaintext secrets in provider tables.
- All provider calls run server-side through adapters with timeouts, retries where safe, usage metering and normalized errors.

## Credit accounting invariants
1. The ledger is append-only. Never edit or delete historical credit transactions.
2. Every mutation requires a unique idempotency key.
3. Reserve credits atomically before submitting a paid generation.
4. Capture actual usage on success; release unused reservation on failure/cancellation.
5. Reject a request if available balance (balance minus reserved) is insufficient.
6. Reconcile provider usage and ledger entries periodically.
7. Perform balance changes and corresponding ledger inserts in one database transaction with row locking.

## API conventions
- Authenticate every user-scoped route and derive user ID from the verified session, never from request JSON.
- Validate request bodies and enforce per-user quotas and payload-size limits.
- Use idempotency keys for generation creation and payment creation.
- Verify payment webhook signatures and deduplicate provider event IDs before applying state changes.
- Do not trust client-supplied prices, model costs, credit amounts or payment status.

## Russia launch gates
- Decide the legal operator and business registration before enabling paid plans.
- Complete a Russian-law review of personal-data processing, consent, privacy notice, data localization and any cross-border transfer to AI providers.
- Sign provider agreements and review their retention/training terms before forwarding prompts or files.
- Publish offer, refund rules and privacy documents; confirm tax, cash-register receipt and 54-FZ obligations with qualified advisers.
- Obtain payment-provider approval and test signed webhooks before production billing.
- Select hosting and storage regions based on the approved data-flow design.

## Migration
The initial PostgreSQL schema is in `db/migrations/0001_initial.sql`. Review it and apply it through a migration runner in a controlled environment; do not run ad-hoc production SQL.
