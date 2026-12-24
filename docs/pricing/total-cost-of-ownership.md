# Total Cost of Ownership (TCO) — 7G

**Document ID:** DOC-PRC-010  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Financial & Pricing Analyst

---

## Principle

Every client receives 12-month and 36-month TCO estimates so they understand the true cost of ownership, not just the build price.

## TCO Formula

- **12-month TCO** = Implementation fee + (12 × Monthly recurring) + Annual recurring
- **36-month TCO** = Implementation fee + (36 × Monthly recurring) + (3 × Annual recurring)

## Illustrative TCO Scenarios (NGN, estimates)

### Scenario 1 — Small business website (WordPress)

| Cost element | Year 1 | Year 2 | Year 3 |
|---|---|---|---|
| Implementation | ₦400,000 | — | — |
| Hosting (₦25,000/mo) | ₦300,000 | ₦300,000 | ₦300,000 |
| Maintenance Basic (₦75,000/mo) | ₦900,000 | ₦900,000 | ₦900,000 |
| Domain + SSL (annual) | ₦30,000 | ₦30,000 | ₦30,000 |
| **TCO** | **₦1,630,000** | **₦1,230,000** | **₦1,230,000** |
| **36-month cumulative** | | | **₦4,090,000** |

### Scenario 2 — Mid web application (custom)

| Cost element | Year 1 | Year 2 | Year 3 |
|---|---|---|---|
| Implementation | ₦10,000,000 | — | — |
| Hosting (₦150,000/mo) | ₦1,800,000 | ₦1,800,000 | ₦1,800,000 |
| Maintenance Advanced (₦300,000/mo) | ₦3,600,000 | ₦3,600,000 | ₦3,600,000 |
| Domain + SSL (annual) | ₦50,000 | ₦50,000 | ₦50,000 |
| **TCO** | **₦15,450,000** | **₦5,450,000** | **₦5,450,000** |
| **36-month cumulative** | | | **₦26,350,000** |

### Scenario 3 — AI support agent (usage-based)

| Cost element | Year 1 | Year 2 | Year 3 |
|---|---|---|---|
| Implementation | ₦2,000,000 | — | — |
| Hosting (₦75,000/mo) | ₦900,000 | ₦900,000 | ₦900,000 |
| AI usage (10M tokens/mo, est.) | ₦600,000 | ₦600,000 | ₦600,000 |
| Maintenance Standard (₦150,000/mo) | ₦1,800,000 | ₦1,800,000 | ₦1,800,000 |
| **TCO** | **₦5,300,000** | **₦3,300,000** | **₦3,300,000** |
| **36-month cumulative** | | | **₦11,900,000** |

> AI usage costs scale with volume; if usage doubles, AI line doubles. TCO estimates assume constant usage unless noted.

## Scenario Analysis (disclosed to clients)

- **Usage doubles:** AI tokens, API calls, messaging, and execution-based costs double
- **Infrastructure +20%:** Hosting line increases proportionally
- **Support upgrade:** Moving Basic → Advanced increases monthly recurring by package delta

## Usage Alerts & Cost Controls

- Alerts at 70% / 90% / 100% of plan limits
- Recommendations: model downgrade, caching, execution limits, retention policies
- Overage rates published per plan

## Assumptions Requiring Validation

- All recurring cost figures are estimates pending supplier confirmation
- AI usage volumes are planning assumptions
- TCO figures are illustrative, not quotations

## Cross-References

- Recurring costs: `/docs/pricing/recurring-costs.md`
- Implementation pricing: `/docs/pricing/implementation-pricing.md`
- Assumptions database: `/docs/research/pricing-assumptions.md`
