# AI Solutions & Intelligent Systems — 7G

**Document ID:** DOC-CAT-C  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Category:** C — AI Applications, Intelligent Agents & AI Model Development

---

## Core Principle

**Do not imply that every AI application requires fine-tuning.** Recommend the least expensive architecture that reliably meets the customer's requirements:

1. Existing model API integration (lowest engineering cost)
2. Open-weight model deployment
3. Custom RAG architecture
4. Fine-tuned model (only when prompting + RAG cannot achieve the behavior)
5. Multi-agent architecture (only when complex orchestration is genuinely required)
6. Private / self-hosted AI deployment (only when data residency/privacy forbids external APIs)
7. Custom model development (separate capital-intensive engagement — see model-engineering.md)

## Architecture Decision Attributes (per AI solution)

| Attribute | Options |
|---|---|
| Existing model integration | Yes / No |
| RAG needed | Yes / No |
| Fine-tuning necessary | Yes / No |
| Custom model justified | Yes / No |
| Knowledge-base architecture | Vector store + document pipeline |
| Prompt/instruction management | Versioned system prompts |
| Tool calling | Yes / No |
| API integration | External systems |
| Human escalation | Yes / No |
| Authentication | Per-user / per-tenant |
| Permission boundaries | Tenant isolation + RBAC |
| Usage tracking | Requests, tokens, conversations |
| Model evaluation | Benchmarks + human review |
| Hallucination controls | Grounding, citations, confidence thresholds |
| Safety controls | Prompt injection defense, output validation |
| Observability | Logging, tracing, alerts |
| Deployment options | Cloudflare Workers AI, VPS, GPU, self-hosted |

## Service List

### SVC-AI-001 — AI Brand Voice Engine
Learns a business's brand identity, voice, tone, and guidelines; generates consistent marketing and customer communication content.
**Integrates existing model:** Yes. **RAG needed:** Yes (brand guidelines + samples). **Fine-tuning:** Optional.
**Channels:** Web app, WhatsApp broadcast, email, social.
**Typical use:** Marketing content, customer communication.

### SVC-AI-002 — AI Content Generation Assistant
Generates articles, posts, captions, product descriptions per brand voice.
**Integrates existing model:** Yes. **RAG:** Optional.

### SVC-AI-003 — AI Customer Support Chatbot
Answers customer questions from knowledge base, deflects repetitive tickets.
**Integrates existing model:** Yes. **RAG needed:** Yes. **Human escalation:** Yes.

### SVC-AI-004 — AI Customer Support Agent
Tool-using agent: checks order status, updates CRM, creates tickets.
**Integrates existing model:** Yes. **Tool calling:** Yes. **Human escalation:** Yes.

### SVC-AI-005 — AI Sales Agent
Qualifies leads, books appointments, follows up via chat/email/WhatsApp.
**Integrates existing model:** Yes. **Human escalation:** Yes (to sales).

### SVC-AI-006 — AI Lead Qualification Agent
Scores and routes inbound leads based on criteria.
**Integrates existing model:** Yes. **RAG:** Optional.

### SVC-AI-007 — AI Ecommerce Shopping Assistant
Product recommendations, order help, size/fit guidance.
**Integrates existing model:** Yes. **RAG needed:** Yes (catalog).

### SVC-AI-008 — WhatsApp AI Agent
AI agent on WhatsApp Business Platform: support, sales, appointments.
**Integrates existing model:** Yes. **Channel:** WhatsApp. **Usage-based:** Per conversation/message.

### SVC-AI-009 — Telegram AI Agent
AI agent on Telegram: bot commands, group support, broadcasts.
**Integrates existing model:** Yes. **Channel:** Telegram Bot API.

### SVC-AI-010 — AI Knowledge Assistant
Internal enterprise knowledge search over documents, wikis, PDFs.
**Integrates existing model:** Yes. **RAG needed:** Yes. **Permission boundaries:** Critical.

### SVC-AI-011 — RAG System
Retrieval-augmented generation pipeline: ingestion, vector store, querying, citations.
**Standalone or component.**

### SVC-AI-012 — AI Business Intelligence Assistant
Natural-language queries over business data; chart/SQL generation.
**Integrates existing model:** Yes. **Human approval:** Required for consequential actions.

### SVC-AI-013 — AI Document Processing
Extracts data from invoices, receipts, contracts, forms.
**Integrates existing model:** Yes (vision/multimodal). **Fine-tuning:** Optional.

### SVC-AI-014 — AI Email Assistant
Drafts, triages, summarizes emails; brand-voice aware.
**Integrates existing model:** Yes.

### SVC-AI-015 — AI Appointment Agent
Schedules appointments, sends reminders, reschedules.
**Integrates existing model:** Yes. **Calendar integration:** Required.

### SVC-AI-016 — AI Voice Agent
Voice conversations (phone/voice interface).
**Integrates existing model:** Yes. **TTS/ASR required.** Usage: minutes-based.

### SVC-AI-017 — AI Call Centre Assistant
Assists call centre agents: suggested replies, call summarization, CRM logging.
**Integrates existing model:** Yes.

### SVC-AI-018 — AI Recruitment Assistant
Screens CVs, schedules interviews, candidate communication.
**Integrates existing model:** Yes. **Safety:** Bias controls, human review.

### SVC-AI-019 — AI Internal Employee Assistant
HR, IT, policy answers for employees.
**Integrates existing model:** Yes. **RAG needed:** Yes. **Permission boundaries:** Role-based.

### SVC-AI-020 — Multi-agent System
Multiple specialized agents collaborating (e.g., researcher + writer + reviewer).
**Complexity:** High. **Justification required.**

### SVC-AI-021 — AI Workflow Agents
AI agents embedded in n8n/Make/custom workflows.
**Integrates existing model:** Yes. **Trigger-based.**

### SVC-AI-022 — AI API Product
Exposes AI capability as an API for other developers.
**Billing:** Per-call/per-token usage.

### SVC-AI-023 — Custom AI-powered SaaS Platform
Multi-tenant AI SaaS: subscriptions, quotas, entitlements, billing.

## Risks (AI-specific)

- Prompt injection and indirect prompt injection
- AI data leakage (client data in training prompts)
- Model extraction
- Hallucination in customer-facing answers
- Token cost overruns (never quote unlimited)
- Third-party model provider outages

## Safety Controls

- Prompt injection defenses (input sanitization, system-prompt isolation)
- Tool permission boundaries (agents cannot execute unrestricted admin actions)
- Output validation before client delivery
- Human approval for consequential actions (payments, data writes, cancellations)
- Tenant isolation (no cross-tenant data leakage)
- Abuse monitoring (rate limits, anomaly detection)

## Recurring Costs (AI)

- Model API usage (per-token) — pass-through + margin
- Hosting (if self-hosted model)
- Knowledge-base maintenance
- Monitoring & evaluation
- Model retraining / fine-tuning updates

> Never promise unlimited AI usage. All AI plans have defined limits with overage rates.

## Validation

AI chatbot/agent pricing benchmarks (Nigeria): Nexoris, Lines Tech, LinkedIn/Auxilum, HarzoTech (2026). Model inference pricing: Cloudflare Workers AI, OpenAI (Dec 2026). All AI prices are estimates requiring architecture confirmation.
