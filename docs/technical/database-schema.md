# Database Schema — 7G

**Document ID:** DOC-TECH-002  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Enterprise Software Architect

---

## 1. Core Entities

### organisations
- id, name, slug, currency, created_at, updated_at

### users
- id, organisation_id, email, password_hash, role (super_admin, admin, staff, client, student, instructor), created_at

### clients
- id, organisation_id, name, email, phone, address, currency, status, created_at

### contacts
- id, client_id, name, email, phone, role, created_at

### students
- id, organisation_id, name, email, phone, address, currency, status, enrolled_at, created_at

### student_enrolments
- id, student_id, course_id, status (enrolled, active, completed, dropped, refunded), payment_status, installment_plan, started_at, completed_at, certificate_issued_at, created_at

### services (service catalogue)
- id, category, name, description, starting_price, currency, pricing_methodology, target_margin, estimated_timeline, active, created_at, updated_at

### service_attributes (key/value per service)
- id, service_id, key, value

### courses (education division)
- id, name, description, duration_weeks, price_ngn, price_usd, installment_allowed, certificate_included, community_access_days, active, created_at, updated_at

### course_modules
- id, course_id, title, description, order_index, content_type, content_url, duration_hours

### leads
- id, organisation_id, name, email, phone, source, status, value, created_at

### enquiries (project configurator submissions)
- id, client_id, service_id, configuration (JSON), estimate (JSON), currency, status, created_at

### proposals
- id, enquiry_id, client_id, title, total, currency, version, status, valid_until, pdf_url, created_at

### projects
- id, proposal_id, client_id, name, status, budget, payment_schedule, assigned_team, start_date, end_date, created_at

### milestones
- id, project_id, name, due_date, status, approved_by, approved_at, created_at

### tasks
- id, milestone_id, title, assignee_id, status, due_date, created_at

### invoices
- id, project_id, client_id, student_id, amount, currency, status, due_date, paid_at, created_at

### payments
- id, invoice_id, amount, currency, method, reference, created_at

### subscriptions
- id, client_id, student_id, plan, monthly_fee, currency, status, next_billing, created_at

### expenses
- id, project_id, category, amount, currency, description, created_at

### infrastructure_assets
- id, client_id, type (domain/server/db/storage/ssl/etc.), provider, reference, cost, renewal_date, owned_by (client/company)

### maintenance_contracts
- id, client_id, package, monthly_fee, currency, status, renewal_date, support_hours

### incidents
- id, project_id, severity, title, description, status, detected_at, resolved_at, created_at

### security_findings
- id, project_id, severity, title, status, detected_at, remediated_at, created_at

### partners
- id, name, category, commission_percentage, status, created_at

### referrals
- id, partner_id, client_id, student_id, project_id, commission_amount, status, paid_at, created_at

### pricing_assumptions
- id, key, value, currency, effective_date, source_url, confidence, created_at

### audit_logs
- id, user_id, action, entity_type, entity_id, metadata (JSON), created_at

### tenant_isolation
- enforced at query level: all client-scoped queries filtered by client_id/organisation_id

## 2. Security Notes

- No plaintext secrets in database (secrets via secret-management references)
- Passwords hashed (bcrypt/argon2)
- Row-level or application-level tenant isolation enforced
- Audit log on sensitive actions (finance, infra, user management)
- Student data isolated per student_id; NDPA-compliant retention

## 3. Migrations

- Prisma migrations version-controlled
- Seed data for development (clearly labelled mock data)

## 4. Assumptions Requiring Validation

- Exact column types and indexes pending implementation review
- Multi-tenant organisation model vs single-tenant pending product decision
