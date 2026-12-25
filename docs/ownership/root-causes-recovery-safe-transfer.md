# Root Causes, Recovery & Safe Ownership Transfer — 7G

**Document ID:** DOC-OWN-011  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Legal & Technology Risk Analyst / Technical Project Manager

---

## 1. Purpose

This document addresses the deepest risk in custom software delivery: **a non-technical business owner losing control of their digital assets to a developer or agency**. It covers:

- Root causes of ownership disputes
- How businesses already victimized reconcile and safely transfer ownership
- Legal and technical recovery mechanisms (UDRP, ACPA, ICANN TDRP, registrar disputes)
- Prevention by design (how 7G structures every engagement to make this impossible)

This is not theoretical. Domain hostage situations, source code withholding, and infrastructure lockout are documented, recurring failures in the software industry. 7G designs around them so they cannot happen to a 7G client.

---

## 2. Root Causes: How Ownership Disputes Happen

### 2.1 The Developer Registers Everything in Their Own Name

The most common scenario. A developer says, "I'll handle the domain, hosting, and GitHub — just pay me." They register:

- The domain under **their** name or their **agency's** account
- Hosting under **their** corporate AWS/Vercel account
- The source code repository under **their** personal GitHub account
- Payment gateway under **their** business details

When the relationship sours (unpaid invoice, scope dispute, personality clash), the developer changes passwords, revokes access, or simply stops responding. The client's website goes dark, email stops, and customers can't reach the business.

**Root cause:** The client never created or owned the accounts. The developer is the legal registrant/account holder, and providers will not transfer someone else's account to a third party without that account holder's cooperation.

### 2.2 Source Code Withheld Until an Invoice is Paid

A developer completes work but refuses to hand over the repository until an outstanding invoice is settled — or demands more than was agreed. The client has paid most of the fee but lacks the code, database, and credentials to run or move the system.

**Root cause:** No written IP assignment clause specifying when ownership transfers (e.g., "upon final payment" vs. "upon commencement"). No escrow. No repository in the client's name from day one.

### 2.3 The "Black Box" Developer

A developer builds a system with no documentation, no environment variables list, no deployment instructions, and no access to third-party accounts. They are the only person who knows how it works. When they leave, the business has a running system it cannot maintain, modify, or recover.

**Root cause:** No contractual requirement for documentation, handover package, or infrastructure inventory. No access audit during the engagement.

### 2.4 Shared or Developer-Owned Email as Recovery Root

A business uses the developer's email (or a shared Gmail) to open the domain registrar, hosting, and payment accounts. Password reset links go to the developer's inbox. When the relationship ends, the client cannot reset any password.

**Root cause:** The recovery root (email) is not owned by the business. Every other account chains back to it.

### 2.5 No MFA, No Recovery Codes Saved

An account exists in the business's name, but nobody saved MFA recovery codes. The 2FA device is lost or was the developer's phone. The account is locked, and provider support requires weeks of identity verification.

**Root cause:** No recovery hygiene during onboarding.

### 2.6 Payment Dispute Escalates to Asset Lockout

A legitimate invoice dispute (scope creep, quality concerns, missed deadline) turns into the developer locking the client out of domain, hosting, or code as leverage. This is legally risky for the developer but devastating for the client in the meantime.

**Root cause:** No contract clause separating payment disputes from access rights. No provision stating access continues regardless of billing disputes.

---

## 3. How Already-Victimized Businesses Reconcile and Recover

When a business discovers it does not control its digital assets, recovery follows a predictable sequence. The faster the business acts, the higher the success rate.

### Phase 1: Secure What You Can Reach (Days 0–7)

| Action | How | Why |
|---|---|---|
| Change passwords on accounts you still access | Use a password manager; enable MFA | Prevents the developer from locking you out further |
| Export your own data backups | Database dump, file export, email export | You have a copy even if access is later revoked |
| Move domain to your registrar account (if domain is in your name) | Registrar transfer or account recovery | Removes developer's ability to modify DNS |
| Document everything | Screenshots, emails, invoices, contract, WHOIS records | Evidence for legal action or provider disputes |
| Do NOT cut off the developer's access yet (if system is live) | Keep them able to maintain until you have copies | Prevents immediate business outage |

### Phase 2: Send One Written Handover Request (Days 3–10)

Send a single, professional, specific written request (email + letter) asking for:

1. Transfer of the source code repository to an organization/account you own
2. Transfer of hosting/database projects to your account
3. Transfer of the domain to your registrar account
4. List of all environment variables, API keys, and third-party services
5. Database backup and deployment instructions
6. A stated deadline (e.g., 14 days)

