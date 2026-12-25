# Trust, Credential & Recovery Framework — 7G

**Document ID:** DOC-OWN-004  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Cybersecurity Architect / Legal & Technology Risk Analyst

---

## 1. Trust Model

Trust is not assumed. It is established through:

- Written contracts defining ownership, access, and liability
- Technical controls (MFA, least privilege, audit logs)
- Transparent pricing (no hidden fees)
- Documented handover and recovery procedures
- Client-owned assets at all times

7G does not ask clients to "trust us." We ask clients to verify ownership and access at every stage.

## 2. Credential Lifecycle

| Stage | Action | Responsible |
|---|---|---|
| Creation | Client creates account with business email | Client |
| Storage | Client saves in password manager | Client |
| Sharing | Client shares scoped access via password manager vault | Client |
| Rotation | Client rotates after contractor leaves | Client |
| Revocation | Client removes access at contract end | Client |
| Recovery | Client uses recovery codes to regain access | Client |

7G never creates credentials for client-owned accounts. 7G never stores client credentials in plaintext.

## 3. Recovery Access (Dead Man's Switch for Non-Technical Owners)

If 7G becomes unavailable (business closure, developer leaves, illness):

1. Client uses recovery codes saved during onboarding (DOC-OWN-002 Step 9).
2. Client logs into each account directly.
3. Client removes 7G access and adds new support if needed.
4. Client exports source code from GitHub.
5. Client exports database backups from hosting.
6. Client updates DNS if moving hosting.

**7G provides:** A "Recovery Pack" at project handover containing:
- List of all accounts created and where they live
- Instructions for recovering each account
- Contact information for each provider's support
- Template for revoking 7G access

## 4. If 7G Ceases Operations

1. All client repositories remain in client-owned GitHub accounts.
2. All client data remains in client-owned cloud accounts.
3. All client domains remain registered to clients.
4. Client can hire any developer to continue work.
5. 7G's role ends; no software license or access is required to run what we built (for custom development under Full IP Transfer).

## 5. Contractual Trust Anchors

Every 7G contract includes:

- **Ownership clause:** Client owns domain, code, data, infrastructure accounts.
- **Access clause:** Client controls who has access; 7G access is revocable at will.
- **Handover clause:** On contract end, 7G delivers full handover package within 14 days.
- **Non-disparagement:** 7G will not disparage client or interfere with their new provider.
- **Confidentiality:** 7G protects client data and credentials.
- **Liability cap:** Limited to fees paid for the specific project (standard).

## 6. Credibility Signals (Not Fabricated)

7G does not publish fake testimonials, fake client logos, or invented certifications. Credibility is established through:

- Real, anonymised case studies shared during discovery
- References from past clients (with permission)
- Transparent pricing published on the website
- Clear contracts with no hidden fees
- Demonstrated delivery methodology (see DOC-OPS-001)

## 7. Assumptions Requiring Validation

- Client ability to store recovery codes securely (physical safe, password manager)
- Legal enforceability of handover clauses in all target jurisdictions
- Provider recovery process speed (some registrars take days to verify identity)
