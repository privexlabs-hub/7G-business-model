# Backup & Recovery — 7G

**Document ID:** DOC-OPS-004  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** DevOps & Cloud Infrastructure Engineer

---

## 1. Backup Schedule by Package

| Package | Backup frequency | Retention |
|---|---|---|
| Basic | Weekly | 7 days |
| Standard | Daily | 14 days |
| Advanced | Daily | 30 days |
| Managed infrastructure | Daily | 30 days |
| Enterprise | Continuous | 90+ days |

## 2. What Is Backed Up

- Application databases
- User-uploaded files / object storage
- Configuration and environment templates
- Infrastructure-as-code definitions
- SSL certificates and DNS records (configuration, not supplier accounts)
- Course content and student records (for education division)

## 3. Recovery Procedures

- Restoration tested quarterly (or per package)
- RTO and RPO defined per client SLA
- Restoration performed by DevOps; verified by QA
- Client notified of any restoration affecting availability

## 4. Backup Security

- Backups encrypted at rest
- Backup access restricted to admin roles
- Backup credentials stored in secret management (never plaintext)
- Backup isolation from production credentials

## 5. Assumptions Requiring Validation

- Backup vendor and storage costs to be confirmed at deployment
- RTO/RPO targets per client to be defined in SLA
