# Infrastructure Cost Benchmark — 7G

**Document ID:** DOC-RES-003  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Research date:** 2026-12-24

---

## 1. Purpose

Benchmark infrastructure supplier costs so that infrastructure pass-through charges and managed-infrastructure fees are grounded in real supplier pricing, not invented figures.

## 2. AI / Model Inference (published)

| Provider | Model | Input ($/1M tokens) | Output ($/1M tokens) | Notes |
|---|---|---|---|---|
| Cloudflare Workers AI | Llama 3.1 8B FP8 | 0.152 | 0.287 | Free tier: 10k neurons/day |
| Cloudflare Workers AI | Llama 3.2 3B | 0.051 | 0.335 | — |
| Cloudflare Workers AI | Llama 3.2 1B | 0.027 | — | — |
| Cloudflare Workers AI | Llama 3.3 70B FP8 fast | 0.293 | 2.253 | — |
| OpenAI | GPT-4o | 2.50 | 10.00 | Public API |

**Implication:** For cost-sensitive Nigerian clients, smaller open-weight models via Cloudflare or self-hosted models are dramatically cheaper than GPT-4o. 7G should recommend the least expensive architecture that meets requirements.

## 3. Cloud Hosting (general benchmarks — requires live confirmation)

| Provider | Typical entry point | Billing model | Best fit |
|---|---|---|---|
| DigitalOcean | Droplets from ~$4–6/month | Per-second (min 60s/$0.01) from 2026-01-01 | SME apps, predictable workloads |
| Hetzner Cloud | Competitive EU pricing | Hourly/monthly | Non-Nigeria-resident workloads, price-performance |
| AWS EC2 | Usage-based, On-Demand highest | Per-second/hour | Enterprise, existing AWS commitments |
| GCP / Azure | Usage-based | Per-second/hour | Enterprise, existing commitments |
| Vercel | Hobby free; Pro $20/user/month | Subscription + usage | Next.js frontend hosting, edge functions |
| Cloudflare Pages/Workers | Free tier available | Usage-based | Edge AI apps, static sites |

**Assumption:** Exact monthly cost for a given workload (vCPU/RAM/storage/bandwidth) must be calculated at quote time using provider calculators. Not hardcoded.

## 4. Messaging (WhatsApp Business Platform)

- Conversation-based pricing: charged per 24-hour session by category (marketing, utility, authentication, service) and destination country
- Nigeria-specific rates vary; must be read from Meta's pricing page at quote time
- Moving to per-message pricing from July 2025

**Assumption:** WhatsApp costs are usage-based and variable; never quoted as "unlimited."

## 5. 7G-Specific Infrastructure (Research Stage — Requires Validation)

| Item | Est. Cost Basis | Status |
|---|---|---|
| Terahertz small cell equipment | Research-stage; no published pricing | ❌ Requires supplier validation |
| Holographic MIMO arrays | Research-stage; no published pricing | ❌ Requires supplier validation |
| Quantum key distribution equipment | Research-stage; no published pricing | ❌ Requires supplier validation |
| Satellite-terrestrial integration gateways | Research-stage; no published pricing | ❌ Requires supplier validation |
| Semantic communication gateways | Research-stage; no published pricing | ❌ Requires supplier validation |

**Assumption:** 7G infrastructure costs are research-stage and not yet commercially available. All 7G infrastructure prices are placeholders requiring validation.

## 6. Other Supplier Costs (to be validated at deployment)

| Item | Provider examples | Status |
|---|---|---|
| Domain registration | .ng, .com.ng, .com registrars | ❌ Not validated |
| SSL certificates | Let's Encrypt (free), paid CAs | ⚠️ Partial (free option known) |
| Object storage | AWS S3, R2, DigitalOcean Spaces | ❌ Not validated |
| Managed databases | AWS RDS, DigitalOcean DB, Supabase | ❌ Not validated |
| Email delivery | SendGrid, Mailgun, Postmark, AWS SES | ❌ Not validated |
| Monitoring | Sentry, Datadog, UptimeRobot, Cloudflare | ❌ Not validated |
| Backups | Automated snapshots, object-storage versioning | ❌ Not validated |
| LMS / course platform | Teachable, Thinkific, custom | ❌ Not validated |
| Community platform | Circle, Discord, custom | ❌ Not validated |

## 7. Infrastructure Pass-Through Policy

- Client-owned infrastructure: client pays suppliers directly; 7G charges setup/management fee only
- Company-managed infrastructure: 7G pays suppliers and recharges at cost + agreed markup (markup configurable)
- All supplier costs shown as estimates with the date checked and source URL recorded

## 8. Validation Required

- Confirm Nigeria-relevant region pricing (AWS London, DigitalOcean nearest region, Hetzner) before publishing managed-infrastructure prices
- Confirm domain/SSL/email/SMS supplier pricing for the Nigerian market
- Confirm GPU instance pricing (Runpod, Hugging Face, cloud GPU) if fine-tuning services are offered
- Confirm LMS and community platform pricing for education/community division
- Confirm 7G-specific hardware pricing when commercially available
