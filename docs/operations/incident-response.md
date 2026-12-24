# Incident Response — 7G

**Document ID:** DOC-OPS-003  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Cybersecurity Architect / DevOps

---

## 1. Incident Categories

| Category | Examples |
|---|---|
| Minor application bug | UI glitch, non-critical feature fault |
| Critical production outage | Site/app down, core feature broken |
| Security incident | Suspected unauthorized access, injection attempt |
| Data breach | Confirmed or suspected data exfiltration |
| Third-party outage | Cloud provider, WhatsApp, payment gateway down |
| AI service failure | Model provider down, hallucination incident |

## 2. Severity Levels

| Severity | Definition | Response target | Resolution note |
|---|---|---|---|
| S1 Critical | Production down / active breach | 1 hour | Response ≠ guaranteed resolution |
| S2 High | Major feature impaired | 4 business hours | — |
| S3 Medium | Minor bug, workaround available | 1 business day | — |
| S4 Low | Cosmetic, non-urgent | 5 business days | — |

## 3. Incident Response Procedure

1. **Detection** — monitoring, alert, client report, internal finding
2. **Classification** — severity assigned by on-call engineer
3. **Containment** — isolate affected system, prevent spread
4. **Investigation** — root cause, impact scope
5. **Eradication** — remove cause, patch vulnerability
6. **Recovery** — restore service, verify
7. **Validation** — testing confirms fix
8. **Client communication** — status updates during incident, post-incident summary
9. **Root-cause analysis** — documented
10. **Preventive improvements** — action items to prevent recurrence

## 4. Client Communication

- Initial notification within response target
- Updates every 2–4 hours during active S1/S2 incidents
- Post-incident report within 5 business days of resolution

## 5. Exclusions

- Third-party outages (provider responsible)
- Client-caused failures (billable remediation)
- Unapproved changes by client
- Unpaid subscriptions (service suspension)
- Force majeure

## 6. Optional Retainers

- Emergency response retainer
- Security incident-response retainer

## 7. Assumptions Requiring Validation

- Response targets are goals, not guaranteed resolution times
- Staffing for 24/7 coverage not claimed unless arrangements exist
