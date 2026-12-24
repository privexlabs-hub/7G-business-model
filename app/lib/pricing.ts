/**
 * Pricing engine — 7G
 *
 * Data-driven calculation. All inputs come from the service catalogue
 * (lib/services.ts) and the pricing assumptions database
 * (/docs/research/pricing-assumptions.md). Nothing here is hardcoded market
 * research — the catalogue and assumptions are the editable source of truth.
 *
 * Output is an ESTIMATE, not a guaranteed quotation.
 */

import { Service, NGN_PER_USD, ngnToUsd } from "./services";

export const CURRENCIES = [
  { code: "NGN", symbol: "₦", label: "Naira" },
  { code: "USD", symbol: "$", label: "US Dollar" },
] as const;

export type Currency = (typeof CURRENCIES)[number]["code"];

// Placeholder exchange rate — see pricing-assumptions.md; requires validation.
export const EXCHANGE_RATE = { NGN_PER_USD: 1500, USD_PER_NGN: 1 / 1500 };

export function convert(amountNGN: number, to: Currency) {
  if (to === "NGN") return amountNGN;
  return ngnToUsd(amountNGN);
}

export function formatMoney(amount: number, currency: Currency) {
  const symbol = currency === "NGN" ? "₦" : "$";
  return `${symbol}${amount.toLocaleString(undefined, {
    minimumFractionDigits: currency === "USD" ? 2 : 0,
    maximumFractionDigits: currency === "USD" ? 2 : 0,
  })}`;
}

/* ------------------------------------------------------------------ */
/* Configuration schema                                               */
/* ------------------------------------------------------------------ */

export interface PricingConfig {
  serviceId: string;
  currency: Currency;
  // Scope
  pages?: number;
  users?: number;
  modules?: number;
  // Implementation
  implementationMethod?: string;
  ownership?: "full-ip" | "licence" | "managed" | "saas";
  hostingModel?: "client-owned" | "company-managed" | "self-hosted";
  supportPlan?: "basic" | "standard" | "advanced" | "enterprise";
  // Optional feature IDs selected (matches service.optionalFeatures[].id)
  selectedFeatures: string[];
  // Usage
  monthlyRequests?: number;
  monthlyTokens?: number;
  concurrentAgents?: number;
  // AI
  modelProvider?: "cloudflare" | "openai" | "self-hosted";
  // Education
  installments?: number;
  // Community
  tier?: "basic" | "pro" | "enterprise";
  billingCycle?: "monthly" | "annual";
}

export interface CostBreakdown {
  oneTime: number; // NGN
  monthlyRecurring: number; // NGN
  annualRecurring: number; // NGN
  usageBasedMonthly: number; // NGN
  thirdPartyMonthly: number; // NGN
  exclusions: string[];
  assumptions: string[];
  timeline: string;
}

/* ------------------------------------------------------------------ */
/* Pricing rules (editable assumptions)                               */
/* ------------------------------------------------------------------ */

// Support plan monthly fees (NGN) — see /docs/pricing/maintenance-pricing.md
export const SUPPORT_PLAN_FEES: Record<string, number> = {
  basic: 75000,
  standard: 150000,
  advanced: 300000,
  enterprise: 0, // custom
};

// Hosting tier monthly cost (NGN) — see /docs/pricing/hosting-pricing.md
export const HOSTING_TIER_COST: Record<string, number> = {
  starter: 35000,
  professional: 90000,
  business: 225000,
  enterprise: 750000,
};

// Domain + SSL annual (NGN) — estimate, requires registrar validation
export const DOMAIN_SSL_ANNUAL = 25000;

// Ownership premium multipliers applied to one-time fee
export const OWNERSHIP_PREMIUM: Record<string, number> = {
  "full-ip": 0, // baseline
  licence: -0.2, // client licenses; lower upfront
  managed: -0.4, // no code transfer; lower upfront
  saas: 0, // subscription model; implementation separate
};

// Community tier monthly fees (NGN) — see /docs/pricing/community-pricing.md
export const COMMUNITY_TIER_FEES: Record<string, { monthly: number; annual: number }> = {
  basic: { monthly: 2500, annual: 25000 },
  pro: { monthly: 7500, annual: 75000 },
  enterprise: { monthly: 25000, annual: 250000 },
};

// Complexity multipliers by scope
export function scopeMultiplier(config: PricingConfig): number {
  let m = 1;
  if (config.pages && config.pages > 15) m += 0.25;
  if (config.users && config.users > 100) m += 0.2;
  if (config.modules && config.modules > 5) m += 0.15 * (config.modules - 5);
  return m;
}

/* ------------------------------------------------------------------ */
/* Calculation                                                        */
/* ------------------------------------------------------------------ */

