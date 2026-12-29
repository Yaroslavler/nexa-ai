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
- Validate request bodies and query parameters with strict schemas.
- Use stable error codes and never expose provider internals, secrets or stack traces.
- Make write operations idempotent where clients may retry.
- Keep provider-specific payloads behind normalized adapters.

## Deployment and compliance
- Keep the demo UI usable without live provider keys.
- Do not enable public registration until database, email verification, abuse controls and recovery flows are ready.
- Do not enable billing until merchant onboarding, signed webhook verification, receipts, refunds and legal documents are ready.
- For the Russian market, review personal-data storage location and cross-border transfer obligations before processing customer data.
