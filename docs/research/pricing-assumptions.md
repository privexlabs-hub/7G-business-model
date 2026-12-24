# Pricing Assumptions Database — 7G

**Document ID:** DOC-RES-004  
**Version:** 1.0  
**Status:** Draft — editable assumptions database  
**Owner:** Financial & Pricing Analyst  
**Last updated:** 2026-12-24

---

## 1. Purpose

This is the **single source of truth** for all pricing assumptions used by the pricing engine. Every value here is:

- Editable through the internal administration panel (no code change required)
- Date-versioned with an effective date
- Tagged with confidence level (Confirmed / Assumption / Requires validation)
- Stored with currency and source reference

Do not hardcode supplier pricing anywhere in the application. Read from this assumptions layer.

## 2. Currency Assumptions

| Assumption | Value | Currency | Effective date | Confidence | Source |
|---|---|---|---|---|---|
| Default NGN → USD exchange rate | 1,500 | NGN per USD | 2026-12-24 | Assumption | Requires validation |
| USD → NGN exchange rate | 1,500 | NGN per USD | 2026-12-24 | Assumption | Requires validation |
| Billing currencies supported | NGN, USD | — | 2026-12-24 | Confirmed | Business decision |

> The ₦1,500/$1 rate is a placeholder assumption. It must be replaced with a verified rate before any customer-facing estimate is issued.

## 3. Labour Rate Assumptions (NGN/day — internal delivery cost)

| Role | Day rate (NGN) | Confidence | Requires validation |
|---|---|---|---|
| Junior developer | 40,000 | Assumption | Yes |
| Mid developer | 75,000 | Assumption | Yes |
| Senior developer | 125,000 | Assumption | Yes |
| Product designer | 80,000 | Assumption | Yes |
| Project manager | 90,000 | Assumption | Yes |
| QA engineer | 60,000 | Assumption | Yes |
| AI/ML engineer | 150,000 | Assumption | Yes |
| DevOps engineer | 130,000 | Assumption | Yes |
| Cybersecurity auditor | 150,000 | Assumption | Yes |
| Technical writer | 50,000 | Assumption | Yes |
| Course instructor | 100,000 | Assumption | Yes |
| Curriculum developer | 120,000 | Assumption | Yes |
| Community moderator | 60,000 | Assumption | Yes |
| Business auditor | 150,000 | Assumption | Yes |
| 7G research engineer | 200,000 | Assumption | Yes — specialist role |
| Quantum security specialist | 250,000 | Assumption | Yes — specialist role |
| Terahertz systems engineer | 250,000 | Assumption | Yes — specialist role |

> These are internal costing rates, not customer billing rates. Selling price = cost ÷ (1 − margin).

## 4. Target Gross Margin by Service Category

| Category | Target gross margin | Confidence |
|---|---|---|
| Website development | 55% | Assumption |
| Custom software | 60% | Assumption |
| AI engineering | 65% | Assumption |
| Workflow automation | 60% | Assumption |
| Hosting & managed services | 70% | Assumption |
| SaaS subscriptions | 80% | Assumption |
| Education & training | 70% | Assumption |
| Community membership | 85% | Assumption |
| Kits & resources | 90% | Assumption |
| Business audit | 75% | Assumption |
| Consulting & audits | 75% | Assumption |
| 7G research & engineering | 70% | Assumption |

## 5. Infrastructure Markup Assumptions

| Item | Markup on supplier cost | Billing | Confidence |
|---|---|---|---|
| Hosting pass-through | 20% | Monthly | Assumption |
| Managed database pass-through | 20% | Monthly | Assumption |
| AI inference pass-through | 25% | Usage-based | Assumption |
| WhatsApp messaging pass-through | 20% | Usage-based | Assumption |
| Domain registration pass-through | 15% | Annual | Assumption |
| Terahertz equipment pass-through | 30% | One-time + monthly | Assumption — requires validation |
| Quantum key distribution pass-through | 30% | One-time + monthly | Assumption — requires validation |

## 6. Recurring Cost Assumptions (per month, NGN — starting point)

| Item | Small site | Mid site | Web app | SaaS platform | Community |
|---|---|---|---|---|---|
| Hosting | 25,000 | 75,000 | 150,000 | 300,000 | 50,000 |
| Managed database | 0 | 30,000 | 60,000 | 120,000 | 20,000 |
| Storage & backups | 10,000 | 25,000 | 50,000 | 100,000 | 15,000 |
| Monitoring & alerts | 15,000 | 25,000 | 40,000 | 80,000 | 10,000 |
| Security scanning | 10,000 | 20,000 | 40,000 | 60,000 | 5,000 |
| Email delivery | 5,000 | 15,000 | 30,000 | 60,000 | 5,000 |
| CDN | 5,000 | 10,000 | 20,000 | 40,000 | 5,000 |
| Community platform | — | — | — | — | 30,000 |

## 7. Maintenance Package Assumptions (monthly fee, NGN)

| Package | Fee (NGN/month) | Included hours | Response target | Confidence |
|---|---|---|---|---|
| Basic | 75,000 | 2 | 5 business days | Assumption |
| Standard | 150,000 | 5 | 3 business days | Assumption |
| Advanced | 300,000 | 12 | 1 business day | Assumption |
| Managed infrastructure | 100,000+ | — | 1 business day | Assumption |
| Enterprise | Custom | — | SLA-defined | Assumption |

## 8. AI Usage Assumptions (per month)