export function calculatePrice(
  service: Service,
  config: PricingConfig,
): CostBreakdown {
  const assumptions: string[] = [];
  const exclusions: string[] = [...service.exclusions];

  // --- One-time implementation fee ---
  let oneTime = service.startingPriceNGN;

  // Optional features one-time impact
  service.optionalFeatures.forEach((f) => {
    if (config.selectedFeatures.includes(f.id)) {
      oneTime += f.priceImpact;
    }
  });

  // Scope multiplier (applied to implementation portion)
  oneTime = Math.round(oneTime * scopeMultiplier(config));

  // Ownership adjustment
  const ownershipPremium = OWNERSHIP_PREMIUM[config.ownership ?? "full-ip"] ?? 0;
  oneTime = Math.round(oneTime * (1 + ownershipPremium));
  if (oneTime < service.startingPriceNGN * 0.5) {
    oneTime = Math.round(service.startingPriceNGN * 0.5); // floor
  }

  assumptions.push(
    `One-time fee starts at service base price (₦${service.startingPriceNGN.toLocaleString()}) plus selected optional features, scaled by scope and ownership model.`,
  );

  // --- Monthly recurring ---
  let monthlyRecurring = service.recurringCostsNGN;

  // Optional features recurring impact
  service.optionalFeatures.forEach((f) => {
    if (config.selectedFeatures.includes(f.id)) {
      monthlyRecurring += f.recurringImpact;
    }
  });

  // Support plan fee
  const supportFee = SUPPORT_PLAN_FEES[config.supportPlan ?? "basic"];
  if (supportFee > 0) {
    monthlyRecurring += supportFee;
    assumptions.push(`Support plan "${config.supportPlan}" adds ₦${supportFee.toLocaleString()}/month.`);
  } else {
    assumptions.push("Enterprise support priced per contract (excluded from estimate).");
  }

  // Hosting tier
  const hostingTier = config.hostingModel === "company-managed" ? "professional" : "starter";
  const hostingCost = HOSTING_TIER_COST[hostingTier];
  monthlyRecurring += hostingCost;
  assumptions.push(`Hosting (${hostingTier} tier) adds ₦${hostingCost.toLocaleString()}/month.`);

  if (config.hostingModel === "client-owned") {
    assumptions.push(
      "Client-owned infrastructure: you pay supplier invoices directly; we charge setup only.",
    );
  }

  // Community membership
  if (service.category === "community" && config.tier) {
    const tierFees = COMMUNITY_TIER_FEES[config.tier];
    if (tierFees) {
      const fee = config.billingCycle === "annual" ? tierFees.annual / 12 : tierFees.monthly;
      monthlyRecurring += Math.round(fee);
      assumptions.push(
        `Community "${config.tier}" tier: ₦${Math.round(fee).toLocaleString()}/month (${config.billingCycle} billing).`,
      );
    }
  }

  // --- Annual recurring ---
  let annualRecurring = DOMAIN_SSL_ANNUAL;
  assumptions.push(`Domain + SSL: ₦${DOMAIN_SSL_ANNUAL.toLocaleString()}/year (estimate — registrar pricing requires validation).`);

  // --- Usage-based (AI, messages, executions) ---
  let usageBasedMonthly = 0;
  if (service.category === "ai") {
    const tokens = config.monthlyTokens ?? 1000000;
    // Blended estimate: Cloudflare Llama-3.1-8B average ~ $0.20/M tokens blended
    const usdPerM = 0.2;
    const tokenCostNGN = Math.round((tokens / 1e6) * usdPerM * EXCHANGE_RATE.NGN_PER_USD);
    usageBasedMonthly += tokenCostNGN;
    assumptions.push(
      `AI usage: ${tokens.toLocaleString()} tokens/month ≈ ₦${tokenCostNGN.toLocaleString()}/month at blended $${usdPerM}/M tokens (Cloudflare Workers AI).`,
    );
    exclusions.push("AI usage beyond the allowance is billed at published overage rates.");
  }
  if (config.monthlyRequests && service.category === "automation") {
    const runCost = Math.round(config.monthlyRequests * 0.5); // ₦0.50 per run estimate
    usageBasedMonthly += runCost;
    assumptions.push(`Automation: ${config.monthlyRequests.toLocaleString()} runs/month ≈ ₦${runCost.toLocaleString()}.`);
  }

  // --- Third-party ---
  let thirdPartyMonthly = 0;
  assumptions.push(
    "Third-party subscriptions (payment gateway, email, messaging) are pass-through and excluded from the estimate unless configured.",
  );
  exclusions.push("Third-party supplier fees (payments, messaging, email) billed at cost + markup.");

  // --- Timeline ---
  let timeline = service.estimatedTimeline;
  if (config.modules && config.modules > 5) {
    timeline += " (extended for module count)";
  }

  return {
    oneTime,
    monthlyRecurring,
    annualRecurring,
    usageBasedMonthly,
    thirdPartyMonthly,
    exclusions,
    assumptions,
    timeline,
  };
}

export function tco(
  breakdown: CostBreakdown,
  months: 12 | 36,
) {
  const monthlyTotal =
    breakdown.monthlyRecurring + breakdown.usageBasedMonthly + breakdown.thirdPartyMonthly;
  return breakdown.oneTime + monthlyTotal * months + (breakdown.annualRecurring * (months / 12));
}
