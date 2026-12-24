# Product Requirements Document — 7G Platform

**Document ID:** DOC-PRD-001  
**Version:** 1.0  
**Status:** Draft  
**Owner:** Product Manager

---

## 1. Product Vision

A complete commercial ecosystem through which 7G — a software engineering, AI, education, and community company specializing in next-generation connectivity — can present services, price transparently, configure projects, generate estimates and proposals, manage clients/students/projects internally, manage hosting/infrastructure/maintenance/security, track revenue and profitability, manage referral partners and white-label arrangements, deliver education and training, manage community membership, sell kits & resources, perform business audits, and eventually commercialize proprietary SaaS products.

**Core belief:** Everything one can build for 7G can be taught. Every service we deliver is also a curriculum we can teach.

## 2. Target Users

| User type | Goals |
|---|---|
| Website visitor | Browse services, see pricing, configure a project, get an estimate, submit enquiry |
| Student / learner | Browse courses, enrol, track progress, download certificates, pay installments |
| Community member | Access community, events, mentorship, kit discounts |
| Client | Track project, approve milestones, download documents, view invoices, submit support |
| Admin (staff) | Manage catalogue, pricing, leads, clients, students, projects, finance |
| Operations | Manage maintenance, incidents, security findings, backups, renewals |
| Education coordinator | Manage courses, enrolments, instructors, certificates |
| Referral partner | Submit leads, track referrals, view commissions |

## 3. Functional Requirements

### FR-01 Public website
- Home, Services, Solutions, AI Engineering, Pricing, Education, Community, How We Work, Portfolio, Resources, About, Contact
- Dedicated pages per service category with full public service page structure

### FR-02 Service catalogue
- All services with full attribute set (master-service-catalogue.md)
- Editable via admin (no code change)

### FR-03 Pricing engine
- Supports all 16 pricing methodologies (including installment and tiered access)
- Visitor configurator: website, custom software, AI, automation, hosting, education, community, audit
- Estimates show one-time + recurring + usage-based + third-party separately
- NGN/USD with date-versioned exchange rate
- Labels estimates as estimates, not quotations
- Print-friendly estimate

### FR-04 Enquiries
- Visitor submits enquiry preserving full configuration
- No registration required to explore pricing

### FR-05 Education enrolment
- Student enrols in course preserving course selection and installment choice
- Payment processing (one-time or installment)
- Student portal access after enrolment

### FR-06 Proposals & quotations
- Generated from catalogue + pricing engine
- PDF export
- Versioning
- Client approval and signature
- Totals locked after approval (no silent changes)

### FR-07 Client management
- Leads, clients, contacts, organisations
- Sales pipeline and follow-up reminders
- Referral sources

### FR-08 Student management
- Students, enrolments, course modules, assignments, certificates
- Payment tracking (one-time or installment)
- Progress tracking

### FR-09 Community management
- Membership tiers (basic, pro, enterprise)
- Member portal access
- Event and mentorship tracking

### FR-10 Project management
- Projects, milestones, tasks, team assignments, deliverables, approvals, risks, change requests
- Client portal visibility

### FR-11 Finance
- Quotations, proposals, invoices, payments
- Recurring subscriptions
- Expenses and supplier costs
- Project cost tracking, profit margins
- Referral commissions
- Education tuition tracking (installments)

### FR-12 Infrastructure management
- Inventory of domains, DNS, hosting, servers, databases, storage, apps, SSL, backups, monitoring
- No plaintext secrets

### FR-13 Maintenance management
- Assets under management, contracts, patch schedules, backup schedules, security findings, incidents, SLA performance, renewal reminders

### FR-14 Referral & white-label
- Partner categories A–G (including education partners)
- Commission on collected revenue
- Partner portal with lead submission and tracking

### FR-15 Proprietary SaaS path
- Multi-tenancy with tenant isolation
- Subscription management, usage quotas, plan limits, feature entitlements
- Trial, upgrade/downgrade, usage reporting, offboarding, data export

### FR-16 Security
- Auth protected, RBAC, input validation, audit logs
- Secrets not exposed
- AI prompt injection defenses, tool boundaries, human approval
- Student data isolation (NDPA compliance)

### FR-17 Mobile
- All key journeys usable on mobile (pricing calculator, forms, tables readable)

## 4. Non-functional Requirements

- Performance: public site loads fast; SEO-friendly
- Accessibility: WCAG-conscious contrast, keyboard navigation
- Security: OWASP Top 10, API Security Top 10, secrets management
- Scalability: modular monolith; no microservices without need
- Reliability: backups, monitoring, incident response
- Data residency: NGN/USD billing, client-owned or company-managed infra options

## 5. Acceptance Criteria (summary)

See `/docs/product/acceptance-criteria.md`

## 6. Assumptions Requiring Validation

- SaaS multi-tenancy is a Phase 3+ item (not launch)
- White-label partner portal is Phase 2+
- Education LMS platform selection pending launch decision
- Community platform selection pending launch decision
