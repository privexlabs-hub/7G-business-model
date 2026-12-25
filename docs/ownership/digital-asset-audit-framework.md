# Digital Asset Audit Framework — 7G

**Document ID:** DOC-OWN-007  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Technical Project Manager / Cybersecurity Architect

---

## 1. Purpose

A digital asset audit answers: "What do we own, where does it live, who pays for it, who has access, and what happens if our developer disappears?"

This audit should be performed:
- Before signing with a new developer
- Annually (as hygiene)
- After a developer leaves or contract ends
- Before migrating infrastructure
- When the business is being sold or acquired

## 2. Asset Register Template

| Asset | Provider | Account Owner | Email Used | Monthly Cost | Who Pays | Access Level | Recovery Codes Saved? | MFA Enabled? | Renewal Date | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| Domain | Namecheap | Client | hello@biz.com | ₦8,000/yr | Client | Owner | Yes | Yes | 2027-03 | Primary domain |
| Hosting | Vercel | Client | hello@biz.com | $20/mo | Client | Owner + 7G dev | Yes | Yes | Monthly | Production site |
| Repository | GitHub | Client | hello@biz.com | Free | Client | Owner + 7G collab | Yes | Yes | N/A | Private repo |
| Database | Supabase | Client | hello@biz.com | $25/mo | Client | Owner + 7G dev | Yes | Yes | Monthly | Customer data |
| Email | Google Workspace | Client | admin@biz.com | $6/user/mo | Client | Owner | Yes | Yes | Monthly | Business email |
| Transactional | SendGrid | Client | hello@biz.com | Free tier | Client | Owner + 7G editor | Yes | Yes | Monthly | Password resets |
| Payments | Paystack | Client | hello@biz.com | 1.5% per txn | Client | Owner | Yes | Yes | N/A | KYC complete |
| SSL | Let's Encrypt | 7G (setup) | N/A | Free | N/A | 7G editor | N/A | N/A | 90 days | Auto-renew |
| Backups | AWS S3 | 7G (Model B) | 7G account | $5/mo | 7G recharged | 7G admin | N/A | Yes | Monthly | Daily backups |

## 3. Audit Checklist (Yes/No)

### Ownership
- [ ] Domain registered in client's legal name/business name
- [ ] Hosting account created under client's email/account
- [ ] Source code repository owned by client
- [ ] Payment gateway merchant account in client's name
- [ ] Business email owned by client (not developer's email)

### Access Control
- [ ] Developer has least-privilege access only
- [ ] No shared passwords (each person has their own login)
- [ ] MFA enabled on all critical accounts
- [ ] Recovery codes saved and accessible to client
- [ ] Access review done within last 90 days
- [ ] Former employees/contractors removed from all accounts

### Billing
- [ ] All subscriptions have valid payment method on file
- [ ] Auto-renewal enabled for domain and critical services
- [ ] Client receives invoices directly (not forwarded by developer)
- [ ] No surprise charges in last 3 months
- [ ] Client knows total monthly infrastructure cost

### Recovery
- [ ] Client can log into domain registrar without developer
- [ ] Client can log into hosting without developer
- [ ] Client can log into GitHub without developer
- [ ] Client can restore from backup without developer
- [ ] Client has contact info for each provider's support

### Security
- [ ] No plaintext credentials in email, chat, or documents
- [ ] Password manager used for all credentials
- [ ] Database backups are encrypted
- [ ] Backups tested within last 90 days
- [ ] SSL certificates valid and auto-renewing

## 4. Audit Frequency & Owner

| Audit Type | Frequency | Owner | Output |
|---|---|---|---|
| Access review | Quarterly | Client + 7G | Access removed for leavers |
| Full asset audit | Annually | Client | Updated asset register |
| Security review | Annually | 7G or third party | Findings & remediation |
| Backup restore test | Quarterly | 7G | Restore success/failure log |
| Domain expiry check | Monthly | Client | Renewal confirmation |

## 5. Red Flags (Stop and Investigate)

- Developer registered the domain in their name
- Developer created hosting under their company account
- Developer holds the only admin access to GitHub
- Client doesn't know their monthly hosting cost
- Developer says "just give me your password"
- No backups, or backups tested never
- Developer uses their personal email for client accounts

## 6. Assumptions Requiring Validation

- Client has time to perform quarterly access reviews
- Client uses a password manager consistently
- Client keeps recovery codes accessible but secure
