# Infrastructure & Managed Services — 7G

**Document ID:** DOC-CAT-F  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Category:** F — Hosting, Infrastructure, Deployment, Maintenance & Managed Services

---

## Delivery Models (commercial arrangements)

| Model | Who owns infra | Who pays supplier invoices | Who controls credentials | Company role |
|---|---|---|---|---|
| Model A — Client-owned | Client | Client | Client | Configure & deploy |
| Model B — Company-managed | Company-managed account | Company, recharged to client | Company | Full operations + management fee |
| Model C — Self-hosted / on-premises | Client | Client | Client | Deploy & train |
| Model D — Private/hybrid cloud | Per agreement | Per agreement | Per agreement | Compliance-focused ops |
| Model E — Company-operated SaaS | Company | Company | Company | Subscription access |

**Rule:** Never mix client-owned resources with company-owned resources without a clear written agreement.

## Service List

### SVC-INF-001 — Domain Management
Registration, renewal, DNS delegation, .ng/.com.ng/.com TLDs.

### SVC-INF-002 — DNS
DNS hosting, records, failover, routing policies.

### SVC-INF-003 — SSL
Certificate provisioning, auto-renewal (Let's Encrypt), paid certificates where required.

### SVC-INF-004 — CDN
Content delivery, edge caching, image optimization.

### SVC-INF-005 — Shared Hosting
Low-cost shared environment for small sites.

### SVC-INF-006 — VPS Hosting
Virtual private server, root access, scalable resources.

### SVC-INF-007 — Cloud Hosting
AWS/DigitalOcean/Hetzner/etc. VMs, managed services.

### SVC-INF-008 — Managed Databases
PostgreSQL/MySQL/MongoDB managed instances, backups, failover.

### SVC-INF-009 — Object Storage
File/media storage, versioning, lifecycle policies.

### SVC-INF-010 — GPU Hosting
GPU instances for AI inference/training workloads.

### SVC-INF-011 — AI Inference Hosting
Dedicated model serving (open-weight models on company/client infra).

### SVC-INF-012 — Container Hosting
Docker containers, registry, orchestration-lite.

### SVC-INF-013 — Kubernetes
Only where justified (complex microservices, scale). Not default.

### SVC-INF-014 — CI/CD
Build, test, deploy pipelines (GitHub Actions, GitLab CI).

### SVC-INF-015 — DevOps
Infrastructure as code, environment management, releases.

### SVC-INF-016 — Infrastructure Monitoring
Uptime, resource usage, alerts, dashboards.

### SVC-INF-017 — Backups
Automated scheduled backups, retention, restoration testing.

### SVC-INF-018 — Disaster Recovery
RTO/RPO-defined recovery procedures, failover drills.

### SVC-INF-019 — Security Maintenance
Patching, vulnerability scanning, WAF, firewall rules.

### SVC-INF-020 — Application Performance Monitoring
APM, tracing, slow-query detection, performance optimization.

### SVC-INF-021 — Database Maintenance
Indexing, vacuuming, upgrades, integrity checks.

### SVC-INF-022 — Email Infrastructure
Transactional email, deliverability, SPF/DKIM/DMARC.

### SVC-INF-023 — API Hosting
API gateway, rate limiting, developer access, documentation.

## Risks

- Cloud misconfiguration (open S3 buckets, exposed databases)
- Vendor lock-in (proprietary services hard to migrate)
- Cost overruns (unmonitored usage spikes)
- Backup failure (untested restores)
- DNS hijacking or misconfiguration

## Security Considerations

- Firewall configuration, SSH hardening, least-privilege IAM
- Network segmentation where justified
- Container image scanning, OS patching
- TLS everywhere, DNS protection (DNSSEC), WAF where appropriate
- DDoS mitigation, backup isolation, log monitoring, alerting

## Recurring Costs

- Hosting: tier-dependent (pass-through + markup if company-managed)
- Managed databases, storage, backups, monitoring: monthly
- Domain renewal, SSL: annual
- Security scanning, patching: included in maintenance plans

## Validation

Infrastructure supplier pricing (AWS, DigitalOcean, Hetzner, Vercel, Cloudflare) partially researched (Dec 2026). Exact per-region pricing and Nigeria-relevant options require confirmation before publishing managed-infrastructure prices. All infrastructure prices are estimates.
