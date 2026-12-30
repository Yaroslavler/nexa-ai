# STALLCRUZ MVP roadmap

## Phase 1 — Product foundation and public website
- Define audience, positioning, product scope and initial monetization hypothesis.
- Publish responsive marketing landing page.
- Explain the initial toolset, workflow, planned access model and FAQ.
- Keep payment and AI generation clearly marked as not yet enabled.
- Preserve existing authentication/backend foundation.

## Phase 2 — Creator workspace
- Project profile and brand voice settings.
- Tool catalog and guided forms.
- Text generation API with provider abstraction.
- Save, edit, duplicate and delete drafts.
- Server-side usage accounting and limits.

## Phase 3 — Monetization
- Select Russian-market payment provider after eligibility, fees, recurring-payment support and contract review.
- Create checkout and verified webhook flow.
- Add subscription lifecycle and one-time credit packs.
- Use idempotent ledger entries; never grant credits from a client redirect alone.
- Add receipts, refunds, cancellation and support flows.

## Phase 4 — Launch readiness
- Security review, rate limits, abuse controls and secrets management.
- Privacy policy, terms, personal-data processing notices and required consent flows.
- Production database backups, monitoring and error reporting.
- End-to-end tests for registration, generation, billing and account deletion.
- Limited beta, measure retention and unit economics before scaling.

## Release gate
No real payments until webhook verification, refund handling, entitlement reconciliation, legal documents and production security checks are complete.
