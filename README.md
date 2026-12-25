# 7G — Business Model & Platform

7G engineers next-generation connectivity (terahertz communication, quantum-secured networking, holographic MIMO, AI-native RAN, semantic communication) and delivers software engineering, AI systems, automation, infrastructure, education, community kits, and business audit services.

**Hybrid model:** Custom development + proprietary products + recurring managed services + specialist AI engineering + education & training + community access + business audit.

---

## Repository Structure

| Path | Contents |
|---|---|
| `app/` | Next.js 16 application (TypeScript, Tailwind CSS, App Router) |
| `docs/` | Complete planning & operations documentation |
| `docs/business/` | Business model, revenue model, target markets, partnership model |
| `docs/research/` | Market research, competitor benchmarks, infrastructure costs, pricing assumptions |
| `docs/catalogue/` | Master service catalogue + 7 category service docs |
| `docs/pricing/` | Pricing methodology, implementation, recurring costs, maintenance, hosting, model development, TCO |
| `docs/operations/` | Project delivery SOP, maintenance SOP, incident response, backup & recovery, security management, client handover, change management |
| `docs/legal/` | Ownership & licensing, data protection, service agreement, SLA requirements |
| `docs/technical/` | Architecture, database schema, API documentation, deployment guide, security architecture, disaster recovery |
|| `docs/product/` | PRD, user journeys, acceptance criteria, release roadmap ||
|| `docs/ownership/` | Digital asset ownership, client onboarding, infrastructure access, trust & recovery, audit framework, provider management, asset pricing ||

---

## Application

**Stack:** Next.js 16 (App Router), TypeScript, Tailwind CSS, PostgreSQL (Prisma ORM)

### Run locally
```bash
cd app
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # production server
```

### Pages
- `/` — Home
- `/pricing` — Interactive project configurator (5-step estimate engine)
- `/services` — All service categories
- `/services/[category]` — Category listing
- `/services/[category]/[id]` — Detailed service page
- `/education` — Courses, bootcamps, career tracks
- `/community` — Membership tiers (Basic, Pro, Enterprise)
- `/7g-engineering` — AI engineering services
- `/about`, `/contact`, `/how-we-work`, `/portfolio`, `/resources`, `/solutions`
- `/api/enquiries` — Project enquiry submission (POST)

---

## Documentation

Key starting points:
- `docs/business/business-model.md` — Hybrid commercial model
- `docs/pricing/pricing-assumptions.md` — Editable, date-versioned assumptions
- `docs/catalogue/master-service-catalogue.md` — Full service taxonomy
- `docs/product/prd.md` — Product requirements
- `docs/technical/architecture.md` — System architecture

All pricing, service definitions, and business rules are data-driven and editable without code changes.

---

## Business Model

Five revenue divisions:
- **A.** Website & digital product development
- **B.** Custom software & business application development
- **C.** AI engineering, intelligent agents & AI model development
- **D.** Workflow automation, integrations & business process engineering
- **E.** Hosting, infrastructure, deployment, maintenance & managed services

Plus education & training, community membership, kits & resources, and business audit.

Revenue streams: one-time implementation fees, recurring monthly/annual subscriptions, usage-based pricing, installments, tiered access, referral commissions.

---

## License

All rights reserved. Documentation templates must be reviewed by qualified legal professionals before use.