**Key principle:** Make it about a clean business handover, not blame. A written request you could show to a judge or registrar is stronger than an angry message.

### Phase 3: If the Developer Refuses — Technical Recovery Paths

#### Domain Held Hostage

| Situation | Path |
|---|---|
| Domain registered in **your** name, but you lost registrar access | Use registrar's account recovery (proof of identity + business documents). Registrar can reset access. |
| Domain registered in **developer's** name | Ask developer to transfer. If refused: UDRP complaint (if you have trademark rights), or litigation. ICANN Transfer Dispute Resolution Policy (TDRP) applies to improper transfers between registrars. |
| Domain transferred to another registrar without your permission | File TDRP with ICANN within the applicable window. The gaining registrar must undo unauthorized transfers. |

**UDRP (Uniform Domain-Name Dispute-Resolution Policy):** ICANN's arbitration for bad-faith registration/use. Costs roughly $1,300–$1,500. Panel can order domain return. Requires showing: (1) domain is identical/confusingly similar to your trademark, (2) registrant has no rights/legitimate interests, (3) registered and used in bad faith. Holding a client's domain over an unpaid invoice has been ruled bad-faith use.

**ACPA (Anticybersquatting Consumer Protection Act, US):** Federal court action. Can order return plus up to $100,000 in statutory damages per domain. Slower and more expensive than UDRP.

#### Source Code Held Hostage

| Situation | Path |
|---|---|
| Repository on GitHub under **your** organization | Remove developer as collaborator. You already own it. |
| Repository under **developer's** personal GitHub | Request transfer via GitHub Support. Provide contract + invoices proving you commissioned and paid for the work. GitHub processes transfers in ~1–2 weeks when ownership is demonstrated. |
| No repository exists (only a running system) | Rebuild from the running application: scrape public pages, export database if accessible, capture API responses. A new developer can rebuild from the live system + data. |
| Developer refuses and contract is silent on IP | Engage counsel. Work-for-hire and IP assignment depend on contract language and jurisdiction. |

#### Hosting / Cloud Lockout

| Situation | Path |
|---|---|
| Account in **your** name, lost access | Provider account recovery (identity verification, business documents). |
| Account in **developer's** name | Request migration of resources to your account. If refused, you must rebuild infrastructure in your own account and repoint DNS. Data export is your priority. |

#### Payment Gateway Lockout

Merchant accounts (Paystack, Flutterwave, Stripe) are in the business's name by KYC/KYB requirement. 7G never opens these under its own details. If a developer somehow controls them, contact the provider with your KYC documents and business registration to regain access.

### Phase 4: Legal Escalation (Days 14–60)

If written requests and provider disputes fail:

1. **Engage counsel** to review the contract for IP assignment, delivery, and termination clauses.
2. **Demand letter** from lawyer specifying what is owed, what will be delivered, and a deadline.
3. **UDRP / TDRP filing** for domain disputes (faster, ~2–3 months).
4. **Litigation** for breach of contract, conversion, or IP infringement (slower, 6–18 months).

### Phase 5: Rebuild and Migrate (Days 30–90)

If recovery fails or is too costly:

1. Stand up new infrastructure in accounts you own.
2. Have a new developer rebuild or migrate using exported data and the live system as reference.
3. Point DNS to new infrastructure.
4. Keep old system running read-only for 30–60 days as fallback.
5. Cancel old services once migration is verified.

---

## 4. How 7G Designs Around This (Prevention by Contract and Architecture)

7G's model makes victimization structurally impossible:

| Risk | 7G Prevention |
|---|---|
| Developer owns domain | Contract prohibits 7G registering domains in 7G's name. Client registers and owns. |
| Developer owns hosting | Model A: client owns account. Model B: 7G operates but client is billing contact and can migrate. |
| Developer owns GitHub repo | Repository created in client's account; 7G is collaborator only. |
| Developer holds code until paid | IP assignment clause: ownership transfers per contract (e.g., upon deposit or final payment). Code in client's repo from day one. |
| Developer is sole admin | 7G never requests admin/owner access unless delivery model requires it, and never exclusively. |
| No documentation / handover | Handover package (DOC-OWN-006) is a contractual deliverable. |
| Shared/developer email | Onboarding guide requires client business email as recovery root for every account. |
| No MFA / recovery codes | Required during onboarding; client saves recovery codes physically. |
| Payment dispute = lockout | Contract separates access rights from billing disputes. Access continues regardless of invoice disputes. |
| Developer disappears | Recovery Pack provided at handover. Client can continue without 7G. |

---

## 5. Safe Ownership Transfer Design