| Item | Small chatbot | Mid AI agent | Enterprise AI | Confidence |
|---|---|---|---|---|
| Model requests | 5,000 | 25,000 | 100,000 | Assumption |
| Token volume (input+output) | 1M | 10M | 100M | Assumption |
| Knowledge-base documents | 100 | 1,000 | 10,000 | Assumption |
| Concurrent agents | 1 | 5 | 25 | Assumption |

> Never promise unlimited AI usage. All AI plans have defined limits with overage rates.

## 9. Education & Training Pricing Assumptions (NGN)

| Program type | Fee (NGN) | Duration | Installment option | Confidence |
|---|---|---|---|---|
| Introductory workshop (1 day) | 50,000 | 1 day | No | Assumption |
| Short course (4 weeks) | 150,000 | 4 weeks | 2 installments | Assumption |
| Bootcamp (12 weeks) | 600,000 | 12 weeks | 3–6 installments | Assumption |
| Career track (6 months) | 1,200,000 | 6 months | 6 installments | Assumption |
| Corporate training (per person) | 200,000 | 2 weeks | No | Assumption |
| Masterclass (2 days) | 100,000 | 2 days | No | Assumption |
| 7G Readiness Bootcamp (8 weeks) | 800,000 | 8 weeks | 4 installments | Assumption — requires validation |
| Quantum Security Masterclass (3 days) | 150,000 | 3 days | No | Assumption — requires validation |

> Education prices are benchmarks against AltSchool (~₦203k), Utiva (₦250k), GOMYCODE, and bootcamp range (₦275k–₦5.2M). All require validation.

## 10. Community Membership Assumptions (NGN)

| Tier | Monthly fee | Annual fee | Features | Confidence |
|---|---|---|---|---|
| Basic (student) | 2,500 | 25,000 | Community access, resource library, roadmaps | Assumption |
| Pro (practitioner) | 7,500 | 75,000 | All Basic + mentorship, members-only events, kit discounts | Assumption |
| Enterprise (team) | 25,000 | 250,000 | All Pro + team seats, admin dashboard, corporate training | Assumption |

> Benchmark: TechinHausaPlus ₦36,999/year; Fintech Assoc. ₦20,000/year.

## 11. Kit & Resource Pricing Assumptions (NGN — one-time)

| Item type | Price range | Notes | Confidence |
|---|---|---|---|
| Website starter template | 25,000 – 75,000 | Next.js/WordPress starter | Assumption |
| AI prompt library | 15,000 – 50,000 | Brand voice, support, sales prompts | Assumption |
| Boilerplate code | 50,000 – 200,000 | CRM, SaaS, ecommerce boilerplate | Assumption |
| Documentation pack | 30,000 – 100,000 | API docs, runbook, architecture | Assumption |
| Course curriculum | 200,000 – 500,000 | Full course syllabus + materials | Assumption |
| Terahertz beamforming template kit | 100,000 – 300,000 | 7G reference design | Assumption — requires validation |
| Quantum key distribution kit | 150,000 – 500,000 | 7G quantum security reference | Assumption — requires validation |
| Semantic communication SDK | 200,000 – 600,000 | 7G semantic comms reference | Assumption — requires validation |

## 12. Business Audit Pricing Assumptions (NGN)

| Audit type | Fee (NGN) | Duration | Notes | Confidence |
|---|---|---|---|---|
| Strategy session (2-hour) | 40,000 | 1 day | Written action plan | Benchmark: Kengalia |
| Business audit (full operations) | 85,000 | 3–5 days | Report + 90-day plan | Benchmark: Kengalia |
| IT consulting starter | 150,000 | 3–6 weeks | Technology audits, roadmap | Benchmark: Xoftpro |
| IT consulting professional | 500,000 | Full scope | Integrations, priority delivery | Benchmark: Xoftpro |
| SaaS readiness audit | 450,000 – 900,000 | ~2 weeks | Scored report, fix tickets | Benchmark: Mpaukwu |
| NDPA Quick-Start | 450,000 – 850,000 | 2–3 weeks | Data inventory, privacy notice | Benchmark: BerleyData |
| NDPA Compliance Build | 1,200,000 – 2,500,000 | 4–6 weeks | Full compliance package | Benchmark: BerleyData |
| Commerce platform audit | 1,000,000 | Fixed | ₦500k credited if build follows | Benchmark: Kommandhub |
| 7G-readiness audit | 1,500,000 – 3,000,000 | 2–4 weeks | 7G-readiness assessment | Assumption — requires validation |
| Quantum security audit | 2,000,000 – 5,000,000 | 3–6 weeks | Quantum security assessment | Assumption — requires validation |
| Spectrum governance audit | 1,000,000 – 2,500,000 | 2–4 weeks | Spectrum governance assessment | Assumption — requires validation |

## 13. Configuration Notes

- Add new assumptions by inserting rows; never delete historical rows (version by effective date)
- The admin pricing panel exposes: labour rates, margins, markups, recurring costs, maintenance fees, exchange rates, education fees, community fees, kit prices, audit fees
- Changes take effect on the next estimate generated after the effective date

## 14. Validation Checklist (before launch)

- [ ] Replace placeholder NGN/USD exchange rate with verified rate
- [ ] Validate internal labour rates with finance/HR
- [ ] Confirm supplier infrastructure pricing at deployment
- [ ] Confirm WhatsApp Nigeria per-conversation rates from Meta
- [ ] Set target margins with leadership approval
- [ ] Validate education pricing against AltSchool, Utiva, GOMYCODE
- [ ] Validate community pricing against TechinHausaPlus, Fintech Assoc.
- [ ] Validate audit pricing against Kengalia, Xoftpro, Mpaukwu
- [ ] Validate 7G-specific pricing when commercially available
- [ ] Document every assumption's owner and review date
