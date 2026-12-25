# Handover & Recovery Framework — 7G

**Document ID:** DOC-OWN-006  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Technical Project Manager

---

## 1. What Triggers Handover

- Contract completion
- Contract termination (by either party)
- Client request to move to another developer
- 7G ceases operations
- Maintenance subscription cancellation (for managed assets)

## 2. Full Handover Package (Delivered Within 14 Days)

| Item | Description | Format |
|---|---|---|
| Source code | Complete repository with commit history | Git repository access transfer |
| Database schema | Table structures, relationships, migrations | SQL / Prisma schema |
| API documentation | Endpoints, request/response examples, auth | Markdown / OpenAPI |
| Environment template | `.env.example` with variable names (no real secrets) | Text file |
| Deployment guide | Step-by-step instructions to deploy | Markdown |
| Setup instructions | Prerequisites, install steps, configuration | Markdown |
| Testing documentation | How to run tests, test accounts | Markdown |
| Technical architecture | System diagram, tech stack, third-party deps | Markdown / diagram |
| User manual | How to use the application | Markdown / PDF |
| Admin manual | How to administer the application | Markdown / PDF |
| Infrastructure inventory | Domains, servers, databases, storage, SSL, providers | Spreadsheet |
| Backup & restoration instructions | How to restore from backup | Markdown |
| Dependency inventory | Libraries, versions, licences | SBOM or lockfile |
| Model & dataset docs | For AI projects: model cards, dataset provenance | Markdown |

## 3. Credential Handover Procedure (Secure)

1. **Do not** send live credentials via email, WhatsApp, or Slack.
2. Client creates new credentials or rotates existing ones.
3. 7G provides time-limited access for client to verify handover.
4. Client confirms receipt and functionality.
5. 7G revokes all access.
6. Revocation is logged with date, time, and person who revoked.

## 4. If 7G Becomes Unavailable (Bus Factor)

The client can recover control without 7G because:

- Domain is registered to client (registrar login in client's password manager)
- Hosting account is client-owned (or 7G-managed with migration path)
- Source code is in client-owned GitHub repository
- Payment gateway is client's merchant account
- Recovery codes were saved during onboarding
- Handover package exists from project delivery

**Client action plan if 7G disappears:**
1. Log into domain registrar using saved credentials.
2. Log into hosting/cloud using saved credentials.
3. Log into GitHub using saved credentials.
4. Remove 7G collaborators.
5. Add new developer as collaborator.
6. Export database backups.
7. Update DNS if changing hosting provider.
8. Update payment API keys if changing integration.

## 5. If Client Becomes Unavailable

7G does not assume control of client assets. 7G:
- Stops work and invoices for completed milestones
- Attempts contact through contracted channels
- After 90 days of no contact, suspends services (per contract)
- Does not access client accounts without written authorization
- Does not transfer client assets to 7G ownership

## 6. New Developer Onboarding (After 7G)

A new developer needs:

1. Repository access (client adds them as collaborator)
2. Hosting access (client invites them)
3. Domain/DNS access (if they need to configure)
4. Environment variables (client shares via password manager)
5. Handover package from 7G
6. API keys for third-party services (client provides)

A competent developer should be productive within 1–2 weeks if the handover package is complete.

## 7. Migration Path (Changing Framework/Provider)

If client wants to rebuild on a different framework:

1. Export data from current database (SQL dump, CSV, JSON).
2. Export source code from repository.
3. Export media/assets from storage.
4. New developer builds on new stack using exported data.
5. Point domain to new hosting.
6. Keep old hosting running for 30 days as read-only fallback.
7. Cancel old hosting after migration verified.

7G can perform migration as a separate priced engagement.

## 8. Data Export Formats

| Data Type | Export Format |
|---|---|
| Users/records | CSV, JSON, or SQL dump |
| Files/media | Original files from object storage |
| Emails | Depends on email provider (IMAP export) |
| Analytics | CSV from analytics platform |
| Subscriptions | CSV from payment gateway |

## 9. Assumptions Requiring Validation

- Client stores recovery credentials securely enough to recover without 7G
- Provider export tools support needed formats
- New developer can understand handover documentation
- Legal right to export and migrate data under client contracts with end users
