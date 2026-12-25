# Provider Management Guide — AWS, Vercel, GitHub, Paystack, Flutterwave

**Document ID:** DOC-OWN-009  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** DevOps & Cloud Infrastructure Engineer

---

## 1. Amazon Web Services (AWS)

| Item | Detail |
|---|---|
| Account owner | Client (creates with business email) |
| Payment | Client's credit card (charged by AWS directly) |
| 7G access | IAM user with limited permissions (not root) |
| What 7G configures | EC2, RDS, S3, CloudFront, IAM roles, Lambda |
| Client must save | Root login, MFA recovery codes, billing alerts |
| Monthly cost | Variable (usage-based); client must monitor |
| Red flag | 7G asking for root login credentials |

**Recommended IAM policy for 7G:** Read-only + deploy permissions for specific services, no billing changes, no user management.

## 2. Vercel

| Item | Detail |
|---|---|
| Account owner | Client |
| Payment | Client (charged by Vercel) |
| 7G access | Team member (developer role) |
| What 7G configures | Project import, build settings, environment variables, domains |
| Client must save | Login, MFA recovery codes, team settings |
| Monthly cost | Free tier available; Pro $20/user/mo |
| Red flag | 7G creating Vercel account under their own company |

## 3. GitHub

| Item | Detail |
|---|---|
| Account owner | Client |
| Payment | Client (if private repos require paid plan) |
| 7G access | Repository collaborator (write), not owner/admin |
| What 7G does | Pushes code, manages branches, pull requests |
| Client must save | Login, MFA recovery codes, repository URL |
| Monthly cost | Free for public repos; paid for private/org features |
| Red flag | 7G being the only admin on the repository |

## 4. Paystack (Nigeria)

| Item | Detail |
|---|---|
| Account owner | Client (business registration required) |
| KYC | CAC, BVN, ID, business bank account |
| Payment | Transaction fees deducted by Paystack |
| 7G access | None to dashboard; API keys shared via password manager |
| What 7G does | Integrates Paystack API (payment initialization, webhook verification) |
| Client must save | Merchant dashboard login, API keys (public/secret), recovery codes |
| Monthly cost | No monthly fee; ~1.5% per transaction (verify current rate) |
| Red flag | 7G asking to receive client's customer payments into 7G account |

## 5. Flutterwave (Nigeria / International)

| Item | Detail |
|---|---|
| Account owner | Client |
| KYC | CAC, BVN, ID, business documents |
| Payment | Transaction fees deducted by Flutterwave |
| 7G access | None to dashboard; API keys shared via password manager |
| What 7G does | Integrates Flutterwave API (payments, transfers, virtual cards) |
| Client must save | Dashboard login, API keys, recovery codes |
| Monthly cost | No monthly fee; transaction-based (verify current rate) |
| Red flag | 7G opening Flutterwave account under 7G business details |

## 6. DigitalOcean / Hetzner (VPS Hosting)

| Item | Detail |
|---|---|
| Account owner | Client (or 7G if Model B) |
| Payment | Client card or 7G recharged |
| 7G access | Team member or API token |
| What 7G configures | Droplets, databases, load balancers, backups, firewalls |
| Client must save | Control panel login, SSH keys, billing email |
| Monthly cost | Fixed per droplet (e.g., $6–$48/mo) |
| Red flag | 7G being sole account holder |

## 7. Cloudflare (DNS, SSL, CDN)

| Item | Detail |
|---|---|
| Account owner | Client |
| Payment | Client (free tier available) |
| 7G access | DNS editor (temporary) |
| What 7G configures | DNS records, SSL/TLS, page rules |
| Client must save | Login, nameserver details (must point domain here) |
| Monthly cost | Free tier sufficient for most small sites |
| Red flag | 7G changing nameservers without client knowledge |

## 8. SendGrid / Mailgun / Postmark (Transactional Email)

| Item | Detail |
|---|---|
| Account owner | Client |
| Payment | Client (free tier available) |
| 7G access | API key only (no dashboard access needed) |
| What 7G does | Configures SMTP/API in application |
| Client must save | API key, sender domain verification |
| Monthly cost | Free tier ~100 emails/day; paid scales up |
| Red flag | 7G sending emails from 7G's own SendGrid account |

## 9. Generic Provider Rules for 7G

1. Client creates account with client's business email.
2. Client pays provider directly (or is recharged at cost under Model B).
3. 7G receives least-privilege access only.
4. 7G never holds the only admin access.
5. Client can remove 7G at any time.
6. 7G documents all provider configurations in the handover package.

## 10. Assumptions Requiring Validation

- Provider pricing may change; client should verify before budgeting
- Some providers have country restrictions (e.g., Stripe not directly available in Nigeria without Stripe Atlas)
- API rate limits and quotas vary by plan
