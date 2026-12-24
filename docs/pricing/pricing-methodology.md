# Pricing Methodology — 7G

**Document ID:** DOC-PRC-001  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Financial & Pricing Analyst

---

## 1. Core Pricing Formula

**Selling price = Direct delivery cost ÷ (1 − Target gross margin)**

Direct delivery costs include:
- Engineering labour (role × day rate × days)
- Product design
- Project management
- QA / testing
- Infrastructure setup
- Third-party expenses (domains, APIs, suppliers)
- Specialist contractors
- Research
- Testing
- Instructor time (for education)
- Curriculum development (for education)
- Community moderation (for community)

Operating overhead and tax considerations are applied separately at company level — never baked into a single flat markup across all services.

Target gross margins differ by service category. Margins are editable in the admin panel.

## 2. Supported Pricing Methodologies

| ID | Methodology | When used |
|---|---|---|
| P-01 | Fixed-price packages | Defined scope, standard deliverables (websites, basic automation) |
| P-02 | Starting prices | Floor price; final quoted after discovery |
| P-03 | Custom quotations | Bespoke scope, sales-assigned price |
| P-04 | Hourly/daily consulting | Advisory, audits, feasibility |
| P-05 | Milestone-based pricing | Payments tied to delivery gates |
| P-06 | Monthly subscriptions | SaaS, retainers, managed services, community |
| P-07 | Annual subscriptions | Prepaid, discounted vs monthly |
| P-08 | Usage-based pricing | AI tokens, API calls, GPU hours, executions |
| P-09 | Per-user / per-seat pricing | SaaS licences, community seats |
| P-10 | Per-agent pricing | AI agent concurrency |
| P-11 | Per-workflow pricing | Automation volume |
| P-12 | Per-integration pricing | Integration count |
| P-13 | Infrastructure pass-through | Cloud bills recharged at cost + markup |
| P-14 | Hybrid pricing | Combination of above |
| P-15 | Installment pricing | Education tuition split over 3–6 months |
| P-16 | Tiered access pricing | Community tiers (basic, pro, enterprise) |

## 3. Estimate Output Structure

Every estimate shows, in this order:

1. One-time implementation fee
2. Recurring monthly charges
3. Recurring annual charges
4. Usage-based charges
5. Third-party charges
6. Optional features
7. Exclusions
8. Estimated delivery duration
9. Assumptions
10. Contingency allowance (where appropriate)
11. 12-month and 36-month total cost of ownership

All estimates are **estimates, not guaranteed quotations**. Currency: NGN or USD with date-versioned exchange rate.

## 4. Configurability

All pricing is editable through the internal administration panel:
- Labour rates by role
- Target margins by category
- Supplier prices (date-versioned)
- Currency exchange rates
- Maintenance package fees
- Markup percentages
- Education fees
- Community membership fees
- Kit prices
- Audit fees

No code change required to update prices. The company can change its business model without rebuilding the application.

## 5. Pricing Validation Rules

- Never apply a single fixed markup to every project
- Never promise unlimited AI usage — defined limits with overage rates
- Never hide recurring costs inside accordions or small print
- Never quote foundation model pretraining like ordinary app development
- Distinguish competitor selling prices, supplier costs, internal costs, and final selling prices
- Record date checked and source URL for every supplier price
- Education tuition never quoted without installment terms for bootcamp+
- Community membership always shows monthly and annual options

## 6. Assumptions Requiring Validation

- Target margins by category are placeholders pending leadership approval
- Labour day rates are internal assumptions pending HR/finance validation
- Exchange rate placeholder (₦1,500 = $1) pending verification
- Education installment terms require finance/legal validation

## 7. Cross-References

- Assumptions database: `/docs/research/pricing-assumptions.md`
- Implementation pricing: `/docs/pricing/implementation-pricing.md`
- Recurring costs: `/docs/pricing/recurring-costs.md`
- Maintenance pricing: `/docs/pricing/maintenance-pricing.md`
- Hosting pricing: `/docs/pricing/hosting-pricing.md`
- Model development pricing: `/docs/pricing/model-development-pricing.md`
- Education pricing: `/docs/pricing/education-pricing.md`
- Community pricing: `/docs/pricing/community-pricing.md`
- Audit pricing: `/docs/pricing/audit-pricing.md`
- TCO: `/docs/pricing/total-cost-of-ownership.md`
