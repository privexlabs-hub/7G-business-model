# Security Architecture — 7G

**Document ID:** DOC-TECH-005  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Cybersecurity Architect

---

## 1. Security-by-Design Layers

### Network
- TLS everywhere (Let's Encrypt or paid certs)
- WAF where appropriate
- DDoS mitigation at provider level
- DNS protection (DNSSEC)
- Firewall rules, least-privilege network access

### Application
- OWASP Top 10 and OWASP API Security Top 10 controls
- Secure authentication (MFA option), RBAC, secure sessions
- Password hashing (argon2/bcrypt)
- Input validation, output encoding (XSS prevention)
- Parameterized queries (SQL injection prevention)
- Rate limiting, CSRF protection where relevant
- Secure file uploads (type/size limits, virus scan option, storage outside web root)
- Audit logs for sensitive actions

### Secrets
- No plaintext secrets in database
- Secret management references (env vars, secret manager)
- Credential rotation procedure for handover

### Data
- Encryption in transit (TLS 1.2+)
- Encryption at rest where appropriate (database, backups, object storage)
- Tenant isolation enforced at query level (client_id/organisation_id scoping)
- Student data isolation per student_id (NDPA compliance)
- Backup encryption and isolation

### AI
- Prompt injection defenses (input sanitization, system-prompt isolation)
- Tool permission boundaries (AI agents cannot execute unrestricted admin actions)
- Output validation before client delivery
- Human approval for consequential actions (payments, data writes, cancellations)
- Model access controls, abuse monitoring, rate limits

## 2. Threat Mitigation Summary

| Threat class | Primary controls |
|---|---|
| Injection (SQL, XSS, command, SSRF) | Parameterized queries, output encoding, input validation, URL allowlists |
| Broken access control | RBAC, authorization checks on every endpoint, tenant isolation |
| Cryptographic failures | TLS, encryption at rest, strong hashing, secret management |
| Insecure design | Threat modeling, security reviews, least privilege |
| Security misconfiguration | Hardened images, OS patching, container scanning, IAM least privilege |
| Vulnerable components | Dependency scanning, SCA, lockfiles, updates |
| Auth failures | MFA, rate limiting, account lockout, secure sessions |
| Data integrity | Backups, audit logs, validation |
| AI-specific risks | Prompt injection defense, tool boundaries, output validation, human approval |
| Student data leakage | Tenant isolation, access logging, NDPA controls |

## 3. What We Do Not Promise

- No system is hack-proof
- No unlimited liability
- Security is risk reduction, detection, and recovery

## 4. Assumptions Requiring Validation

- Specific WAF and secret-manager tools pending infrastructure decision
- Third-party penetration testing cadence to be defined
- NDPC breach notification timeline to be confirmed with counsel
