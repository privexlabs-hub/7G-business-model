# Recurring Costs & Lifecycle Cost Management — 7G

**Document ID:** DOC-PRC-003  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Financial & Pricing Analyst

---

## 1. Principle

Software delivery is not complete at go-live. Every project carries an ongoing operational cost model. We disclose recurring costs up front — never hidden in small print.

## 2. Cost Categories

### A. One-time costs (implementation)
Discovery, planning, UI/UX, development, integration, data migration, testing, deployment, training, handover.

### B. Monthly recurring costs
Hosting, server management, managed databases, storage, backups, monitoring, security tools, CDN, email delivery, AI API usage, GPU inference, messaging provider fees, SaaS licences, maintenance, technical support, incident response, community platform.

### C. Annual recurring costs
Domain renewal, SSL (paid certs), software licences, annual subscriptions, security assessments, infrastructure commitments, renewal/upgrade budgets.

### D. Variable consumption costs
AI tokens, API requests, GPU hours, voice generation minutes, speech recognition minutes, video generation, storage consumption, bandwidth, messaging conversations, automation executions, payment processing.

### E. Lifecycle expenses
Framework upgrades, dependency upgrades, database upgrades, OS upgrades, security patching, API version migrations, model replacement, model retraining, performance optimization, infrastructure scaling, disaster recovery, data migration, feature enhancements.

## 3. Recurring Cost Estimates (NGN/month, starting point)

| Cost item | Small site | Mid site | Web app | SaaS platform | Community |
|---|---|---|---|---|---|
| Hosting | 25,000 | 75,000 | 150,000 | 300,000 | 50,000 |
| Managed database | 0 | 30,000 | 60,000 | 120,000 | 20,000 |
| Storage & backups | 10,000 | 25,000 | 50,000 | 100,000 | 15,000 |
| Monitoring & alerts | 15,000 | 25,000 | 40,000 | 80,000 | 10,000 |
| Security scanning | 10,000 | 20,000 | 40,000 | 60,000 | 5,000 |
| Email delivery | 5,000 | 15,000 | 30,000 | 60,000 | 5,000 |
| CDN | 5,000 | 10,000 | 20,000 | 40,000 | 5,000 |
| Maintenance (Basic) | 75,000 | 75,000 | 150,000 | 300,000 | — |

## 4. AI Usage Estimates (NGN/month, starting point)

| Item | Small chatbot | Mid AI agent | Enterprise AI |
|---|---|---|---|
| Model requests | 5,000 | 25,000 | 100,000 |
| Token volume | 1M | 10M | 100M |
| Knowledge-base docs | 100 | 1,000 | 10,000 |
| Concurrent agents | 1 | 5 | 25 |

> AI usage is usage-based, never unlimited. Overage rates applied beyond plan limits.

## 5. Total Cost of Ownership (12-month & 36-month)

Every estimate includes:
- 12-month TCO = implementation + 12 × monthly recurring + annual recurring
- 36-month TCO = implementation + 36 × monthly recurring + 3 × annual recurring

Scenario analysis included:
- What happens if usage doubles?
- What happens if infrastructure costs increase 20%?

## 6. Usage Alerts & Cost Controls

- Usage thresholds with email alerts at 70%, 90%, 100% of plan
- Cost-control recommendations: model downgrade, caching, execution limits, retention policies
- Auto-scaling boundaries to prevent runaway costs

## 7. Lifecycle Expense Schedule

| Expense | Frequency | Trigger |
|---|---|---|
| Security patching | Monthly | OS/dependency patches |
| Dependency review | Quarterly | Vulnerability scanning |
| Framework upgrade | Annual or as released | LTS releases |
| Database upgrade | Annual or as required | Version EOL |
| OS upgrade | Annual or as required | Vendor EOL |
| API version migration | As providers deprecate | Third-party deprecation |
| Model retraining | Quarterly–annual | Drift / performance decline |
| Performance optimization | Quarterly | Monitoring data |
| Infrastructure scaling | As needed | Usage growth |
| Disaster recovery drill | Annual | RTO/RPO validation |

## 8. Assumptions Requiring Validation

- Monthly recurring cost figures are estimates pending supplier confirmation
- AI usage volumes are planning assumptions, not guarantees
- TCO scenario multipliers (2× usage, +20% infra) are illustrative

## 9. Cross-References

- Maintenance pricing: `/docs/pricing/maintenance-pricing.md`
- Hosting pricing: `/docs/pricing/hosting-pricing.md`
- Education pricing: `/docs/pricing/education-pricing.md`
- Community pricing: `/docs/pricing/community-pricing.md`
- Assumptions database: `/docs/research/pricing-assumptions.md`
