# Maintenance Pricing — 7G

**Document ID:** DOC-PRC-004  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Financial & Pricing Analyst / Technical Project Manager

---

## Principle

Maintenance is not unlimited feature development. It is corrective, preventive, adaptive, perfective, and security work within defined support hours. Feature development is billed separately via change requests.

## Maintenance Packages (monthly fee, NGN — estimates)

| Package | Monthly fee | Annual fee | Support hours/month | Monitoring | Backup frequency | Backup retention | Update frequency | Security scanning | Incident response | Environments | Apps |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Basic | ₦75,000 | ₦825,000 | 2 | Weekly | Weekly | 7 days | Monthly | Monthly | 5 business days | 1 | 1 |
| Standard | ₦150,000 | ₦1,650,000 | 5 | Daily | Daily | 14 days | Bi-weekly | Bi-weekly | 3 business days | 2 | 1 |
| Advanced | ₦300,000 | ₦3,300,000 | 12 | Daily | Daily | 30 days | Weekly | Weekly | 1 business day | 3 | 2 |
| Managed infrastructure | ₦100,000+ | — | — | Continuous | Daily | 30 days | As released | Weekly | 1 business day | 3+ | 2+ |
| Enterprise | Custom | — | SLA-defined | Continuous | Continuous | 90+ days | As released | Continuous | SLA-defined | Unlimited | Unlimited |

## What Is Included vs Excluded

### Included (maintenance)
- Corrective maintenance: defect fixes within support hours
- Preventive maintenance: updates, patching, health checks
- Adaptive maintenance: dependency and OS updates
- Security maintenance: vulnerability scanning, patching
- Backup verification and restoration testing
- Monitoring and incident response within targets

### Excluded (billed separately)
- New feature development (change-request process)
- Major version migrations (scope-quoted separately)
- Emergency security incident response (retainer optional)
- Third-party outage remediation
- Client-caused failures
- Work outside support hours (emergency rates apply)

## Support Plans (aligned to packages)

| Plan | Support hours | Response target | Channels | SLA report |
|---|---|---|---|---|
| Essential | Business hours | 5 business days | Email | Monthly |
| Business | Priority | 3 business days | Email + chat | Monthly |
| Advanced | Enhanced | 1 business day | Email + chat + phone | Monthly + quarterly review |
| Enterprise | Contract-defined | SLA-defined | Dedicated contacts | Advanced + DR planning |

## Change Request Process

1. Client submits change request via client/student portal
2. 7G scopes and quotes (fixed price or time & materials)
3. Client approves quote
4. Work scheduled in next sprint/maintenance window
5. Delivered and accepted; billed

## Renewal & Plan Changes

- Service renewal reminders sent 30, 14, and 7 days before expiry
- Clients may upgrade/downgrade support plans subject to contract terms (30-day notice typical)
- Unused support hours do not roll over unless contract states otherwise

## Assumptions Requiring Validation

- Package fees and support hours are starting assumptions pending validation
- Incident response targets are goals, not guaranteed resolution times

## Cross-References

- Recurring costs: `/docs/pricing/recurring-costs.md`
- SLA requirements: `/docs/legal/sla-requirements.md`
- Incident response: `/docs/operations/incident-response.md`
- Maintenance SOP: `/docs/operations/maintenance-sop.md`
