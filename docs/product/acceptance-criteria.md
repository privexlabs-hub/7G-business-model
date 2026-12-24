# Acceptance Criteria — 7G Platform

**Document ID:** DOC-PRD-003  
**Version:** 1.0  
**Status:** Draft  
**Owner:** Product Manager / QA

---

## Public Website

- [ ] Visitors can explore all service categories
- [ ] Each service has a detailed explanation (problem, solution, process, pricing, risks, ownership)
- [ ] Pricing is visible on service pages and configurator
- [ ] Recurring costs are disclosed (monthly/annual/usage)
- [ ] Risks are explained in plain language
- [ ] Ownership options are explained
- [ ] Project configurator works and estimates update correctly
- [ ] Visitors can submit enquiries without registering

## Pricing

- [ ] Every category has configurable pricing via admin
- [ ] Optional features calculate correctly
- [ ] One-time and recurring charges are separated
- [ ] Currency handling works (NGN/USD with exchange rate)
- [ ] Usage-based costs supported
- [ ] Installment pricing supported for education
- [ ] Tiered access pricing supported for community
- [ ] Pricing assumptions documented and date-versioned
- [ ] Administrators can update prices without code changes

## Education

- [ ] Visitors can browse courses
- [ ] Students can enrol with one-time or installment payment
- [ ] Students can track course progress
- [ ] Students can download certificates on completion
- [ ] Installment payments are tracked
- [ ] Education pricing is configurable via admin

## Community

- [ ] Visitors can view community tiers
- [ ] Members can subscribe (monthly or annual)
- [ ] Members can access members-only content
- [ ] Members receive kit discounts
- [ ] Community pricing is configurable via admin

## Client Management

- [ ] Enquiries can be managed (view, qualify, convert)
- [ ] Proposals can be generated (PDF, versioned)
- [ ] Projects can be tracked (milestones, tasks, status)
- [ ] Milestones can be approved by clients
- [ ] Documents can be downloaded (invoices, handover)
- [ ] Support requests can be submitted via client portal

## Student Management

- [ ] Enrolments can be managed (view, confirm, drop)
- [ ] Course modules can be tracked
- [ ] Assignments can be submitted and graded
- [ ] Certificates can be issued and downloaded
- [ ] Student payments (one-time/installment) can be recorded

## Operations

- [ ] Hosting assets can be tracked (inventory)
- [ ] Maintenance contracts can be managed
- [ ] Recurring costs can be recorded
- [ ] Security findings can be tracked
- [ ] Incidents can be managed (severity, status)
- [ ] Renewal reminders can be generated

## Finance

- [ ] Invoices can be generated
- [ ] Payments can be recorded
- [ ] Project costs can be tracked
- [ ] Profitability can be calculated (gross margin)
- [ ] Recurring revenue can be reported (MRR/ARR)
- [ ] Education tuition revenue can be reported

## Security

- [ ] Admin access is protected (auth + RBAC)
- [ ] Roles and permissions work (tenant isolation)
- [ ] Client/student data is isolated
- [ ] Secrets are not exposed (no plaintext in DB)
- [ ] Inputs are validated
- [ ] Important actions are logged (audit trail)
- [ ] Backups can be restored (test procedure)
- [ ] Dependencies can be checked (SCA/vulnerability scan)

## Mobile

- [ ] All important user journeys work on mobile
- [ ] Pricing calculators are usable on small screens
- [ ] Tables remain readable (responsive or scrollable)
- [ ] Forms are accessible (labels, keyboard)

## Assumptions Requiring Validation

- Acceptance thresholds (performance, uptime) pending leadership sign-off
