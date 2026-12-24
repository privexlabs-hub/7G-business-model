# API Documentation — 7G

**Document ID:** DOC-TECH-003  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Senior Full-stack Engineer

---

## 1. API Style

RESTful JSON API built on Next.js route handlers (or equivalent). Versioned via URL path (`/api/v1/...`). Authenticated endpoints require JWT/session; public endpoints (pricing, enquiry submission, course enrolment) do not.

## 2. Authentication & Authorization

- POST /api/v1/auth/login
- POST /api/v1/auth/logout
- GET /api/v1/auth/me
- RBAC enforced server-side on every endpoint (role + organisation/client/student scoping)

## 3. Public Endpoints (no auth)

- GET /api/v1/services — list service catalogue
- GET /api/v1/services/:id — service detail
- GET /api/v1/courses — list education courses
- GET /api/v1/courses/:id — course detail
- POST /api/v1/pricing/calculate — calculate estimate from configuration
- POST /api/v1/enquiries — submit project enquiry (preserves configuration)
- POST /api/v1/enrolments — submit course enrolment (preserves course selection)
- GET /api/v1/pricing/assumptions — public-facing assumptions summary (no internal costs)

## 4. Admin Endpoints (auth + admin roles)

Services: GET/POST/PUT/DELETE /api/v1/admin/services
Courses: GET/POST/PUT/DELETE /api/v1/admin/courses
Pricing: GET/POST/PUT/DELETE /api/v1/admin/pricing/assumptions
CRM: /api/v1/admin/leads, /api/v1/admin/clients, /api/v1/admin/contacts
Students: /api/v1/admin/students, /api/v1/admin/enrolments
Projects: /api/v1/admin/projects, /api/v1/admin/milestones, /api/v1/admin/tasks
Finance: /api/v1/admin/proposals, /api/v1/admin/invoices, /api/v1/admin/payments, /api/v1/admin/expenses
Infrastructure: /api/v1/admin/infrastructure-assets
Maintenance: /api/v1/admin/maintenance-contracts
Incidents: /api/v1/admin/incidents
Security: /api/v1/admin/security-findings
Partners: /api/v1/admin/partners, /api/v1/admin/referrals

## 5. Client Portal Endpoints (auth + client scope)

- GET /api/v1/client/projects — own projects
- GET /api/v1/client/milestones — own milestones, approve deliverables
- GET /api/v1/client/documents — download handover/invoices
- GET /api/v1/client/invoices — own invoices
- POST /api/v1/client/support-tickets — submit support requests
- GET /api/v1/client/usage — hosting and usage information
- POST /api/v1/client/change-requests — submit change requests

## 6. Student Portal Endpoints (auth + student scope)

- GET /api/v1/student/courses — own courses
- GET /api/v1/student/modules/:courseId — course modules
- POST /api/v1/student/assignments/:moduleId — submit assignment
- GET /api/v1/student/certificates — own certificates
- GET /api/v1/student/invoices — own invoices
- GET /api/v1/student/payments — own payment history
- POST /api/v1/student/support-tickets — submit support requests

## 7. Error Handling

- Standard error envelope: { error: { code, message, details } }
- HTTP status codes: 400 validation, 401 unauth, 403 forbidden, 404 not found, 429 rate-limited, 500 server

## 8. Rate Limiting

- Per-IP and per-user rate limits on auth and pricing endpoints
- Abuse monitoring on AI-related endpoints (if any public AI endpoints)

## 9. Assumptions Requiring Validation

- API versioning strategy pending implementation
- Webhook requirements (payment, WhatsApp) pending provider selection
