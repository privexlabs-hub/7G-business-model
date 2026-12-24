# Workflow Automation & Integration Services — 7G

**Document ID:** DOC-CAT-E  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Category:** E — Workflow Automation, Integrations & Business Process Engineering

---

## Platform Options Compared

| Platform | Best for | Pricing model | Self-hosted? | Execution limits | Maintenance |
|---|---|---|---|---|---|
| n8n | Technical teams, self-host option | Free (self-hosted) / subscription (cloud) | Yes | Workflow runs | Self-managed if self-hosted |
| Make (Integromat) | Business users, many app connections | Operations-based subscription | No | Operations/month | SaaS-managed |
| Zapier | Non-technical, simple automations | Tasks-based subscription | No | Tasks/month | SaaS-managed |
| Custom-coded | Complex logic, unique integrations, high volume | Development + hosting | Yes | Infrastructure-limited | 7G-managed |

**Guidance:** Recommend n8n self-hosted for cost-sensitive clients wanting control; Make/Zapier for speed and non-technical teams; custom-coded when execution volume, security, or custom logic demands it.

## Service List

### SVC-ATM-001 — Workflow Automation
Multi-step automated processes across your apps (form → CRM → email → Slack).

### SVC-ATM-002 — Business Process Automation
End-to-end business processes: order-to-cash, procure-to-pay, employee onboarding.

### SVC-ATM-003 — CRM Automation
Lead assignment, deal stage updates, task creation, follow-up reminders.

### SVC-ATM-004 — Ecommerce Automation
Order sync, inventory updates, customer notifications, abandoned cart.

### SVC-ATM-005 — Document Automation
Generate contracts, invoices, reports from templates; route for approval.

### SVC-ATM-006 — Invoice Processing
Extract invoice data, match to POs, route for approval, export to accounting.

### SVC-ATM-007 — Email Automation
Auto-responders, drip campaigns, inbox triage, attachments handling.

### SVC-ATM-008 — WhatsApp Automation
WhatsApp Business Platform flows: confirmations, reminders, broadcasts.

### SVC-ATM-009 — Telegram Automation
Telegram bot commands, group management, notifications.

### SVC-ATM-010 — API Integrations
Connect two or more systems via REST/GraphQL/SOAP APIs.

### SVC-ATM-011 — Payment Integrations
Paystack, Flutterwave, Stripe, PayPal; webhooks, reconciliation.

### SVC-ATM-012 — Data Synchronization
Keep records consistent across CRM, ERP, ecommerce, accounting.

### SVC-ATM-013 — Reporting Automation
Scheduled reports, data extraction, delivery to stakeholders.

### SVC-ATM-014 — AI-powered Workflows
Workflows with AI steps (classification, extraction, drafting, summarization).

### SVC-ATM-015 — Multi-system Orchestration
Coordinate actions across 3+ systems with error handling and retries.

### SVC-ATM-016 — Internal Approval Workflows
Multi-stage approvals with audit trail, escalation, deadlines.

### SVC-ATM-017 — Enterprise Automation
Organization-wide automation program with governance, monitoring, SLAs.

## Attributes per Automation

| Attribute | Values |
|---|---|
| Number of workflows | Configurable |
| Steps per workflow | Configurable |
| Integrations | Configurable |
| Execution runs/month | Usage-based |
| AI involvement | Yes/No (+model cost) |
| Error handling | Retries, dead-letter, alerts |
| Monitoring | Yes/No |
| Approval processes | Yes/No |
| Platform | n8n / Make / Zapier / custom |
| Output format | JSON, CSV, PDF, email, webhook |

## Risks

- Third-party API changes breaking automations
- Execution limit overruns (tasks/operations/month)
- Credential exposure in automation platforms
- Silent failures without monitoring
- Data sync conflicts (last-write-wins issues)

## Recurring Costs

- Platform subscription (Make/Zapier/n8n cloud) or self-hosting cost
- Execution runs (usage-based)
- AI steps (model usage, pass-through)
- Maintenance & monitoring

## Validation

Automation platform pricing (n8n, Make, Zapier) not yet validated against live pricing pages. All automation prices are estimates requiring platform confirmation at quote time.
