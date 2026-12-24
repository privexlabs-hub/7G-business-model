/**
 * Service catalogue data — 7G
 *
 * Every attribute mirrors the master service catalogue specification
 * (/docs/catalogue/master-service-catalogue.md). Prices are STARTING PRICES /
 * ESTIMATES in NGN (configurable), not guaranteed quotations. All values are
 * editable via the admin panel; this file is the development seed.
 */

export type ServiceCategory =
  | "website"
  | "software"
  | "ai"
  | "automation"
  | "infrastructure"
  | "education"
  | "community"
  | "audit";

export interface ServiceAttribute {
  key: string;
  label: string;
  value: string | number;
}

export interface ServiceOption {
  id: string;
  name: string;
  priceImpact: number; // NGN one-time
  recurringImpact: number; // NGN/month
}

export interface Service {
  id: string;
  category: ServiceCategory;
  name: string;
  tagline: string;
  description: string;
  problemsSolved: string[];
  idealCustomer: string;
  implementationMethods: string[];
  technologyOptions: string[];
  startingPriceNGN: number;
  startingPriceUSD: number;
  pricingMethodology: string[];
  optionalFeatures: ServiceOption[];
  deliverables: string[];
  exclusions: string[];
  estimatedTimeline: string;
  clientResponsibilities: string[];
  requiredClientInformation: string[];
  thirdPartyDependencies: string[];
  infrastructureRequirements: string[];
  risks: string[];
  securityConsiderations: string[];
  maintenanceRequirements: string[];
  recurringCostsNGN: number; // /month estimate
  recurringCostsUSD: number; // /month estimate
  upgradeOptions: string[];
  ownershipOptions: string[];
  supportPlans: string[];
  faqs: { q: string; a: string }[];
}

// Helper: NGN -> USD at placeholder rate (see pricing-assumptions.md; requires validation)
export const NGN_PER_USD = 1500;
export function ngnToUsd(ngn: number) {
  return Math.round((ngn / NGN_PER_USD) * 100) / 100;
}

