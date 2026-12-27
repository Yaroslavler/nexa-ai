# Launch checklist

## Product and engineering
- [x] Next.js demo dashboard and health endpoint
- [x] GitHub Actions production build check
- [x] Initial PostgreSQL schema draft
- [x] Backend architecture and credit-ledger invariants documented
- [ ] Select ORM/migration runner and validate the SQL migration against PostgreSQL
- [ ] Implement authentication, email verification, session rotation and account recovery
- [ ] Add private object storage and upload scanning/limits
- [ ] Implement provider adapters and asynchronous generation workers
- [ ] Add rate limits, abuse controls, observability, backups and restore drills
- [ ] Add automated tests for credit reservation/capture/release and idempotency

## Russia launch and compliance
- [ ] Confirm legal operator, registration form, tax regime and activity classification with a Russian accountant/lawyer
- [ ] Map every personal-data field, purpose, retention period, processor and storage location
- [ ] Decide Russian hosting/database region before collecting personal data from Russian citizens
- [ ] Review cross-border transfer requirements before sending prompts, files or account data to foreign AI providers
- [ ] Prepare privacy notice, personal-data processing consent where required, user agreement/offer and refund rules
- [ ] Assess Roskomnadzor notification obligations and information-security requirements
- [ ] Confirm 54-FZ receipt/online-cash-register requirements for the chosen payment flow
- [ ] Obtain merchant approval and verify signed, idempotent payment webhooks
- [ ] Review AI provider terms, output rights, retention and training policies

## Release controls
- [ ] Keep production billing disabled until legal and merchant checks are complete
- [ ] Keep provider keys server-side; use a secret manager, never Git
- [ ] Run security review and dependency audit
- [ ] Configure production domain, TLS, DNS, monitoring and incident contacts
- [ ] Complete backup/restore test and staged rollout