Every 7G project includes a transfer design from day one:

### 5.1 Account Creation Order (Client First)

```
Client business email
    └─ Domain registrar (client owns)
    └─ Hosting / cloud (client owns or Model B)
    └─ GitHub repository (client owns; 7G invited)
    └─ Payment gateway (client owns; KYC by client)
    └─ Transactional email (client owns)
    └─ Backups (client owns or Model B recharged)
```

### 5.2 Access Grant Sequence

1. Client creates account
2. Client enables MFA and saves recovery codes
3. Client invites 7G with least-privilege role
4. 7G acknowledges access agreement (no plaintext credential sharing, no admin unless required)
5. Work begins

### 5.3 Repository Transfer Protocol

For GitHub (or GitLab/Bitbucket):

1. Client creates an organization or personal account
2. Client creates a private repository
3. Client invites 7G as collaborator (write access, not admin)
4. 7G pushes code with full commit history
5. At handover: client removes 7G, adds new developer if needed
6. Repository remains client-owned throughout

### 5.4 Domain Transfer Protocol

1. Client registers domain in own name
2. Client saves registrar login and MFA codes
3. 7G advises on DNS but never holds registrar credentials
4. At handover: DNS records provided; client updates nameservers if changing providers

### 5.5 Recovery Pack (Delivered at Handover)

The Recovery Pack is a document 7G delivers to every client:

- List of all accounts created, providers, and account owners
- Where each account lives (registrar URL, cloud console URL)
- MFA recovery code locations (client's responsibility to store)
- Environment variable inventory (names, not values)
- Backup restoration instructions
- Provider support contact information
- Steps to revoke 7G access
- Steps to add a new developer

---

## 6. Contractual Safeguards (Template Clauses)

Every 7G contract includes:

**Ownership:**
> "Client retains sole ownership of all domain names, hosting accounts, source code repositories (subject to IP model), payment gateway merchant accounts, and client data. 7G receives no ownership interest in client infrastructure accounts."

**Access:**
> "7G shall request access only to systems necessary for performance. Access shall be granted by Client using Client's own accounts. 7G shall not create accounts in 7G's name for Client resources. Access terminates upon completion or earlier at Client's discretion."

**Handover:**
> "Upon termination, 7G shall deliver within fourteen (14) days: source code repository, database schema, API documentation, deployment instructions, environment template (no secrets), backup restoration instructions, and infrastructure inventory. 7G shall revoke all access."

**No Lockout:**
> "Access rights are independent of billing disputes. 7G shall not revoke or threaten to revoke access due to a payment dispute. Disputes are resolved through the contract's dispute resolution clause."

**No False Claims:**
> "7G makes no claim that systems are unhackable, makes no unlimited-liability promises, and does not include unlimited development in maintenance contracts."

---

## 7. If 7G Ceases Operations

Because clients own their assets:

- Source code remains in client-owned GitHub
- Infrastructure remains in client-owned cloud accounts (Model A) or can be migrated (Model B)
- Domains remain registered to clients
- Client hires any developer to continue
- 7G's role ends; no license or access is required to run what was built (under Full IP Transfer)

---

## 8. Provider Recovery Contacts (Reference)

| Provider | Recovery Mechanism |
|---|---|
| Domain registrar | Account recovery via identity verification; UDRP/TDRP for improper transfers |
| GitHub | Support processes repository transfers with proof of ownership (contract + invoices) |
| AWS / DigitalOcean / Vercel | Account recovery via business documentation; MFA reset via support |
| Paystack / Flutterwave / Stripe | KYC/KYB documents + business registration to regain merchant access |
| Google Workspace / Microsoft 365 | Account recovery via recovery email/phone + identity verification |
| ICANN | UDRP complaint (bad-faith domain registration); TDRP (improper inter-registrar transfer) |

---

## 9. Assumptions Requiring Validation

- Client has capacity to maintain password manager and recovery codes
- Legal enforceability of IP assignment and no-lockout clauses in Nigerian and target jurisdictions
- Provider support responsiveness for account recovery (varies by provider and region)
- UDRP/TDRP success depends on trademark rights and evidence quality

---

## 10. Summary for Non-Technical Owners

1. **You own the email. You own the domain. You own the code. You own the payment account.**
2. **7G is invited as a collaborator, never as owner.**
3. **You save recovery codes. You get the handover package. You can fire 7G and take everything.**
4. **If something goes wrong: document, request in writing, contact providers, then legal.**

This is how 7G, Hary, and Privex Labs solve the ownership problem: by making client ownership the default, the contract, and the architecture — not an afterthought.
