# Hosting & Infrastructure Pricing — 7G

**Document ID:** DOC-PRC-005  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** DevOps & Cloud Infrastructure Engineer

---

## Delivery Models

| Model | Who pays supplier invoices | Company charge |
|---|---|---|
| A. Client-owned infrastructure | Client | Setup + deployment fee only |
| B. Company-managed infrastructure | Company (recharged to client) | Supplier cost + management fee + markup |
| C. Self-hosted | Client | Deploy + train fee |
| D. Private/hybrid cloud | Per agreement | Per agreement |
| E. Company-operated SaaS | Company | Subscription access fee |

## Hosting Tier Estimates (NGN/month — estimates, NGN/USD configurable)

| Tier | Use case | Est. monthly cost | Includes |
|---|---|---|---|
| Starter | Small business site | ₦25,000 – ₦60,000 | Shared/VPS lite, SSL, weekly backups |
| Professional | Mid corporate site | ₦60,000 – ₦150,000 | VPS, managed DB, daily backups, monitoring |
| Business | Web application | ₦150,000 – ₦400,000 | Cloud VMs, managed DB, CDN, monitoring, security |
| Enterprise | SaaS / high traffic | ₦400,000 – ₦1,500,000+ | Multi-AZ, managed DB, K8s (if justified), APM, DR |

## Managed Infrastructure Fee (if Model B)

- Management fee: 15–25% of supplier cost, or flat monthly fee (configurable)
- Markup on supplier pass-through: 20% (configurable)
- Billed monthly alongside client's supplier invoices (recharged)

## Supplier Cost Benchmarks (researched Dec 2026 — requires live confirmation)

- DigitalOcean Droplets: from ~$4–6/month (basic)
- Vercel: Hobby free; Pro $20/user/month; Enterprise custom
- Cloudflare Workers AI: per-token pricing; free tier 10k neurons/day
- AWS/GCP/Azure: usage-based, region-dependent

## Annual Costs

- Domain renewal: ₦ varies by TLD (to be confirmed with registrar)
- SSL: free (Let's Encrypt) or paid annual
- Software licences: annual where applicable

## Assumptions Requiring Validation

- All hosting cost figures are estimates pending supplier confirmation at deployment
- Nigeria-relevant region pricing (AWS London, nearest DigitalOcean region) not yet confirmed
- Domain .ng/.com.ng pricing not yet confirmed

## Cross-References

- Infrastructure cost benchmark: `/docs/research/infrastructure-cost-benchmark.md`
- Recurring costs: `/docs/pricing/recurring-costs.md`
- Deployment guide: `/docs/technical/deployment-guide.md`
