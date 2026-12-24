# Maintenance SOP — 7G

**Document ID:** DOC-OPS-002  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Technical Project Manager

---

## 1. Maintenance Categories

| Category | Description | Included in maintenance? |
|---|---|---|
| Corrective | Fixing defects | Yes (within support hours) |
| Preventive | Reducing future failures | Yes |
| Adaptive | Adapting to external changes | Yes |
| Perfective | Improving performance/functionality | Yes (within hours) |
| Security | Patching, vulnerability remediation | Yes |

## 2. Recurring Maintenance Activities

| Activity | Frequency | Owner |
|---|---|---|
| Security scanning | Per package (weekly/monthly/continuous) | DevOps |
| Dependency review | Quarterly | Engineering |
| OS patching | Monthly | DevOps |
| Database maintenance | Monthly | Engineering |
| Backup verification | Weekly | DevOps |
| Monitoring review | Weekly | DevOps |
| Performance review | Monthly | Engineering |
| Client service report | Monthly | PM |

## 3. What Maintenance Excludes

- New feature development (change-request process)
- Major version migrations (scope-quoted)
- Emergency security incident response (optional retainer)
- Third-party outage remediation
- Client-caused failures

## 4. Renewal Process

- Renewal reminders at 30 / 14 / 7 days before expiry
- Upgrade/downgrade subject to contract terms (30-day notice)
- Unused support hours do not roll over unless contract states otherwise

## 5. Assumptions Requiring Validation

- Package frequencies and fees per maintenance-pricing.md pending validation