export const SERVICES: Service[] = [
  // ============ CATEGORY A: WEBSITE ============
  {
    id: "svc-web-004",
    category: "website",
    name: "Business Website",
    tagline: "Professional 5–15 page site for SMEs",
    description:
      "An informational business website (home, about, services, contact, blog) built on WordPress for cost-effectiveness or Next.js for performance. Includes mobile responsiveness, contact form, basic SEO and SSL.",
    problemsSolved: [
      "No online presence",
      "Hard to find in search",
      "No professional contact channel",
    ],
    idealCustomer:
      "Small businesses, sole traders, service providers needing a professional online presence.",
    implementationMethods: ["WordPress", "Next.js", "Low-code (Webflow/Framer)"],
    technologyOptions: ["WordPress", "Next.js", "Tailwind CSS", "Headless CMS"],
    startingPriceNGN: 300000,
    startingPriceUSD: ngnToUsd(300000),
    pricingMethodology: ["Fixed-price packages", "Starting prices"],
    optionalFeatures: [
      { id: "custom-theme", name: "Custom theme design", priceImpact: 500000, recurringImpact: 0 },
      { id: "blog", name: "Blog section", priceImpact: 100000, recurringImpact: 0 },
      { id: "booking", name: "Booking system", priceImpact: 200000, recurringImpact: 15000 },
      { id: "multilingual", name: "Multilingual (2 languages)", priceImpact: 200000, recurringImpact: 0 },
    ],
    deliverables: [
      "Responsive website (5–15 pages)",
      "Contact form + WhatsApp integration",
      "Basic on-page SEO setup",
      "SSL certificate & domain setup",
      "CMS training for content updates",
    ],
    exclusions: [
      "Copywriting and photography",
      "Ongoing content creation",
      "Third-party subscription fees",
    ],
    estimatedTimeline: "2–6 weeks",
    clientResponsibilities: [
      "Provide brand assets (logo, colors)",
      "Provide page content and images",
      "Timely feedback on design",
    ],
    requiredClientInformation: [
      "Business name & description",
      "Target audience",
      "Preferred domain name",
    ],
    thirdPartyDependencies: ["Domain registrar", "Hosting provider", "Email provider"],
    infrastructureRequirements: ["Hosting", "SSL", "Domain", "CDN (optional)"],
    risks: [
      "WordPress plugin conflicts without maintenance",
      "Template limits on deep customization",
    ],
    securityConsiderations: ["Regular plugin/core updates", "Strong admin auth", "WAF option"],
    maintenanceRequirements: ["Monthly core/plugin updates", "Weekly backups", "Security scanning"],
    recurringCostsNGN: 75000,
    recurringCostsUSD: ngnToUsd(75000),
    upgradeOptions: ["Corporate website", "E-commerce add-on", "Maintenance Standard"],
    ownershipOptions: ["Full IP transfer", "Perpetual licence", "Managed access"],
    supportPlans: ["Basic", "Standard", "Advanced"],
    faqs: [
      { q: "Do I own the code?", a: "Yes — with Full IP Transfer you own the code and can host anywhere." },
      { q: "What are recurring costs?", a: "Hosting, domain renewal, maintenance and optional premium plugins." },
    ],
  },
  {
    id: "svc-web-005",
    category: "website",
    name: "Corporate Website",
    tagline: "Multi-section corporate site with CMS",
    description:
      "Multi-section corporate website with CMS, team pages, case studies, integrations and advanced SEO. Built on WordPress custom theme, headless WordPress + Next.js, or custom Next.js.",
    problemsSolved: [
      "Enterprise-grade online presence",
      "Content publishing at scale",
      "Multi-service navigation",
    ],
    idealCustomer: "Established SMEs, B2B firms, multi-service companies.",
    implementationMethods: ["WordPress custom theme", "Headless WordPress + Next.js", "Custom Next.js"],
    technologyOptions: ["WordPress", "Next.js", "Headless CMS", "React"],
    startingPriceNGN: 800000,
    startingPriceUSD: ngnToUsd(800000),
    pricingMethodology: ["Starting prices", "Custom quotations"],
    optionalFeatures: [
      { id: "case-studies", name: "Case studies CMS", priceImpact: 300000, recurringImpact: 0 },
      { id: "team", name: "Team directory", priceImpact: 150000, recurringImpact: 0 },
      { id: "integrations", name: "CRM integration", priceImpact: 400000, recurringImpact: 25000 },
      { id: "seo-advanced", name: "Advanced SEO", priceImpact: 250000, recurringImpact: 50000 },
    ],
    deliverables: [
      "Custom corporate website (10–30 pages)",
      "CMS for content team",
      "Case studies & team sections",
      "Google Analytics setup",
      "Content team training",
    ],
    exclusions: ["Custom application logic", "E-commerce transactions", "Mobile apps"],
    estimatedTimeline: "4–10 weeks",
    clientResponsibilities: [
      "Provide brand guidelines",
      "Assign content approver",
      "Provide case study content",
    ],
    requiredClientInformation: ["Company profile", "Service list", "Brand assets"],
    thirdPartyDependencies: ["CRM", "Analytics", "Email marketing"],
    infrastructureRequirements: ["Cloud hosting or managed WP", "SSL", "CDN", "Backups"],
    risks: ["Higher maintenance than template sites", "Plugin/theme compatibility"],
    securityConsiderations: ["RBAC for content team", "WAF", "Regular security audits"],
    maintenanceRequirements: ["Fortnightly updates", "Daily backups", "Monthly security scan"],
    recurringCostsNGN: 150000,
    recurringCostsUSD: ngnToUsd(150000),
    upgradeOptions: ["Web portal", "Custom software integration", "Managed infrastructure"],
    ownershipOptions: ["Full IP transfer", "Perpetual licence"],
    supportPlans: ["Standard", "Advanced"],
    faqs: [
      { q: "WordPress or custom?", a: "WordPress custom theme is cost-effective; custom Next.js is best for performance and unique needs." },
      { q: "Can our team edit content?", a: "Yes — CMS training is included." },
    ],
  },
  {
    id: "svc-web-016",
    category: "website",
    name: "E-commerce Website",
    tagline: "Online store with payments & inventory",
    description:
      "Online store with product catalog, cart, checkout (Paystack/Flutterwave), orders and inventory. WooCommerce recommended under 500 products; custom Next.js + backend for larger catalogues.",
    problemsSolved: [
      "No online sales channel",
      "Manual order handling",
      "No inventory visibility",
    ],
    idealCustomer: "Retailers, fashion brands, food and grocery businesses.",
    implementationMethods: ["WooCommerce", "Shopify", "Custom Next.js + backend"],
    technologyOptions: ["WordPress + WooCommerce", "Next.js", "Node.js", "PostgreSQL"],
    startingPriceNGN: 600000,
    startingPriceUSD: ngnToUsd(600000),
    pricingMethodology: ["Starting prices", "Custom quotations"],
    optionalFeatures: [
      { id: "paystack", name: "Paystack checkout", priceImpact: 150000, recurringImpact: 0 },
      { id: "flutterwave", name: "Flutterwave checkout", priceImpact: 150000, recurringImpact: 0 },
      { id: "inventory", name: "Inventory management", priceImpact: 250000, recurringImpact: 0 },
      { id: "delivery", name: "Delivery integration", priceImpact: 200000, recurringImpact: 10000 },
    ],
    deliverables: [
      "Product catalog & categories",
      "Cart & checkout with payment gateway",
      "Order management dashboard",
      "Inventory tracking",
      "Customer accounts",
    ],
    exclusions: ["Product photography", "Payment gateway transaction fees", "Physical logistics"],
    estimatedTimeline: "4–8 weeks (WooCommerce); 12–24 weeks (custom)",
    clientResponsibilities: [
      "Product data and images",
      "Payment gateway business verification",
      "Shipping/delivery terms",
    ],
    requiredClientInformation: ["Product catalog", "Pricing", "Return policy"],
    thirdPartyDependencies: ["Payment gateway", "SSL", "Email notifications"],
    infrastructureRequirements: ["Secure hosting", "SSL", "PCI-aware handling", "Backups"],
    risks: ["Payment gateway downtime", "Plugin conflicts at scale"],
    securityConsiderations: ["Secure checkout", "Data encryption", "Fraud screening"],
    maintenanceRequirements: ["Weekly backups", "Security scanning", "Plugin updates"],
    recurringCostsNGN: 100000,
    recurringCostsUSD: ngnToUsd(100000),
    upgradeOptions: ["Multi-vendor marketplace", "Custom e-commerce platform", "PWA"],
    ownershipOptions: ["Full IP transfer", "Managed access"],
    supportPlans: ["Standard", "Advanced"],
    faqs: [
      { q: "Who handles payments?", a: "You integrate Paystack/Flutterwave under your own merchant account; we configure the checkout." },
      { q: "Are transaction fees included?", a: "No — payment processor fees are charged by the gateway directly." },
    ],
  },
  // ============ CATEGORY B: SOFTWARE ============
  {
    id: "svc-sft-001",
    category: "software",
    name: "CRM System",
    tagline: "Customer relationship management",
    description:
      "Custom CRM: contacts, companies, deals, pipeline, tasks, activities and reporting. Integrates with email, WhatsApp and calendar.",
    problemsSolved: [
      "Scattered customer data",
      "Lost follow-ups",
      "No sales visibility",
    ],
    idealCustomer: "Growing businesses with sales and customer-facing teams.",
    implementationMethods: ["Custom Next.js + Node.js", "Low-code CRM platform"],
    technologyOptions: ["Next.js", "Node.js", "PostgreSQL", "Tailwind CSS"],
    startingPriceNGN: 2500000,
    startingPriceUSD: ngnToUsd(2500000),
    pricingMethodology: ["Starting prices", "Custom quotations", "Milestone-based"],
    optionalFeatures: [
      { id: "email", name: "Email integration", priceImpact: 300000, recurringImpact: 15000 },
      { id: "whatsapp", name: "WhatsApp integration", priceImpact: 400000, recurringImpact: 20000 },
      { id: "dashboards", name: "Custom dashboards", priceImpact: 500000, recurringImpact: 0 },
      { id: "mobile", name: "Mobile-connected web app", priceImpact: 800000, recurringImpact: 25000 },
    ],
    deliverables: [
      "Contacts & companies module",
      "Deals & pipeline",
      "Tasks & activities",
      "Reporting & export",
      "User roles & permissions",
    ],
    exclusions: ["Telephony hardware", "Third-party CRM subscription fees", "Data migration from legacy (quoted separately)"],
    estimatedTimeline: "MVP 4–8 weeks; Standard 8–16 weeks",
    clientResponsibilities: ["Define sales process", "Provide user list", "Acceptance testing"],
    requiredClientInformation: ["Sales stages", "User roles", "Data fields"],
    thirdPartyDependencies: ["Email provider", "WhatsApp Business Platform", "Calendar"],
    infrastructureRequirements: ["Cloud hosting", "Managed database", "SSL", "Backups"],
    risks: ["Scope creep without change control", "User adoption"],
    securityConsiderations: ["RBAC", "MFA option", "Audit logging"],
    maintenanceRequirements: ["Monthly updates", "Dependency review", "Security patching"],
    recurringCostsNGN: 150000,
    recurringCostsUSD: ngnToUsd(150000),
    upgradeOptions: ["Advanced reporting", "ERP integration", "Enterprise support"],
    ownershipOptions: ["Full IP transfer", "Perpetual licence", "Managed access"],
    supportPlans: ["Standard", "Advanced", "Enterprise"],
    faqs: [
      { q: "MVP vs Standard?", a: "MVP covers core contact/deal management; Standard adds reporting, integrations and multiple user roles." },
      { q: "Do we own the code?", a: "Yes with Full IP Transfer; other ownership models available." },
    ],
  },
  {
    id: "svc-sft-003",
    category: "software",
    name: "SaaS Platform",
    tagline: "Multi-tenant subscription software",
    description:
      "Multi-tenant SaaS platform with tenant isolation, subscription management, usage quotas, plan limits, feature entitlements and billing.",
    problemsSolved: [
      "Need to sell software by subscription",
      "Multi-customer data isolation",
      "Recurring billing",
    ],
    idealCustomer: "Startups and technology companies building a product.",
    implementationMethods: ["Custom Next.js + Node.js", "Custom full-stack"],
    technologyOptions: ["Next.js", "Node.js", "PostgreSQL", "Stripe/Paystack"],
    startingPriceNGN: 15000000,
    startingPriceUSD: ngnToUsd(15000000),
    pricingMethodology: ["Custom quotations", "Milestone-based"],
    optionalFeatures: [
      { id: "multitenancy", name: "Multi-tenancy", priceImpact: 3000000, recurringImpact: 50000 },
      { id: "billing", name: "Subscription billing", priceImpact: 1000000, recurringImpact: 25000 },
      { id: "quotas", name: "Usage quotas & entitlements", priceImpact: 1500000, recurringImpact: 0 },
      { id: "api", name: "Public API product", priceImpact: 2000000, recurringImpact: 30000 },
    ],
    deliverables: [
      "Tenant isolation architecture",
      "Subscription & billing",
      "Usage quotas & entitlements",
      "Admin & tenant dashboards",
      "API documentation",
    ],
    exclusions: ["Payment processor transaction fees", "SaaS marketing", "Compliance certification (e.g., PCI-DSS)"],
    estimatedTimeline: "MVP 12–20 weeks; Standard 20–40 weeks",
    clientResponsibilities: ["Define pricing plans", "Provide payment merchant account", "UAT"],
    requiredClientInformation: ["Target users", "Pricing tiers", "Core features"],
    thirdPartyDependencies: ["Payment gateway", "Email delivery", "Auth provider"],
    infrastructureRequirements: ["Multi-tenant cloud hosting", "Managed database", "Object storage", "Monitoring"],
    risks: ["Tenant isolation bugs", "Billing edge cases"],
    securityConsiderations: ["Tenant data isolation", "RBAC", "Encryption at rest"],
    maintenanceRequirements: ["Weekly dependency review", "Monitoring", "Security scans"],
    recurringCostsNGN: 300000,
    recurringCostsUSD: ngnToUsd(300000),
    upgradeOptions: ["Enterprise support", "Advanced analytics", "White-label"],
    ownershipOptions: ["Full IP transfer", "SaaS access (company-operated)"],
    supportPlans: ["Advanced", "Enterprise"],
    faqs: [
      { q: "Is tenant data isolated?", a: "Yes — multi-tenancy is designed with proper tenant isolation and authorization, not shared customer data." },
      { q: "Can we change plans later?", a: "Yes — upgrade/downgrade supported with entitlement recalculation." },
    ],
  },
  // ============ CATEGORY C: AI ============
  {
    id: "svc-ai-001",
    category: "ai",
    name: "AI Brand Voice Engine",
    tagline: "On-brand AI content assistant",
    description:
      "Reusable AI assistant that learns a business's brand identity, voice, tone and guidelines, then generates consistent marketing and customer communication content.",
    problemsSolved: [
      "Generic AI-sounding content",
      "Inconsistent brand tone",
      "Unapproved claims in output",
    ],
    idealCustomer: "Marketing agencies, e-commerce, personal brands, restaurants, professional services.",
    implementationMethods: ["Existing model API integration", "Custom RAG", "Fine-tuned model (optional)"],
    technologyOptions: ["Cloudflare Workers AI (Llama)", "OpenAI API", "RAG vector store"],
    startingPriceNGN: 800000,
    startingPriceUSD: ngnToUsd(800000),
    pricingMethodology: ["Starting prices", "Usage-based", "Monthly subscription"],
    optionalFeatures: [
      { id: "rag", name: "RAG knowledge base", priceImpact: 500000, recurringImpact: 30000 },
      { id: "channels", name: "Extra channels (WhatsApp, email)", priceImpact: 400000, recurringImpact: 25000 },
      { id: "fine-tune", name: "Fine-tuned style model", priceImpact: 2000000, recurringImpact: 50000 },
      { id: "usage", name: "Higher usage allowance", priceImpact: 0, recurringImpact: 100000 },
    ],
    deliverables: [
      "Brand voice document",
      "Knowledge-base setup",
      "Content generation interface (create/rewrite/brainstorm)",
      "Usage tracking dashboard",
      "Deployment & training",
    ],
    exclusions: ["Model API usage beyond allowance", "Content strategy consultancy", "Guaranteed engagement results"],
    estimatedTimeline: "3–6 weeks",
    clientResponsibilities: ["Brand guidelines & writing samples", "Content approver", "Usage budget"],
    requiredClientInformation: ["Brand values, voice, tone", "Banned words", "Example posts"],
    thirdPartyDependencies: ["Model provider (Cloudflare/OpenAI)", "Vector database"],
    infrastructureRequirements: ["AI inference hosting", "Object storage for knowledge base"],
    risks: ["Hallucination", "Prompt injection", "Token cost overruns"],
    securityConsiderations: ["Prompt injection defense", "Output validation", "Tenant isolation"],
    maintenanceRequirements: ["Knowledge-base updates", "Prompt versioning", "Usage monitoring"],
    recurringCostsNGN: 75000,
    recurringCostsUSD: ngnToUsd(75000),
    upgradeOptions: ["AI Customer Support Platform", "Multi-agent system", "AI SaaS commercialization"],
    ownershipOptions: ["Managed software access", "Subscription SaaS access"],
    supportPlans: ["Standard", "Advanced"],
    faqs: [
      { q: "Is AI usage unlimited?", a: "No — every plan has defined token/request limits with published overage rates." },
      { q: "Which model do you use?", a: "We recommend the least expensive reliable model (e.g., Cloudflare Llama); exact choice confirmed during discovery." },
    ],
  },
  {
    id: "svc-ai-003",
    category: "ai",
    name: "AI Customer Support Chatbot",
    tagline: "24/7 support from your knowledge base",
    description:
      "AI chatbot that answers customer questions from your knowledge base, deflects repetitive tickets and escalates to humans when needed.",
    problemsSolved: [
      "High support ticket volume",
      "Slow response times",
      "Repeated questions",
    ],
    idealCustomer: "E-commerce, SaaS, service businesses with support teams.",
    implementationMethods: ["Existing model API integration", "Custom RAG"],
    technologyOptions: ["Cloudflare Workers AI", "RAG", "Website widget / WhatsApp"],
    startingPriceNGN: 800000,
    startingPriceUSD: ngnToUsd(800000),
    pricingMethodology: ["Starting prices", "Usage-based", "Per-conversation"],
    optionalFeatures: [
      { id: "whatsapp", name: "WhatsApp channel", priceImpact: 500000, recurringImpact: 30000 },
      { id: "telegram", name: "Telegram channel", priceImpact: 300000, recurringImpact: 20000 },
      { id: "human-handoff", name: "Human escalation", priceImpact: 200000, recurringImpact: 15000 },
      { id: "analytics", name: "Support analytics", priceImpact: 300000, recurringImpact: 0 },
    ],
    deliverables: [
      "Knowledge-base ingestion",
      "Chat widget",
      "Human escalation workflow",
      "Usage & deflection reporting",
      "Deployment & training",
    ],
    exclusions: ["Message fees (pass-through)", "24/7 staffed coverage", "Guaranteed resolution rate"],
    estimatedTimeline: "4–8 weeks",
    clientResponsibilities: ["Knowledge-base content", "Escalation contacts", "Tone approval"],
    requiredClientInformation: ["FAQs, docs, policies", "Support hours", "Escalation matrix"],
    thirdPartyDependencies: ["Model provider", "WhatsApp Business Platform (optional)"],
    infrastructureRequirements: ["AI inference hosting", "Object storage for knowledge base"],
    risks: ["Hallucinated answers", "Data leakage", "Channel outages"],
    securityConsiderations: ["Data leakage prevention", "Output validation", "Human approval for actions"],
    maintenanceRequirements: ["Knowledge updates", "Model evaluation", "Usage monitoring"],
    recurringCostsNGN: 100000,
    recurringCostsUSD: ngnToUsd(100000),
    upgradeOptions: ["AI Support Agent (tool-using)", "Multi-channel", "Enterprise support"],
    ownershipOptions: ["Managed software access", "Subscription SaaS access"],
    supportPlans: ["Standard", "Advanced"],
    faqs: [
      { q: "Can it take actions (e.g., refund)?", a: "Only with human approval — agents never execute unrestricted administrative actions." },
      { q: "Are WhatsApp fees included?", a: "No — WhatsApp conversation/message fees are pass-through, billed at cost + markup." },
    ],
  },
  // ============ CATEGORY E: AUTOMATION ============
  {
    id: "svc-atm-001",
    category: "automation",
    name: "Workflow Automation",
    tagline: "Connect your apps and eliminate manual work",
    description:
      "Multi-step automated processes across your apps (form → CRM → email → Slack). Built on n8n, Make, Zapier or custom code depending on volume and control needs.",
    problemsSolved: [
      "Manual data entry",
      "Disconnected tools",
      "Repetitive internal processes",
    ],
    idealCustomer: "SMEs using multiple SaaS tools who want to save time.",
    implementationMethods: ["n8n (self-hosted or cloud)", "Make", "Zapier", "Custom-coded"],
    technologyOptions: ["n8n", "Make", "Zapier", "Node.js"],
    startingPriceNGN: 300000,
    startingPriceUSD: ngnToUsd(300000),
    pricingMethodology: ["Per-workflow", "Monthly subscription", "Custom quotations"],
    optionalFeatures: [
      { id: "ai-steps", name: "AI-powered steps", priceImpact: 400000, recurringImpact: 50000 },
      { id: "error-handling", name: "Advanced error handling", priceImpact: 200000, recurringImpact: 0 },
      { id: "monitoring", name: "Execution monitoring", priceImpact: 150000, recurringImpact: 10000 },
      { id: "self-hosted", name: "Self-hosted n8n setup", priceImpact: 300000, recurringImpact: 25000 },
    ],
    deliverables: [
      "Workflow design & build",
      "App connections & authentication",
      "Error handling & retries",
      "Execution logs",
      "Handover documentation",
    ],
    exclusions: ["Platform subscription fees", "Third-party API changes", "Unlimited execution runs"],
    estimatedTimeline: "1–3 weeks (simple); 3–6 weeks (multi-system)",
    clientResponsibilities: ["App credentials", "Process definition", "UAT"],
    requiredClientInformation: ["Systems to connect", "Trigger events", "Desired outcomes"],
    thirdPartyDependencies: ["n8n/Make/Zapier", "Connected SaaS APIs"],
    infrastructureRequirements: ["Self-hosted server or cloud platform"],
    risks: ["Platform execution limits", "Credential exposure", "API breaking changes"],
    securityConsiderations: ["Secrets management", "Least-privilege app tokens", "Audit logs"],
    maintenanceRequirements: ["Dependency updates", "Credential rotation", "Execution monitoring"],
    recurringCostsNGN: 50000,
    recurringCostsUSD: ngnToUsd(50000),
    upgradeOptions: ["Business process automation", "Enterprise automation", "AI-powered workflows"],
    ownershipOptions: ["Full IP transfer (custom)", "Managed access (platform)"],
    supportPlans: ["Basic", "Standard"],
    faqs: [
      { q: "Self-hosted or SaaS platform?", a: "n8n self-hosted gives control; Make/Zapier are faster for non-technical teams. We recommend based on your volume and skills." },
      { q: "Are platform fees included?", a: "No — Make/Zapier/n8n cloud subscriptions are payable by you or recharged at cost + markup." },
    ],
  },
  // ============ CATEGORY F: INFRASTRUCTURE ============
  {
    id: "svc-inf-007",
    category: "infrastructure",
    name: "Cloud Hosting & Managed Infrastructure",
    tagline: "Hosting, monitoring and security maintained",
    description:
      "Cloud hosting, managed databases, object storage, CDN, backups, monitoring and security maintenance. Client-owned infrastructure (we configure/deploy) or company-managed (we operate, recharged at cost + markup).",
    problemsSolved: [
      "Server management burden",
      "Security patching",
      "Downtime risk",
    ],
    idealCustomer: "Businesses that want their infrastructure professionally run.",
    implementationMethods: ["Client-owned (Model A)", "Company-managed (Model B)", "Self-hosted (Model C)"],
    technologyOptions: ["AWS", "DigitalOcean", "Hetzner", "Vercel", "Cloudflare"],
    startingPriceNGN: 75000,
    startingPriceUSD: ngnToUsd(75000),
    pricingMethodology: ["Monthly subscription", "Infrastructure pass-through", "Hybrid"],
    optionalFeatures: [
      { id: "managed-db", name: "Managed database", priceImpact: 50000, recurringImpact: 0 },
      { id: "backups", name: "Daily backups + 30-day retention", priceImpact: 25000, recurringImpact: 0 },
      { id: "monitoring", name: "24/7 monitoring & alerts", priceImpact: 40000, recurringImpact: 0 },
      { id: "security", name: "Security maintenance & WAF", priceImpact: 60000, recurringImpact: 0 },
    ],
    deliverables: [
      "Infrastructure setup",
      "CI/CD pipeline",
      "Monitoring & alerting",
      "Backup & restore procedures",
      "Documentation",
    ],
    exclusions: ["Supplier cloud invoices (pass-through)", "Application code changes", "Force majeure outages"],
    estimatedTimeline: "1–2 weeks",
    clientResponsibilities: ["Cloud account access (if client-owned)", "DNS changes", "Budget approval"],
    requiredClientInformation: ["Preferred provider", "Traffic expectations", "Data residency needs"],
    thirdPartyDependencies: ["Cloud provider", "Domain registrar", "SSL provider"],
    infrastructureRequirements: ["Servers", "Database", "Storage", "CDN", "Monitoring"],
    risks: ["Cloud cost overruns", "Misconfiguration", "Vendor lock-in"],
    securityConsiderations: ["IAM least privilege", "Firewall", "TLS", "Backup isolation"],
    maintenanceRequirements: ["OS patching", "Dependency review", "Security scanning"],
    recurringCostsNGN: 100000,
    recurringCostsUSD: ngnToUsd(100000),
    upgradeOptions: ["Managed infrastructure", "Disaster recovery", "Enterprise support"],
    ownershipOptions: ["Client-owned", "Company-managed", "Self-hosted"],
    supportPlans: ["Basic", "Standard", "Advanced", "Enterprise"],
    faqs: [
      { q: "Who pays the cloud bill?", a: "Client-owned: you pay the provider directly. Company-managed: we pay and recharge at cost + markup." },
      { q: "Is there a lock-in?", a: "No — you own your infrastructure and can take it with documented exit procedures." },
    ],
  },
  // ============ CATEGORY G: EDUCATION ============
  {
    id: "svc-edu-002",
    category: "education",
    name: "Short Course (4 Weeks)",
    tagline: "Focused skill acquisition",
    description:
      "Focused skill acquisition in web development, AI engineering, automation, or product design. Live sessions + recorded content + assignments.",
    problemsSolved: [
      "No structured learning path",
      "No hands-on practice",
      "No certificate of completion",
    ],
    idealCustomer: "Learners wanting a specific skill without full bootcamp commitment.",
    implementationMethods: ["Live online", "Recorded content", "Hybrid"],
    technologyOptions: ["LMS platform", "Video conferencing", "Code repository"],
    startingPriceNGN: 150000,
    startingPriceUSD: ngnToUsd(150000),
    pricingMethodology: ["Fixed-price packages", "Installment pricing"],
    optionalFeatures: [
      { id: "mentorship", name: "Mentorship add-on", priceImpact: 50000, recurringImpact: 0 },
      { id: "certificate", name: "Verified certificate", priceImpact: 0, recurringImpact: 0 },
      { id: "community", name: "30-day community access", priceImpact: 0, recurringImpact: 0 },
    ],
    deliverables: [
      "4 weeks of live instruction",
      "Recorded session library",
      "Practical assignments",
      "Certificate of completion",
      "30-day community access",
    ],
    exclusions: ["Job placement guarantee", "One-on-one tutoring (unless mentorship add-on)", "Hardware/equipment"],
    estimatedTimeline: "4 weeks",
    clientResponsibilities: ["Attend live sessions", "Complete assignments", "Stable internet connection"],
    requiredClientInformation: ["Full name", "Email", "Preferred payment method"],
    thirdPartyDependencies: ["Video conferencing platform", "LMS platform", "Payment gateway"],
    infrastructureRequirements: ["LMS hosting", "Video storage", "Certificate generation"],
    risks: ["Low completion rates in self-paced courses", "Instructor availability"],
    securityConsiderations: ["Student data isolation", "Secure payment processing", "Account authentication"],
    maintenanceRequirements: ["Content updates", "Platform maintenance", "Student support"],
    recurringCostsNGN: 0,
    recurringCostsUSD: 0,
    upgradeOptions: ["Bootcamp (12 weeks)", "Career track (6 months)", "Mentorship add-on"],
    ownershipOptions: ["Course materials licence (personal use)"],
    supportPlans: ["Basic", "Standard"],
    faqs: [
      { q: "Can I pay in installments?", a: "Yes — short courses can be paid in 2 installments." },
      { q: "Do I get a certificate?", a: "Yes — a certificate of completion is included." },
    ],
  },
  {
    id: "svc-edu-003",
    category: "education",
    name: "Bootcamp (12 Weeks)",
    tagline: "Immersive job-ready training",
    description:
      "Immersive job-ready training in software engineering or AI engineering. Includes capstone project and career support.",
    problemsSolved: [
      "No job-ready skills",
      "No portfolio",
      "No career support",
    ],
    idealCustomer: "Career switchers, aspiring developers.",
    implementationMethods: ["Live online", "Hybrid"],
    technologyOptions: ["LMS platform", "Video conferencing", "Code repository", "GitHub"],
    startingPriceNGN: 600000,
    startingPriceUSD: ngnToUsd(600000),
    pricingMethodology: ["Fixed-price packages", "Installment pricing"],
    optionalFeatures: [
      { id: "mentorship", name: "Weekly mentorship", priceImpact: 100000, recurringImpact: 0 },
      { id: "career-support", name: "Career support & placement", priceImpact: 0, recurringImpact: 0 },
      { id: "community", name: "6-month community access", priceImpact: 0, recurringImpact: 0 },
    ],
    deliverables: [
      "12 weeks of immersive training",
      "Capstone project",
      "Portfolio website",
      "Certificate of completion",
      "6-month community access",
      "Career support & placement assistance",
    ],
    exclusions: ["Job placement guarantee", "Hardware/equipment", "Living expenses"],
    estimatedTimeline: "12 weeks",
    clientResponsibilities: ["Attend all sessions", "Complete capstone project", "Participate in career support"],
    requiredClientInformation: ["Full name", "Email", "Background & goals", "Payment plan selection"],
    thirdPartyDependencies: ["Video conferencing platform", "LMS platform", "Payment gateway"],
    infrastructureRequirements: ["LMS hosting", "Video storage", "Certificate generation", "Community platform"],
    risks: ["Low completion rates", "Job placement depends on market conditions"],
    securityConsiderations: ["Student data isolation", "Secure payment processing", "Account authentication"],
    maintenanceRequirements: ["Curriculum updates", "Platform maintenance", "Student support"],
    recurringCostsNGN: 0,
    recurringCostsUSD: 0,
    upgradeOptions: ["Career track (6 months)", "Corporate training", "Community Pro membership"],
    ownershipOptions: ["Course materials licence (personal use)"],
    supportPlans: ["Standard", "Advanced"],
    faqs: [
      { q: "Can I pay in installments?", a: "Yes — bootcamps can be paid in 3–6 installments." },
      { q: "Is there a refund policy?", a: "Yes — 7-day money-back guarantee." },
    ],
  },
  {
    id: "svc-edu-004",
    category: "education",
    name: "Career Track (6 Months)",
    tagline: "Comprehensive career change program",
    description:
      "Comprehensive program taking a beginner to job-ready in software engineering, AI engineering, or product design. Includes internship placement support.",
    problemsSolved: [
      "No structured career path",
      "No internship access",
      "No job placement support",
    ],
    idealCustomer: "Career changers committed to tech careers.",
    implementationMethods: ["Live online", "Hybrid"],
    technologyOptions: ["LMS platform", "Video conferencing", "Code repository", "GitHub"],
    startingPriceNGN: 1200000,
    startingPriceUSD: ngnToUsd(1200000),
    pricingMethodology: ["Fixed-price packages", "Installment pricing"],
    optionalFeatures: [
      { id: "mentorship", name: "Bi-weekly mentorship", priceImpact: 150000, recurringImpact: 0 },
      { id: "internship", name: "Internship placement", priceImpact: 200000, recurringImpact: 0 },
      { id: "community", name: "12-month community access", priceImpact: 0, recurringImpact: 0 },
    ],
    deliverables: [
      "6 months of comprehensive training",
      "Multiple portfolio projects",
      "Certificate of completion",
      "12-month community access",
      "Internship placement support",
      "Job placement assistance",
    ],
    exclusions: ["Job placement guarantee", "Hardware/equipment", "Living expenses"],
    estimatedTimeline: "6 months",
    clientResponsibilities: ["Attend all sessions", "Complete all projects", "Participate in career support"],
    requiredClientInformation: ["Full name", "Email", "Background & goals", "Payment plan selection"],
    thirdPartyDependencies: ["Video conferencing platform", "LMS platform", "Payment gateway"],
    infrastructureRequirements: ["LMS hosting", "Video storage", "Certificate generation", "Community platform"],
    risks: ["Low completion rates", "Job placement depends on market conditions"],
    securityConsiderations: ["Student data isolation", "Secure payment processing", "Account authentication"],
    maintenanceRequirements: ["Curriculum updates", "Platform maintenance", "Student support"],
    recurringCostsNGN: 0,
    recurringCostsUSD: 0,
    upgradeOptions: ["Corporate training", "Community Enterprise", "Private coaching"],
    ownershipOptions: ["Course materials licence (personal use)"],
    supportPlans: ["Advanced", "Enterprise"],
    faqs: [
      { q: "Can I pay in installments?", a: "Yes — career tracks can be paid in 6 installments." },
      { q: "Is there a refund policy?", a: "Yes — 7-day money-back guarantee." },
    ],
  },
  // ============ CATEGORY G: COMMUNITY ============
  {
    id: "svc-edu-007",
    category: "community",
    name: "Community Membership — Basic (Student)",
    tagline: "Community access for learners",
    description:
      "Access to student community, resource library, roadmaps, and peer support.",
    problemsSolved: [
      "No peer support",
      "No learning resources",
      "No community connection",
    ],
    idealCustomer: "Students, self-learners.",
    implementationMethods: ["Online community platform"],
    technologyOptions: ["Community platform", "Resource library"],
    startingPriceNGN: 2500,
    startingPriceUSD: ngnToUsd(2500),
    pricingMethodology: ["Monthly subscription", "Annual subscription", "Tiered access"],
    optionalFeatures: [
      { id: "roadmaps", name: "Learning roadmaps", priceImpact: 0, recurringImpact: 0 },
      { id: "peer-support", name: "Peer support channels", priceImpact: 0, recurringImpact: 0 },
    ],
    deliverables: [
      "Community platform access",
      "Resource library",
      "Learning roadmaps",
      "Peer support channels",
    ],
    exclusions: ["Mentorship", "Members-only events", "Kit discounts"],
    estimatedTimeline: "Instant access",
    clientResponsibilities: ["Community guidelines compliance"],
    requiredClientInformation: ["Full name", "Email", "Payment method"],
    thirdPartyDependencies: ["Community platform", "Payment gateway"],
    infrastructureRequirements: ["Community platform hosting", "Moderation tools"],
    risks: ["Low engagement", "Moderation overhead"],
    securityConsiderations: ["Member data isolation", "Content moderation", "Account authentication"],
    maintenanceRequirements: ["Community moderation", "Content updates", "Member support"],
    recurringCostsNGN: 2500,
    recurringCostsUSD: ngnToUsd(2500),
    upgradeOptions: ["Pro (practitioner)", "Enterprise (team)"],
    ownershipOptions: ["Subscription SaaS access"],
    supportPlans: ["Basic"],
    faqs: [
      { q: "Can I cancel anytime?", a: "Yes — monthly subscriptions can be cancelled anytime." },
      { q: "Is there an annual discount?", a: "Yes — annual billing is ~17% cheaper than monthly." },
    ],
  },
  {
    id: "svc-edu-008",
    category: "community",
    name: "Community Membership — Pro (Practitioner)",
    tagline: "Practitioner community with mentorship",
    description:
      "All Basic features + mentorship access, members-only events, kit discounts, job board.",
    problemsSolved: [
      "No mentorship access",
      "No professional network",
      "No kit discounts",
    ],
    idealCustomer: "Working developers, freelancers, agency owners.",
    implementationMethods: ["Online community platform"],
    technologyOptions: ["Community platform", "Event platform", "Mentorship matching"],
    startingPriceNGN: 7500,
    startingPriceUSD: ngnToUsd(7500),
    pricingMethodology: ["Monthly subscription", "Annual subscription", "Tiered access"],
    optionalFeatures: [
      { id: "mentorship", name: "Priority mentorship", priceImpact: 0, recurringImpact: 5000 },
      { id: "events", name: "Members-only events", priceImpact: 0, recurringImpact: 0 },
      { id: "kits", name: "Kit discounts (20% off)", priceImpact: 0, recurringImpact: 0 },
    ],
    deliverables: [
      "All Basic features",
      "Mentorship access",
      "Members-only events",
      "Kit discounts (20% off)",
      "Job board access",
    ],
    exclusions: ["Team seats", "Admin dashboard", "Corporate training discounts"],
    estimatedTimeline: "Instant access",
    clientResponsibilities: ["Community guidelines compliance", "Mentorship session attendance"],
    requiredClientInformation: ["Full name", "Email", "Profession", "Payment method"],
    thirdPartyDependencies: ["Community platform", "Event platform", "Payment gateway"],
    infrastructureRequirements: ["Community platform hosting", "Event tools", "Moderation"],
    risks: ["Low engagement", "Mentor availability"],
    securityConsiderations: ["Member data isolation", "Content moderation", "Account authentication"],
    maintenanceRequirements: ["Community moderation", "Event coordination", "Mentor management"],
    recurringCostsNGN: 7500,
    recurringCostsUSD: ngnToUsd(7500),
    upgradeOptions: ["Enterprise (team)"],
    ownershipOptions: ["Subscription SaaS access"],
    supportPlans: ["Standard"],
    faqs: [
      { q: "How do I get kit discounts?", a: "Pro members automatically get 20% off all kits and resources." },
      { q: "Can I upgrade to Enterprise?", a: "Yes — contact us for team pricing." },
    ],
  },
  // ============ CATEGORY H: AUDIT ============
  {
    id: "svc-aud-001",
    category: "audit",
    name: "Strategy Session (2-Hour)",
    tagline: "Focused expert consultation",
    description:
      "Focused 2-hour consultation on technology strategy, product direction, or business process. Includes written summary and action points.",
    problemsSolved: [
      "No clear technology strategy",
      "Unsure where to start",
      "Need expert advice quickly",
    ],
    idealCustomer: "Business owners, founders, team leads needing quick expert advice.",
    implementationMethods: ["Remote consultation", "On-site consultation"],
    technologyOptions: ["Video conferencing", "Documentation"],
    startingPriceNGN: 40000,
    startingPriceUSD: ngnToUsd(40000),
    pricingMethodology: ["Fixed-price packages"],
    optionalFeatures: [
      { id: "follow-up", name: "Follow-up call (30 days)", priceImpact: 20000, recurringImpact: 0 },
      { id: "written-plan", name: "Detailed written action plan", priceImpact: 0, recurringImpact: 0 },
    ],
    deliverables: [
      "2-hour consultation session",
      "Written summary",
      "Action points",
    ],
    exclusions: ["Implementation work", "Ongoing advisory", "Technical audit"],
    estimatedTimeline: "1 day (session + summary within 48 hours)",
    clientResponsibilities: ["Prepare questions", "Attend session"],
    requiredClientInformation: ["Business overview", "Specific questions", "Preferred time"],
    thirdPartyDependencies: ["Video conferencing"],
    infrastructureRequirements: ["None"],
    risks: ["Limited time for complex issues"],
    securityConsiderations: ["NDA before session", "Confidential discussion"],
    maintenanceRequirements: ["None"],
    recurringCostsNGN: 0,
    recurringCostsUSD: 0,
    upgradeOptions: ["Business audit (full operations)", "IT consulting starter"],
    ownershipOptions: ["Consulting deliverables licence"],
    supportPlans: ["Basic"],
    faqs: [
      { q: "Is this refundable?", a: "Yes — 7-day money-back guarantee if session hasn't occurred." },
      { q: "Can I get a written plan?", a: "Yes — a detailed written action plan is included." },
    ],
  },
  {
    id: "svc-aud-002",
    category: "audit",
    name: "Business Audit — Full Operations Review",
    tagline: "Complete operations & technology audit",
    description:
      "3–5 day discovery process reviewing operations, technology, and processes. Produces full written audit report and prioritized 90-day action plan. Includes 2 follow-up sessions.",
    problemsSolved: [
      "No visibility into technology gaps",
      "Inefficient processes",
      "No improvement roadmap",
    ],
    idealCustomer: "SMEs wanting to understand technology gaps and improvement opportunities.",
    implementationMethods: ["Remote discovery", "On-site discovery"],
    technologyOptions: ["Audit framework", "Documentation"],
    startingPriceNGN: 85000,
    startingPriceUSD: ngnToUsd(85000),
    pricingMethodology: ["Fixed-price packages"],
    optionalFeatures: [
      { id: "follow-ups", name: "Additional follow-up sessions", priceImpact: 25000, recurringImpact: 0 },
      { id: "expedited", name: "Expedited delivery (1 week)", priceImpact: 50000, recurringImpact: 0 },
    ],
    deliverables: [
      "Full written audit report",
      "Prioritized 90-day action plan",
      "2 follow-up sessions",
      "Technology gap analysis",
    ],
    exclusions: ["Implementation work", "Security remediation", "Legal compliance certification"],
    estimatedTimeline: "3–5 days",
    clientResponsibilities: ["Provide system access", "Assign liaison", "Attend sessions"],
    requiredClientInformation: ["Business overview", "System inventory", "Process documentation"],
    thirdPartyDependencies: ["None"],
    infrastructureRequirements: ["None"],
    risks: ["Client may not implement recommendations", "Access to sensitive systems required"],
    securityConsiderations: ["NDA before access", "Secure data handling", "Access logging"],
    maintenanceRequirements: ["None"],
    recurringCostsNGN: 0,
    recurringCostsUSD: 0,
    upgradeOptions: ["NDPA Compliance Build", "SaaS readiness audit", "Implementation retainer"],
    ownershipOptions: ["Audit report licence"],
    supportPlans: ["Basic", "Standard"],
    faqs: [
      { q: "Is credit given if I hire 7G to implement?", a: "Some audits offer credit toward implementation — ask about the commerce platform audit credit." },
      { q: "Do I get a written report?", a: "Yes — a full written audit report with prioritized action plan." },
    ],
  },
];

export function getService(id: string) {
  return SERVICES.find((s) => s.id === id);
}

export function getServicesByCategory(category: ServiceCategory) {
  return SERVICES.filter((s) => s.category === category);
}

export const CATEGORIES: { key: ServiceCategory; name: string; description: string }[] = [
  { key: "website", name: "Website Development", description: "Corporate, business, e-commerce, portal and PWA builds." },
  { key: "software", name: "Custom Software", description: "CRM, ERP, SaaS, marketplace and business management systems." },
  { key: "ai", name: "AI Engineering", description: "Brand Voice Engine, AI agents, RAG and model development." },
  { key: "automation", name: "Workflow Automation", description: "Integrations, automations and business process engineering." },
  { key: "infrastructure", name: "Infrastructure & Managed Services", description: "Hosting, security, monitoring and maintenance." },
  { key: "education", name: "Education & Training", description: "Workshops, courses, bootcamps and career tracks — everything we build, we teach." },
  { key: "community", name: "Community", description: "Membership access to practitioner network, events, mentorship and kits." },
  { key: "audit", name: "Business Audit", description: "Strategy sessions, operations audits, NDPA compliance and technology audits." },
];
