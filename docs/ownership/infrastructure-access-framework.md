# Infrastructure Access Framework — 7G

**Document ID:** DOC-OWN-003  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Cybersecurity Architect / DevOps & Cloud Infrastructure Engineer

---

## 1. Principle of Least Privilege

7G receives the minimum access needed to do the job, for the minimum time needed. Access is granted per project phase and revoked when no longer needed.

## 2. Access Request Process

1. **Request:** 7G identifies required access (repository, hosting, DNS, payment API).
2. **Client grants:** Client invites 7G using their own account (not 7G creating it).
3. **Record:** Access is logged in the asset register (see DOC-OWN-006).
4. **Time-box:** Access expires at project milestone or 90 days, whichever is sooner.
5. **Review:** Quarterly access review removes stale access.

## 3. Credential Sharing Protocol

Never send credentials via email, WhatsApp, Slack, or plaintext.

| Method | When to Use | How |
|---|---|---|
| Password manager shared vault | API keys, database passwords | Share via 1Password/Bitwarden vault to client's vault |
| OAuth / SSO invite | GitHub, Vercel, AWS IAM | Client invites 7G email; no password shared |
| API key with scoped permissions | Payment gateway, email provider | Client generates key, shares via password manager |
| Temporary access token | Emergency incident response | Client generates, 7G uses, client revokes after |

## 4. Multi-Factor Authentication (MFA)

- All 7G-administered accounts must have MFA.
- MFA recovery codes are stored by the client, not 7G.
- If 7G sets up an account on behalf of a client (Model B), the client is given recovery codes at setup.
- SMS MFA is discouraged; authenticator app preferred.

## 5. Access Matrix by Delivery Model

| Resource | Model A (Client-owned) | Model B (Company-managed) |
|---|---|---|
| Domain registrar | Client owns; 7G viewer | 7G manages; client viewer |
| DNS | Client owns; 7G editor (temporary) | 7G manages; client viewer |
| Cloud/hosting | Client owns; 7G developer | 7G operates; client billing viewer |
| GitHub repo | Client owns; 7G collaborator | 7G maintains; client admin |
| Payment gateway | Client owns; 7G no access | Client owns; 7G no access |
| Email (business) | Client owns; 7G none | Client owns; 7G none |
| Transactional email | Client owns; 7G editor (DNS) | Client owns; 7G editor (DNS) |
| Backups | Client owns; 7G runs | 7G runs; client restores |

## 6. Access Revocation

When a project ends or a developer leaves 7G:

1. Client removes 7G from GitHub, hosting, DNS, and all accounts.
2. 7G rotates or revokes any API keys they held.
3. 7G deletes local copies of client code and credentials.
4. Access revocation is logged in the asset register.

## 7. Assumptions Requiring Validation

- Client IT literacy for managing invitations and MFA
- Provider support for granular roles (some platforms only have Owner/Admin/Viewer)
- Legal validity of access agreements under Nigerian law
