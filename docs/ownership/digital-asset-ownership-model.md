# Digital Asset Ownership Model — 7G

**Document ID:** DOC-OWN-001  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Legal & Technology Risk Analyst / Technical Project Manager

---

## 1. Core Principle

**The client always owns their digital assets.** 7G never takes ownership of a client's domain, hosting account, source code repository, payment gateway merchant account, or email infrastructure. 7G may hold temporary access for delivery and maintenance, but never permanent control.

This is non-negotiable and is stated in every contract.

## 2. Asset Categories & Ownership

| Asset Category | Who Owns | Who Pays | Who Configures | 7G Role |
|---|---|---|---|---|
| Domain name | Client | Client (registrar invoice) | Client (with 7G guidance) | Advisory only |
| DNS records | Client | Client | Client (with 7G guidance) | Advisory only |
| SSL certificates | Client | Client | Client or 7G (per delivery model) | Setup support |
| Hosting / cloud account | Client (Model A) or 7G-managed (Model B) | Client or 7G recharged | Client or 7G | Config & deploy |
| Source code repository | Client (Full IP Transfer) or 7G (Licence/Managed/SaaS) | N/A | Client or 7G | Handover or access |
| Database | Client | Client (infra cost) | 7G (build), Client (owns data) | Build & maintain |
| Email (business/transactional) | Client | Client | Client (with 7G guidance) | Advisory only |
| Payment gateway merchant account | Client | Client (transaction fees) | Client (KYC/KYB) | Integration only |
| AI model API keys | Client or 7G (per agreement) | Client or 7G | Client or 7G | Configuration |
| Backups | Client | Client | 7G (runs), Client (owns) | Execute & verify |
| Client data (personal/business) | Client | N/A | Client (supplies), 7G (processes) | Process per DPA |

## 3. Delivery Models & Access Rights

| Model | Infrastructure Owner | Credential Holder | 7G Access Level | Contract End |
|---|---|---|---|---|
| **A: Client-owned** | Client | Client | Time-limited, revocable | Full handover, 7G access revoked |
| **B: Company-managed** | 7G (operates), Client (beneficial) | 7G | Admin during contract | Migrate to client or new provider |
| **C: Self-hosted** | Client | Client | Deploy & train | Client takes full control |
| **D: Private/Hybrid cloud** | Per agreement | Per agreement | Per agreement | Per agreement |
| **E: 7G-operated SaaS** | 7G | 7G | N/A (subscription access) | Subscription ends, data export |

Never mix client-owned resources with company-owned resources without a written agreement specifying who pays, who controls credentials, and what happens at contract end.

## 4. Access Tiers for Developers

| Tier | What They Can Do | Duration | Approval |
|---|---|---|---|
| **Viewer** | Read-only (logs, dashboards, metrics) | Contract duration | Client grants |
| **Developer** | Deploy code, configure services, view data | Project phase only | Client grants, time-boxed |
| **Admin** | Change billing, delete resources, manage users | Exceptional, written approval only | Client explicit written approval |
| **Emergency** | Incident response only | 24–72 hours | Client or designated emergency contact |

7G never requests Admin access unless the delivery model requires it and the client consents in writing.

## 5. What 7G Never Does

- Never registers a domain in 7G's name for a client
- Never creates a client's hosting account under 7G's corporate account without Model B agreement
- Never holds the only copy of source code without a written escrow or handover plan
- Never creates payment gateway accounts under 7G's business details for a client
- Never sets up MFA/recovery using 7G employee phone numbers or emails
- Never stores plaintext client credentials in 7G systems

## 6. Assumptions Requiring Validation

- Client willingness to create and own accounts (some prefer 7G to "just handle it")
- Legal enforceability of ownership clauses in Nigerian and target jurisdictions
- Specific regulator requirements for KYC/KYB in payment provider onboarding
