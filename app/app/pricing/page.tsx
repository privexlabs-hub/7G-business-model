"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  SectionTitle,
  Button,
  FeatureGrid,
} from "../components/ui";
import {
  SERVICES,
  CATEGORIES,
  getService,
  getServicesByCategory,
  NGN_PER_USD,
} from "../lib/services";
import {
  calculatePrice,
  tco,
  formatMoney,
  convert,
  CURRENCIES,
  type PricingConfig,
  type CostBreakdown,
} from "../lib/pricing";

const SUPPORT_PLANS = [
  { id: "basic", name: "Basic", fee: 75000, desc: "Business-hours support, weekly monitoring" },
  { id: "standard", name: "Standard", fee: 150000, desc: "Priority support, daily monitoring, bi-weekly updates" },
  { id: "advanced", name: "Advanced", fee: 300000, desc: "Enhanced monitoring, 1 business-day response" },
];

const HOSTING_MODELS = [
  { id: "client-owned", name: "Client-owned infrastructure", desc: "You own cloud accounts; we configure & deploy" },
  { id: "company-managed", name: "Company-managed infrastructure", desc: "We operate and recharge at cost + markup" },
  { id: "self-hosted", name: "Self-hosted / on-premises", desc: "Runs on your infrastructure; we deploy & train" },
];

const OWNERSHIP_MODELS = [
  { id: "full-ip", name: "Full source-code ownership (IP transfer)", desc: "You own the code; highest one-time fee" },
  { id: "licence", name: "Perpetual or term licence", desc: "You license; we retain IP; lower upfront" },
  { id: "managed", name: "Managed software access", desc: "We operate; you access; no code transfer" },
  { id: "saas", name: "Subscription SaaS access", desc: "We own the platform; you subscribe" },
];

