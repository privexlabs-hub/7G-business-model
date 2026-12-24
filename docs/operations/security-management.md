# Security Management — 7G

**Document ID:** DOC-OPS-005  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Cybersecurity Architect

---

## 1. Security Strategy

Risk reduction, detection, and recovery — not "hack-proof" promises. We do not claim systems are unhackable.

## 2. Threat Register (sample)

| Threat | Impact | Prevention | Detection | Response | Recovery | Responsible |
|---|---|---|---|---|---|---|
| Unauthorized access | High | MFA, RBAC, strong auth | Auth logs | Revoke sessions, rotate creds | Restore from backup | DevOps |
| SQL injection | High | Parameterized queries, input validation | WAF, logs | Patch, block IP | Restore DB | Engineering |
| XSS | Medium | Output encoding, CSP | Scanner | Patch | Redeploy | Engineering |
| DDoS | High | WAF, rate limiting, CDN | Monitoring | Mitigate with provider | Failover | DevOps |
| Data exfiltration | Critical | Encryption at rest/in transit, DLP | Log monitoring | Contain, investigate | Restore, notify | Security |
| Prompt injection | High | Input sanitization, system-prompt isolation | AI monitoring | Block user, revise prompt | Retrain/filter | AI Engineer |
| Dependency attack | Medium | Lockfiles, SCA, vulnerability scanning | Dependabot/SCA | Update, rollback | Redeploy | Engineering |
| Secrets exposure | Critical | Secret management, no plaintext in DB | Secret scanning | Rotate immediately | Re-issue | DevOps |
| Student data leak | Critical | Tenant isolation, encryption, access logs | Access monitoring | Contain, notify | Restore, report to NDPC | Security |

## 3. Application Security Controls

- Secure authentication, RBAC, MFA where appropriate
- Secure session management, password hashing
- Encryption in transit (TLS), encryption at rest where appropriate
- Input validation, output encoding
- Rate limiting, audit logs
- Secure file handling, database access restrictions
- Backup protection, admin access controls
- OWASP Top 10 and OWASP API Security Top 10 as reference frameworks

## 4. AI Security Controls

- Prompt injection defenses (input sanitization, system-prompt isolation)
- Tool permission boundaries (no unrestricted admin actions by AI agents)
- Data leakage prevention (tenant isolation, output validation)
- Human approval for consequential actions
- Model access controls, abuse monitoring

## 5. Dependency & Supply-chain Management

- Dependency inventory, lockfiles, version pinning
- Vulnerability scanning, software composition analysis
- Automated testing after upgrades
- Dependency deprecation monitoring, third-party API monitoring
- SBOM where appropriate

## 6. Infrastructure Security

- Firewall config, SSH hardening, least-privilege IAM
- Network segmentation, container image scanning, OS patching
- TLS, DNS protection (DNSSEC), WAF where appropriate
- DDoS mitigation, backup isolation, log monitoring, alerting

## 7. Assumptions Requiring Validation

- Specific security tooling stack to be selected at implementation
- Third-party security audit cadence to be defined
- NDPC breach notification timeline to be confirmed with counsel
