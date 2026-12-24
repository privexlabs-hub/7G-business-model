# Deployment Guide — 7G

**Document ID:** DOC-TECH-004  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** DevOps & Cloud Infrastructure Engineer

---

## 1. Build Commands

- `npm install` — install dependencies
- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — production server
- `npx prisma migrate deploy` — run database migrations
- `npx prisma generate` — generate Prisma client

## 2. Environment Variables (.env.example)

```
DATABASE_URL="postgresql://user:pass@localhost:5432/7g"
NEXTAUTH_SECRET="generate-a-secret"
NEXTAUTH_URL="http://localhost:3000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
CLOUDFLARE_API_TOKEN="your-token"  # for AI inference
CLOUDFLARE_ACCOUNT_ID="your-account-id"
SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS
STRIPE_SECRET_KEY / PAYSTACK_SECRET_KEY / FLUTTERWAVE_SECRET_KEY
```

Never commit real API keys or production secrets.

## 3. Deployment Steps

1. Provision infrastructure (VPS/cloud per delivery model)
2. Set environment variables
3. Run `npm run build`
4. Run `npx prisma migrate deploy`
5. Start application (`npm run start` or process manager)
6. Configure domain, DNS, SSL
7. Set up backups and monitoring
8. Configure CI/CD (GitHub Actions)

## 4. Delivery Models & Deployment

- Model A (client-owned): deploy to client's cloud account; client owns credentials
- Model B (company-managed): deploy to company-managed account; company operates
- Model C (self-hosted): client deploys with 7G guidance
- Model D (private/hybrid): per agreement
- Model E (SaaS): company operates multi-tenant platform

## 5. Backup & Monitoring Setup

- Automated database backups (schedule per package)
- Object storage for backups
- Uptime and error monitoring with alerts
- Log aggregation

## 6. Assumptions Requiring Validation

- Hosting provider (Vercel/DigitalOcean/Hetzner/AWS) pending client/infrastructure decision
- CI/CD provider (GitHub Actions assumed) pending confirmation