export default function PricingPage() {
  const [step, setStep] = useState(1);
  const [config, setConfig] = useState<PricingConfig>({
    serviceId: "",
    currency: "NGN",
    selectedFeatures: [],
    pages: undefined,
    users: undefined,
    modules: undefined,
    monthlyRequests: undefined,
    monthlyTokens: undefined,
    concurrentAgents: undefined,
  });
  const [currency, setCurrency] = useState<"NGN" | "USD">("NGN");
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);
  const [enquiryError, setEnquiryError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const service = useMemo(() => (config.serviceId ? getService(config.serviceId) : null), [config.serviceId]);
  const category = useMemo(
    () => CATEGORIES.find((c) => getServicesByCategory(c.key).some((s) => s.id === config.serviceId)),
    [config.serviceId],
  );

  const breakdown = useMemo(() => {
    if (!service) return null;
    return calculatePrice(service, { ...config, currency });
  }, [service, config]);

  const tco12 = useMemo(() => (breakdown ? tco(breakdown, 12) : 0), [breakdown]);
  const tco36 = useMemo(() => (breakdown ? tco(breakdown, 36) : 0), [breakdown]);

  const cur = config.currency;

  const set = (patch: Partial<PricingConfig>) =>
    setConfig((c) => ({ ...c, ...patch }));

  const nextStep = () => setStep((s) => (s < 5 ? s + 1 : s));
  const prevStep = () => setStep((s) => (s > 1 ? s - 1 : s));

  const submitEnquiry = async () => {
    if (!service || !breakdown) return;
    setSubmitting(true);
    setEnquiryError(null);
    try {
      const payload = {
        serviceId: config.serviceId,
        serviceName: service.name,
        category: category?.key,
        config,
        breakdown,
        tco12,
        tco36,
        currency: config.currency,
        submittedAt: new Date().toISOString(),
      };
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Submission failed");
      setSubmitting(false);
      setEnquirySubmitted(true);
    } catch (e) {
      setSubmitting(false);
      setEnquiryError(e instanceof Error ? e.message : "Submission failed");
    }
  };

  if (enquirySubmitted) {
    return (
      <div className="section">
        <div className="container text-center max-w-2xl mx-auto">
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-neon bg-opacity-10 text-neon mb-6 mx-auto shadow-neon">
            ✓
          </div>
          <h2 className="heading-lg mb-4">Enquiry submitted</h2>
          <p className="text-7g-400 mb-8">
            Thank you. We've recorded your configuration and will respond with a
            formal proposal within 1–2 business days.
          </p>
          <p className="text-xs text-7g-500 mb-8">
            This was an estimate, not a guaranteed quotation. Final pricing is
            confirmed after discovery.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/pricing" asChild>
              Create another estimate
            </Button>
            <Link href="/" className="btn-outline">
              Back to home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="section">
      <div className="container">
        <SectionTitle
          title="Project pricing engine"
          description="Configure your service or course, see the full cost breakdown, and submit an enquiry. No registration required."
        />

        <div className="flex items-center gap-2 mb-10 lg:mb-24 text-sm font-medium text-7g-400">
          {[1, 2, 3, 4, 5].map((n) => {
            const active = step === n;
            const done = step > n;
            return (
              <div
                key={n}
                className={`flex items-center gap-2 ${active ? "text-neon" : done ? "text-7g-500" : "text-7g-600"}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border ${active ? "border-neon bg-neon text-black shadow-neon" : done ? "border-7g-500 bg-7g-500 text-white" : "border-white/20 bg-black/20 text-7g-600"}`}>
                  {n}
                </div>
                {n < 5 && <div className="h-px w-4 bg-white/10" />}
                {active || done ? (
                  <span className={done ? "text-7g-500" : "text-white font-semibold"}>
                    {["Service", "Scope", "Features", "Hosting & Support", "Review"][n - 1]}
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>

        {step === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <h3 className="heading-md mb-2">1. Choose a service category</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CATEGORIES.map((cat) => {
                  const services = getServicesByCategory(cat.key);
                  return (
                    <button
                      key={cat.key}
                      onClick={() => {
                        setStep(2);
                        set({ serviceId: services[0].id });
                      }}
                      className="card-hover p-6 text-left hover:border-neon/50 hover:bg-surface/90 border border-white/10"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <span className="w-8 h-8 rounded-xl bg-neon-bg flex items-center justify-center text-neon font-bold">{cat.name.charAt(0)}</span>
                        <span className="font-bold text-white">{cat.name}</span>
                      </div>
                      <p className="text-7g-400 text-sm">{cat.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="space-y-6">
              <div className="card p-7">
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">What happens next</h4>
                <ol className="space-y-4 text-7g-400 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="text-neon font-bold">1</span> Select your service and scope
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-neon font-bold">2</span> Choose optional features
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-neon font-bold">3</span> Choose hosting, ownership & support
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-neon font-bold">4</span> Review one-time vs recurring vs usage costs
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-neon font-bold">5</span> Submit as a project enquiry
                  </li>
                </ol>
              </div>
              <div className="card p-7 border-l-4 border-neon bg-neon-bg/20">
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">No hidden pricing</h4>
                <p className="text-7g-400 text-sm leading-relaxed">
                  Every estimate separates one-time development, monthly
                  recurring, annual renewals and usage-based charges — plus a
                  12- and 36-month total cost of ownership.
                </p>
              </div>
            </div>
          </div>
        )}

        {step === 2 && service && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <h3 className="heading-md mb-2">2. Define the scope</h3>
              <p className="text-7g-400 text-sm mb-6">
                {service.name} — starting {formatMoney(service.startingPriceNGN, cur)}
              </p>

              <div className="card p-7 space-y-6">
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Scope inputs</h4>
                {service.category === "website" && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="label">Number of pages</label>
                        <input
                          type="number"
                          defaultValue={config.pages || 5}
                          min="1"
                          className="input"
                          onChange={(e) => set({ pages: parseInt(e.target.value) || 1 })}
                        />
                        <p className="help">More pages increases implementation cost.</p>
                      </div>
                      <div>
                        <label className="label">Implementation method</label>
                        <select className="input" defaultValue={service.implementationMethods[0]} onChange={(e) => set({ implementationMethod: e.target.value })}>
                          {service.implementationMethods.map((m) => (
                            <option key={m} value={m}>{m}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </>
                )}
                {service.category === "software" && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="label">Number of modules</label>
                        <input
                          type="number"
                          defaultValue={config.modules || 3}
                          min="1"
                          className="input"
                          onChange={(e) => set({ modules: parseInt(e.target.value) || 1 })}
                        />
                        <p className="help">More modules = higher cost.</p>
                      </div>
                      <div>
                        <label className="label">Number of users</label>
                        <input
                          type="number"
                          defaultValue={config.users || 25}
                          min="1"
                          className="input"
                          onChange={(e) => set({ users: parseInt(e.target.value) || 1 })}
                        />
                        <p className="help">Affects support tier and infrastructure sizing.</p>
                      </div>
                    </div>
                  </>
                )}
                {service.category === "ai" && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="label">Expected monthly tokens</label>
                        <input
                          type="number"
                          defaultValue={config.monthlyTokens || 1000000}
                          min="0"
                          className="input"
                          onChange={(e) => set({ monthlyTokens: parseInt(e.target.value) || 0 })}
                        />
                        <p className="help">AI usage drives monthly model-inference cost.</p>
                      </div>
                      <div>
                        <label className="label">Concurrent agents</label>
                        <input
                          type="number"
                          defaultValue={config.concurrentAgents || 1}
                          min="1"
                          className="input"
                          onChange={(e) => set({ concurrentAgents: parseInt(e.target.value) || 1 })}
                        />
                        <p className="help">More agents = higher hosting & inference cost.</p>
                      </div>
                    </div>
                  </>
                )}
                {service.category === "automation" && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="label">Expected monthly executions</label>
                        <input
                          type="number"
                          defaultValue={config.monthlyRequests || 5000}
                          min="0"
                          className="input"
                          onChange={(e) => set({ monthlyRequests: parseInt(e.target.value) || 0 })}
                        />
                        <p className="help">Workflow executions per month.</p>
                      </div>
                    </div>
                  </>
                )}
                {service.category === "education" && (
                  <>
                    <div>
                      <label className="label">Installment option</label>
                      <p className="text-7g-400 text-sm">Bootcamp (3–6 payments) and career track (6 payments) available.</p>
                    </div>
                  </>
                )}
                {service.category === "community" && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="label">Billing cycle</label>
                        <select className="input" defaultValue="monthly" onChange={(e) => set({ billingCycle: e.target.value as "monthly" | "annual" })}>
                          <option value="monthly">Monthly</option>
                          <option value="annual">Annual (~17% savings)</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}
                {service.category === "infrastructure" && (
                  <>
                    <div>
                      <label className="label">Expected monthly cost tier</label>
                      <p className="text-7g-400 text-sm">Based on your selected hosting model in step 4.</p>
                    </div>
                  </>
                )}
              </div>
            </div>
            <div className="space-y-6">
              <div className="card p-7 sticky top-6">
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Live estimate (one-time)</h4>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-white">
                    {breakdown ? formatMoney(breakdown.oneTime, cur) : "—"}
                  </span>
                </div>
                <p className="text-xs text-7g-500 mb-6">Scope-dependent starting fee.</p>
                <Button className="w-full" onClick={nextStep} disabled={!service}>
                  Continue to features
                </Button>
              </div>
            </div>
          </div>
        )}

        {step === 3 && service && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <h3 className="heading-md mb-2">3. Select optional features</h3>
              <p className="text-7g-400 text-sm mb-6">
                Each feature shows its one-time and monthly price impact.
              </p>
              <div className="space-y-3">
                {service.optionalFeatures.map((f) => {
                  const selected = config.selectedFeatures.includes(f.id);
                  return (
                    <div
                      key={f.id}
                      className={`card-hover p-4 flex items-start gap-3 ${selected ? "ring-2 ring-neon bg-neon-bg/20" : "hover:border-neon/50 transition-colors"}`}
                    >
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() =>
                          set({
                            selectedFeatures: selected
                              ? config.selectedFeatures.filter((id) => id !== f.id)
                              : [...config.selectedFeatures, f.id],
                          })
                        }
                        className="rounded border-white/20 text-neon focus:ring-neon"
                      />
                      <div>
                        <div className="flex justify-between items-baseline">
                          <span className="text-sm font-medium text-white">{f.name}</span>
                          {f.priceImpact > 0 && (
                            <span className="text-xs font-bold text-neon ml-2">+{formatMoney(f.priceImpact, cur)}</span>
                          )}
                        </div>
                        {f.recurringImpact > 0 && (
                          <p className="text-xs text-7g-500">+{formatMoney(f.recurringImpact, cur)}/month</p>
                        )}
                      </div>
                    </div>
                  );
                })}
                {service.optionalFeatures.length === 0 && (
                  <p className="text-7g-500 text-sm">No optional features defined for this service.</p>
                )}
              </div>
            </div>
            <div className="space-y-6">
              <div className="card p-7 sticky top-6">
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Selected features</h4>
                <div className="space-y-3 mb-6">
                  {config.selectedFeatures.length === 0 ? (
                    <p className="text-7g-500 text-sm">None selected</p>
                  ) : (
                    config.selectedFeatures.map((id) => {
                      const f = service.optionalFeatures.find((x) => x.id === id);
                      return f ? (
                        <div key={id} className="flex justify-between text-sm text-7g-400">
                          <span>{f.name}</span>
                          <span className="font-medium">
                            +{formatMoney(f.priceImpact, cur)}
                            {f.recurringImpact > 0 ? ` + ${formatMoney(f.recurringImpact, cur)}/mo` : ""}
                          </span>
                        </div>
                      ) : null;
                    })
                  )}
                </div>
                <div className="pt-4 border-t border-white/10">
                  <Button className="w-full" onClick={nextStep}>
                    Continue to hosting & support
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 4 && service && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <h3 className="heading-md mb-2">4. Hosting, ownership & support</h3>

              <div className="card p-7 space-y-6">
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Hosting model</h4>
                <div className="space-y-3">
                  {HOSTING_MODELS.map((m) => (
                    <label key={m.id} className="block cursor-pointer">
                      <input
                        type="radio"
                        name="hosting"
                        defaultChecked={config.hostingModel === m.id}
                        className="rounded border-white/20 text-neon focus:ring-neon"
                        onChange={() => set({ hostingModel: m.id as PricingConfig["hostingModel"] })}
                      />
                      <span className="ml-3 text-sm font-medium text-white">{m.name}</span>
                      <p className="text-xs text-7g-500 mt-1">{m.desc}</p>
                    </label>
                  ))}
                </div>
              </div>

              <div className="card p-7 space-y-6">
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Ownership</h4>
                <div className="space-y-3">
                  {OWNERSHIP_MODELS.map((m) => (
                    <label key={m.id} className="block cursor-pointer">
                      <input
                        type="radio"
                        name="ownership"
                        defaultChecked={config.ownership === m.id}
                        className="rounded border-white/20 text-neon focus:ring-neon"
                        onChange={() => set({ ownership: m.id as PricingConfig["ownership"] })}
                      />
                      <span className="ml-3 text-sm font-medium text-white">{m.name}</span>
                      <p className="text-xs text-7g-500 mt-1">{m.desc}</p>
                    </label>
                  ))}
                </div>
              </div>

              <div className="card p-7 space-y-6">
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Support plan</h4>
                <div className="space-y-3">
                  {SUPPORT_PLANS.map((p) => (
                    <label key={p.id} className="block cursor-pointer">
                      <input
                        type="radio"
                        name="support"
                        defaultChecked={config.supportPlan === p.id}
                        className="rounded border-white/20 text-neon focus:ring-neon"
                        onChange={() => set({ supportPlan: p.id as PricingConfig["supportPlan"] })}
                      />
                      <div className="ml-3">
                        <span className="text-sm font-medium text-white">{p.name}</span>
                        <p className="text-xs text-7g-500">{p.desc}</p>
                        <span className="text-xs font-bold text-white">+{formatMoney(p.fee, cur)}/month</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="card p-7 sticky top-6">
                <div className="flex justify-between mb-2">
                  <span className="text-xs font-semibold text-7g-500 uppercase">Monthly recurring (est.)</span>
                  <span className="text-lg font-bold text-white">
                    {breakdown ? formatMoney(breakdown.monthlyRecurring, cur) : "—"}
                  </span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-xs font-semibold text-7g-500 uppercase">Usage-based / month</span>
                  <span className="text-lg font-bold text-white">
                    {breakdown ? formatMoney(breakdown.usageBasedMonthly, cur) : "—"}
                  </span>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <Button className="w-full" onClick={nextStep}>
                    Review estimate
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 5 && service && breakdown && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <h3 className="heading-md mb-2">5. Review your estimate</h3>

              <div className="card p-7 space-y-6">
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Cost breakdown</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-baseline text-sm text-7g-400">
                    <span>One-time implementation fee</span>
                    <span className="font-bold text-white">{formatMoney(breakdown.oneTime, cur)}</span>
                  </div>
                  <div className="flex justify-between items-baseline text-sm text-7g-400">
                    <span>Monthly recurring (hosting, support, maintenance)</span>
                    <span className="font-bold text-white">{formatMoney(breakdown.monthlyRecurring, cur)}</span>
                  </div>
                  <div className="flex justify-between items-baseline text-sm text-7g-400">
                    <span>Usage-based (AI tokens, executions)</span>
                    <span className="font-bold text-white">{formatMoney(breakdown.usageBasedMonthly, cur)}</span>
                  </div>
                  <div className="flex justify-between items-baseline text-sm text-7g-400">
                    <span>Third-party pass-through</span>
                    <span className="font-bold text-7g-500">{formatMoney(breakdown.thirdPartyMonthly, cur)}/month</span>
                  </div>
                  <div className="border-t border-white/10 pt-2 flex justify-between items-baseline">
                    <span className="text-xs font-semibold text-white uppercase">Total / month</span>
                    <span className="text-sm font-bold text-white">
                      {formatMoney(
                        breakdown.monthlyRecurring +
                          breakdown.usageBasedMonthly +
                          breakdown.thirdPartyMonthly,
                        cur,
                      )}
                    </span>
                  </div>
                </div>
              </div>

              <div className="card p-7 space-y-6 bg-neon-bg/20 border border-neon/30">
                <h4 className="text-sm font-semibold text-neon uppercase tracking-wider mb-2">12- & 36-month total cost of ownership</h4>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-xs text-7g-500 uppercase">12-month TCO</div>
                    <div className="text-3xl font-bold text-white">{formatMoney(tco12, cur)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-7g-500 uppercase">36-month TCO</div>
                    <div className="text-3xl font-bold text-white">{formatMoney(tco36, cur)}</div>
                  </div>
                </div>
                <p className="text-xs text-7g-500">
                  TCO = implementation + 12 & 36 × monthly recurring +
                  annual renewals. Usage-based costs scale with volume.
                </p>
              </div>

              <div className="card p-7 space-y-4">
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-2">Assumptions</h4>
                <ul className="space-y-2 text-7g-400 text-sm list-disc list-inside">
                  {breakdown.assumptions.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </div>

              <div className="card p-7 space-y-4 border-l-4 border-warning bg-warning/10">
                <h4 className="text-sm font-semibold text-warning-900 uppercase tracking-wider mb-2">Exclusions & notes</h4>
                <ul className="space-y-2 text-7g-400 text-sm list-disc list-inside">
                  {breakdown.exclusions.map((e, i) => (
                    <li key={i}>{e}</li>
                  ))}
                  <li>
                    This is an <strong>estimate</strong>, not a guaranteed
                    quotation. Final pricing confirmed after discovery.
                  </li>
                  <li>
                    Currency rate ₦{NGN_PER_USD} = $1 is a placeholder —
                    requires validation before a formal quote.
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="card p-7 sticky top-6">
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Your investment</h4>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm text-7g-400">
                    <span>One-time</span>
                    <span className="font-bold text-white">{formatMoney(breakdown.oneTime, cur)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-7g-400">
                    <span>/month</span>
                    <span className="font-bold text-white">{formatMoney(
                      breakdown.monthlyRecurring +
                        breakdown.usageBasedMonthly +
                        breakdown.thirdPartyMonthly,
                      cur,
                    )}</span>
                  </div>
                  <div className="border-t border-white/10 pt-3 flex justify-between text-sm font-bold text-white">
                    <span>12-month TCO</span>
                    <span>{formatMoney(tco12, cur)}</span>
                  </div>
                </div>
                <p className="text-xs text-7g-500 mb-6">
                  Estimates are editable by our admin team; prices may change
                  before a signed proposal.
                </p>
                <Button
                  className="w-full mb-4"
                  onClick={submitEnquiry}
                  disabled={submitting}
                >
                  {submitting ? "Submitting…" : "Submit as project enquiry"}
                </Button>
                {enquiryError && (
                  <div className="mb-4 p-3 rounded-xl border border-danger/30 bg-danger/10 text-danger text-sm">
                    {enquiryError}
                  </div>
                )}
                <button
                  onClick={() => window.print()}
                  className="w-full btn-ghost text-sm"
                >
                  Print-friendly estimate
                </button>
              </div>

              <div className="card p-7">
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Your configuration</h4>
                <div className="space-y-3 text-7g-400 text-sm">
                  <div className="flex justify-between">
                    <span>Service</span>
                    <span className="font-medium text-white">{service.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Category</span>
                    <span className="font-medium text-white">{category?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Currency</span>
                    <span className="font-medium text-white">{config.currency}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Ownership</span>
                    <span className="font-medium text-white">{config.ownership}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Hosting</span>
                    <span className="font-medium text-white">{config.hostingModel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Support</span>
                    <span className="font-medium text-white">{config.supportPlan}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {step > 1 && (
          <div className="mt-10 lg:mt-24 border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <span className="text-sm text-7g-500">Currency:</span>
              {CURRENCIES.map((c) => (
                <button
                  key={c.code}
                  onClick={() => setCurrency(c.code as "NGN" | "USD")}
                  className={`px-3 py-1 rounded text-sm font-medium border ${
                    cur === c.code
                      ? "border-neon bg-neon text-black"
                      : "border-white/20 text-7g-400 hover:border-neon/50"
                  }`}
                >
                  {c.code}
                </button>
              ))}
              <p className="text-xs text-7g-500 ml-4">
                Rate ₦{NGN_PER_USD} = $1 (placeholder, requires validation)
              </p>
            </div>
            <div className="flex items-center gap-2">
              {step > 2 && (
                <button onClick={prevStep} className="btn-ghost text-sm px-4 py-2">
                  ← Back
                </button>
              )}
              {step < 5 && (
                <Button onClick={nextStep} className="text-sm px-5 py-2">
                  Continue →
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
