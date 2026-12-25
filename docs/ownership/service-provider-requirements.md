# Service Provider Requirements — 7G

**Document ID:** DOC-OWN-008  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Technical Project Manager

---

## 1. The Email Chain

Everything starts with email. A non-technical business owner must establish this chain in order:

1. **Register domain** (e.g., `yourcompany.com`)
2. **Create business email** on that domain (e.g., `hello@yourcompany.com`) — Google Workspace, Microsoft 365, or Zoho Mail
3. **Use that email to open** all infrastructure accounts:
   - Domain registrar
   - Hosting/cloud provider
   - GitHub / code repository
   - Payment gateway (Paystack, Flutterwave, Stripe)
   - Email sending service (transactional email)
   - Cloud storage / backups

**Why:** If you lose this email, you lose password resets for every other account. Secure it with MFA and recovery codes.

## 2. Business Email vs. Transactional Email

| Purpose | Provider Examples | Who Owns | Notes |
|---|---|---|---|
| Business email (you, team, customers) | Google Workspace, Microsoft 365, Zoho | Client | Use for login, password resets, invoices |
| Transactional email (system notifications) | SendGrid, Mailgun, Postmark, Amazon SES | Client | For password resets, order confirmations, newsletters |
| Marketing email (newsletters) | Mailchimp, ConvertKit, Brevo | Client | Separate from transactional to protect deliverability |

7G configures DNS (SPF, DKIM, DMARC) so emails are not marked as spam. 7G does not own these accounts.

## 3. KYC/KYB Requirements (Nigeria & International)

Before opening payment or foreign-account providers, the business must have:

- Business registration (CAC in Nigeria, or equivalent)
- Tax ID (TIN/VAT)
- Valid ID of directors/owners (NIN, international passport, driver's licence)
- Proof of address (utility bill, bank statement)
- BVN (Nigeria) or equivalent
- Business bank account

## 4. Payment Gateway & Foreign Accounts

### For Nigerian Businesses

| Provider | Use Case | KYC Required | Settlement Currency |
|---|---|---|---|
| Paystack | Online payments (cards, bank transfer, USSD) | Yes (CAC, BVN, ID) | NGN |
| Flutterwave | Online payments + international cards | Yes (CAC, BVN, ID) | NGN, USD |
| Moniepoint | Business account + payments | Yes | NGN |
| Opay | Business wallet + payments | Yes | NGN |

### For International / Foreign Currency

| Provider | Use Case | KYC Required | Notes |
|---|---|---|---|
| Payoneer | Receive USD/EUR/GBP | Yes | Virtual foreign account |
| Wise | Multi-currency account | Yes | Virtual foreign account |
| Stripe Atlas | US company + Stripe | Yes | For non-US founders |

**7G role:** We integrate the payment API into your software. We do not open merchant accounts for you. We do not handle your KYC documents.

## 5. Provider Account Setup Checklist

For each provider, the client must:

1. Create account using **business email**
2. Verify identity (KYC/KYB)
3. Add payment method (business card/bank)
4. Enable MFA
5. Save recovery codes
6. Invite 7G with limited access (if integration needed)
7. Save invoices/receipts for tax purposes

## 6. Assumptions Requiring Validation

- KYC/KYB document requirements vary by provider and change over time
- Foreign account providers may have country restrictions (some don't accept Nigerian entities)
- Transaction fees vary by provider and volume; client must verify current rates
