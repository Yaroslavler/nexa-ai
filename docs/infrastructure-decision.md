# Infrastructure decision record

## Recommended candidate for the first Russian production environment

**Selectel Cloud is the first provider to evaluate**, not yet a purchased or approved production dependency.

Reasons:
- Cloud VMs, managed PostgreSQL and S3-compatible object storage are offered in one platform.
- The provider publishes Russian cloud server starting prices and managed database pricing.
- The provider separately advertises information-security and 152-FZ-related services; this is a service to assess contractually, not proof that the application is automatically compliant.

Official pages to review before signup:
- https://selectel.ru/services/cloud/
- https://selectel.ru/services/cloud/servers/
- https://selectel.ru/services/cloud/databases/
- https://selectel.ru/services/cloud/storage/

## Proposed initial layout
- One application VM/container service.
- Managed PostgreSQL in a Russian region, private network only.
- Private S3-compatible bucket in a Russian region for uploads and generated files.
- Redis only when asynchronous workers are enabled; private network and authentication required.
- TLS, DDoS protection, encrypted backups and monitoring.

## Approval gates before purchase
1. Confirm account eligibility, contracting entity, payment method and ability to obtain invoices.
2. Confirm exact data-centre region for every service, including backups, logs, support access and object storage replication.
3. Obtain and review data-processing terms and security documents with Russian counsel.
4. Confirm the selected configuration and contract meet the operator's 152-FZ obligations; do not rely on marketing claims alone.
5. Calculate total monthly cost in the vendor calculator, including VM, disks, public IP, managed database, storage, requests, egress, backups, logs and security options.
6. Confirm the selected AI providers' data locations and cross-border transfer requirements before sending prompts or files.

## Why no resources have been provisioned
Cloud resources incur charges and require account ownership, billing details and acceptance of provider terms. No account or payment method was supplied, so this repository contains deployment preparation only.
