# Technical Architecture — 7G

**Document ID:** DOC-TECH-001  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Enterprise Software Architect

---

## 1. Architecture Decision

**Modular monolith** — chosen as the starting point. Microservices are not introduced without a demonstrated need (per execution rules: do not build microservices without demonstrated need).

The platform comprises:
- Public website (Next.js, SSR/SSG for SEO and performance)
- Admin dashboard (Next.js, authenticated, RBAC)
- Client/student portal (Next.js, authenticated, scoped to client/student data)
- API layer (Next.js route handlers or dedicated API module)
- Background jobs (queue for PDF generation, emails, AI processing, certificate generation)
- Database (PostgreSQL)
- Object storage (for documents, backups, course materials, kits)
- LMS / course platform (for education division)
- Community platform (for community division)

## 2. Technology Stack

| Layer | Technology | Rationale |
|---|---|---|
| Framework | Next.js + TypeScript | SEO-friendly public site, full-stack in one repo |
| Styling | Tailwind CSS | Rapid, consistent UI; accessible components |
| UI components | Accessible component system (Radix-like primitives + Tailwind) | WCAG-conscious |
| Database | PostgreSQL | Relational integrity for finance, clients, students, projects |
| ORM | Prisma | Type-safe migrations, strong typing |
| Authentication | Secure auth with RBAC (NextAuth/JWT or equivalent) | Role-based access (client, student, admin, staff) |
| Object storage | S3-compatible (to be selected) | Documents, backups, course materials, kits |
| Background jobs | Queue (to be selected: in-memory, BullMQ, or cloud queue) | PDFs, emails, AI jobs, certificates |
| Transactional email | Provider TBD (SendGrid/Mailgun/Postmark/SES) | Notifications, invoices |
| PDF generation | Library TBD | Proposals, invoices, reports, certificates |
| Logging | Structured logging | Observability |
| Monitoring/error tracking | Provider TBD | Uptime, errors |

## 3. Environment Separation

- Development, staging, production environments
- Database migrations and backups in each
- CI/CD workflows (GitHub Actions or equivalent)
- Environment variables for configuration; `.env.example` provided (no real secrets committed)

## 4. Public Website Requirements

- Performant and SEO-friendly (SSR/SSG, metadata, sitemap)
- Responsive, mobile-first
- Accessible (WCAG-conscious contrast, keyboard navigation)

## 5. Admin System Requirements

- Secure authentication and RBAC
- All sensitive actions logged (audit trail)
- Secrets never stored in database (secret-management references only)

## 6. Student Portal Requirements

- Course progress tracking
- Certificate download
- Assignment submission
- Community access
- Payment/installment tracking

## 7. Assumptions Requiring Validation

- ORM choice (Prisma vs Drizzle vs raw SQL) pending team confirmation
- Background job provider pending infrastructure decision
- Email provider pending cost validation for Nigeria/international delivery
- LMS platform selection pending education launch decision
- Community platform selection pending launch decision
