# Custom Software Development Services — 7G

**Document ID:** DOC-CAT-B  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Category:** B — Custom Software & Business Application Development

---

## Scope Framework (applies to every custom software service)

Every custom software engagement is scoped at one of four levels:

| Level | Description | Users | Typical timeline | Starting price (NGN, estimate) |
|---|---|---|---|---|
| MVP | Core feature only, validates idea | 1–10 | 4–8 weeks | ₦2,500,000 – ₦6,000,000 |
| Standard | Production-ready, core + common features | 10–100 | 8–16 weeks | ₦6,000,000 – ₦15,000,000 |
| Advanced | Multiple modules, integrations, reporting | 100–500 | 16–32 weeks | ₦15,000,000 – ₦30,000,000 |
| Enterprise | Multi-tenant, SSO, compliance, high availability | 500+ | 32–52+ weeks | ₦30,000,000 – ₦60,000,000+ |

> Prices are estimates; final scope and price set after paid discovery where required.

## Standard Attribute Template (each service)

| Attribute | Content |
|---|---|
| User & role management | Admin, manager, staff, customer roles |
| Authentication & authorization | Secure login, RBAC, MFA option |
| Database requirements | Relational (PostgreSQL) by default |
| API requirements | REST/GraphQL internal + external webhooks |
| Integration requirements | Payment, email, SMS, third-party SaaS |
| Reporting | Built-in + export |
| Audit logging | Action history for compliance |
| Backup | Daily automated + point-in-time |
| Security | OWASP Top 10, encryption at rest/in transit |
| Testing | Unit, integration, UAT |
| Scalability | Horizontal where justified |
| Deployment | CI/CD to staging/production |
| Maintenance | Corrective, preventive, adaptive, perfective, security |

## Service List

### SVC-SFT-001 — CRM
Customer relationship management: contacts, companies, deals, pipeline, tasks, reporting.
**Modules:** Contacts, companies, deals, tasks, activities, reports.
**Integrations:** Email, WhatsApp, calendar, payment.

### SVC-SFT-002 — ERP
Enterprise resource planning: finance, inventory, HR, procurement, reporting.
**Modules:** General ledger, inventory, purchasing, sales, HR, payroll-lite.

### SVC-SFT-003 — SaaS Platform
Multi-tenant software sold by subscription: tenant isolation, billing, quotas, entitlements.

### SVC-SFT-004 — Ecommerce Platform
Custom online store: catalog, cart, checkout, orders, inventory, vendor/multi-seller option.

### SVC-SFT-005 — Multi-vendor Marketplace
Platform where multiple sellers list and sell; commission handling, payouts, disputes.

### SVC-SFT-006 — Inventory Management System
Stock tracking, reorder alerts, warehouse locations, barcode option, reports.

### SVC-SFT-007 — School Management System
Students, classes, teachers, timetables, grades, attendance, parent portal.

### SVC-SFT-008 — Hospital Management System
Patients, appointments, doctors, records, billing, pharmacy-lite, reports.

### SVC-SFT-009 — Business Management System
General-purpose operations: tasks, projects, clients, invoices, documents.

### SVC-SFT-010 — HR & Payroll System
Employees, leave, payslips, tax, benefits, reports.

### SVC-SFT-011 — Project Management System
Projects, tasks, timelines, assignments, time tracking, collaboration.

### SVC-SFT-012 — Booking System
Appointments, availability, payments, confirmations, reminders.

### SVC-SFT-013 — Customer Portal
Client-facing: tickets, documents, invoices, account, knowledge base.

### SVC-SFT-014 — Vendor Portal
Supplier-facing: POs, invoices, deliveries, performance.

### SVC-SFT-015 — Logistics Platform
Fleet, routes, deliveries, tracking, proof of delivery, driver app option.

### SVC-SFT-016 — Financial Management System
Budgeting, expenses, invoicing, reconciliation, financial statements.

### SVC-SFT-017 — Workflow Management System
Visual workflow designer, approval chains, automation triggers.

### SVC-SFT-018 — Document Management System
Storage, versioning, access control, search, e-signature option.

### SVC-SFT-019 — Reporting & Analytics System
Dashboards, data connections, scheduled reports, exports.

### SVC-SFT-020 — API Development
REST/GraphQL APIs, documentation, authentication, rate limits, developer portal option.

### SVC-SFT-021 — Internal Enterprise Application
Bespoke internal tool not fitting above categories.

### SVC-SFT-022 — Custom Dashboard
Data visualization, KPIs, role-based views.

### SVC-SFT-023 — Mobile-Connected Web Application
Responsive web app with mobile-first UI, optional native wrapper.

## Risks

- Scope creep without change control (mitigated by milestone approvals)
- Data migration complexity from legacy systems
- Integration failures with third-party APIs
- Security vulnerabilities in custom code (mitigated by OWASP controls + audits)

## Recurring Costs

- Hosting & infrastructure: tier-dependent
- Maintenance retainer: ₦75,000–₦300,000+/month
- Third-party SaaS subscriptions: passed through
- Support: per support plan

## Ownership Options

Full IP transfer / perpetual licence / managed access / SaaS access (per service configuration).

## Validation

Custom software pricing benchmarks (Nigeria): Meltech, Tekora, NachamTNS, Nexoris, Artezio global (Dec 2026). All prices are estimates requiring discovery-based validation.
