# Client Onboarding Guide — Non-Technical Business Owner

**Document ID:** DOC-OWN-002  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Technical Project Manager / Customer Success

---

## 1. Purpose

This guide walks a non-technical business owner through setting up and owning their digital infrastructure, then safely inviting 7G (or any developer) to work on it. It is written for someone who has never managed a domain, cloud account, or code repository.

## 2. The Golden Rule

**You own everything. We help you build it. You can fire us and take it all with you.**

## 3. Step-by-Step Onboarding

### Step 0: Create Your Business Email

Before anything else, create a dedicated business email address.

- Use your own domain if you have one (e.g., `hello@yourcompany.com`)
- If you don't have a domain yet, buy one first (see Step 1), then create email on it
- Do NOT use a personal Gmail/Yahoo/Hotmail for business infrastructure
- Do NOT let a developer create this email "on your behalf" using their details

**Why:** Every other account (domain, hosting, payments, GitHub, AWS) will be tied to this email. If you lose access to this email, you lose access to everything.

### Step 1: Register Your Domain

1. Go to a domain registrar (examples: Namecheap, GoDaddy, Google Domains, or a Nigerian registrar such as Whogohost or DomainKing).
2. Register the domain **in your name**, using your business email.
3. Pay with your own card/business account.
4. Save the registrar login credentials in your password manager (see Step 4).
5. Enable auto-renewal so the domain doesn't expire accidentally.
6. Enable WHOIS privacy if available.

**What 7G does:** We advise on domain choice and DNS setup. We never register it for you.

### Step 2: Set Up a Password Manager

1. Choose a password manager (examples: 1Password, Bitwarden, Dashlane).
2. Create one strong master password. Write it down on paper and store it somewhere safe (e.g., a locked drawer).
3. Save every account credential here: domain registrar, hosting, GitHub, AWS/Vercel, Paystack/Flutterwave, email.
4. Never share your master password with 7G or anyone.

### Step 3: Choose Your Infrastructure Model

7G supports two common models for non-technical owners:

- **Model A (You own it):** You create the AWS/Vercel/DigitalOcean account. You pay the bills. We configure and deploy. Recommended if you want full control.
- **Model B (We manage it):** 7G operates the environment and recharges you at cost plus a management fee. Recommended if you want us to handle uptime, backups, and security.

Choose before we start. It cannot be changed mid-project without a contract amendment.

### Step 4: Create Hosting / Cloud Account

If Model A:
1. Go to the provider (examples: Vercel, AWS, DigitalOcean, Hetzner).
2. Sign up using your **business email**.
3. Add a payment method (your business card).
4. Enable MFA (multi-factor authentication) using an authenticator app (Google Authenticator, Authy), not SMS if possible.
5. Save login + MFA recovery codes in your password manager.
6. Invite 7G as a developer/collaborator (not as owner/billing admin).

If Model B:
1. 7G creates the account under our management entity.
2. We add you as a billing contact/viewer.
3. We recharge infrastructure costs to you monthly at cost plus markup.
4. You can view invoices but do not have admin access (by design).

### Step 5: Create Source Code Repository

1. Go to GitHub (or GitLab/Bitbucket).
2. Sign up using your **business email**.
3. Create a private repository for your project.
4. Invite 7G as a collaborator with **write** access (not admin/owner).
5. 7G pushes code. You own the repository. If 7G is removed, you still have the code.

### Step 6: Set Up Payment Gateway

If you need to accept payments (Paystack, Flutterwave, Stripe, PayPal):

1. Register the merchant account **in your business name**.
2. Use your business email.
3. Complete KYC/KYB yourself (provide your business registration, ID, address, BVN/CAC documents for Nigeria).
4. Connect your business bank account for settlements.
5. 7G integrates the API keys into your code. 7G never logs into your merchant dashboard unless you ask and only for integration debugging.

**Note:** KYC/KYB requires your personal presence and documents. 7G cannot do this for you.

### Step 7: Set Up Email Services

- **Business email:** For you and your team (Google Workspace, Microsoft 365, Zoho Mail). Use your domain.
- **Transactional email:** For system emails (password resets, invoices, notifications) — use SendGrid, Mailgun, Postmark, or Amazon SES. Create this under your business email/account.
- 7G configures DNS (SPF, DKIM, DMARC) so your emails are not marked as spam.

### Step 8: Invite 7G (or Your Developer)

Send 7G an invitation with the least access needed:

| What 7G Needs | Access Level | How to Grant |
|---|---|---|
| GitHub repository | Collaborator (write) | Repository Settings → Collaborators |
| Hosting (Vercel/AWS/etc.) | Member / Developer | Team settings, not billing |
| Domain/DNS | Viewer or limited editor | Registrar team access |
| Payment gateway | None (API keys shared securely) | 7G requests keys via password manager share |
| Email/DNS records | DNS editor | Registrar or DNS provider |

7G signs an access agreement stating they will not change billing, delete resources, or share credentials.

### Step 9: Recovery Access (Critical)

Before work begins, set up recovery:

1. **Domain registrar:** Add a recovery email (not 7G's). Save recovery codes.
2. **Hosting/cloud:** Add recovery phone/email. Save backup codes.
3. **GitHub:** Add recovery email. Save backup codes.
4. **Password manager:** Export emergency kit (PDF) and store physically.
5. **Business email:** Add recovery phone/email. Save backup codes.

If 7G becomes unavailable, you use these to regain control.

## 4. What Not to Do

| Don't | Why |
|---|---|
| Let 7G register the domain in their name | You lose the domain if the relationship ends |
| Let 7G create hosting under their corporate account (Model A) | You don't own the infrastructure |
| Share your password manager master password | Full compromise of all accounts |
| Use SMS-only MFA | SIM-swap attacks can hijack accounts |
| Let 7G be the only admin on GitHub | You can't remove them or add others |
| Pay for everything through 7G without invoices | No audit trail, no ownership proof |

## 5. Ongoing Hygiene (Quarterly)

- [ ] Review who has access to each account; remove people who no longer need it
- [ ] Verify domain auto-renewal is active and payment card is current
- [ ] Verify backups are running and restorable
- [ ] Rotate any shared API keys or passwords
- [ ] Review invoices for unexpected charges

## 6. Assumptions Requiring Validation

- Client has time and willingness to complete Steps 0–8 before development starts
- Client can complete KYC/KYB for payment providers (may require physical presence)
- Password manager adoption is acceptable to non-technical clients
