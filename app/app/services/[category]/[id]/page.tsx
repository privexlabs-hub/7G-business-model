import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionTitle, Button } from "../../../components/ui";
import { getService, CATEGORIES, ngnToUsd } from "../../../lib/services";

export async function generateStaticParams() {
  const services = [
    ...getService("svc-web-004") ? [{ category: "website", id: "svc-web-004" }] : [],
    ...getService("svc-web-005") ? [{ category: "website", id: "svc-web-005" }] : [],
    ...getService("svc-web-016") ? [{ category: "website", id: "svc-web-016" }] : [],
    ...getService("svc-sft-001") ? [{ category: "software", id: "svc-sft-001" }] : [],
    ...getService("svc-sft-003") ? [{ category: "software", id: "svc-sft-003" }] : [],
    ...getService("svc-ai-001") ? [{ category: "ai", id: "svc-ai-001" }] : [],
    ...getService("svc-ai-003") ? [{ category: "ai", id: "svc-ai-003" }] : [],
    ...getService("svc-atm-001") ? [{ category: "automation", id: "svc-atm-001" }] : [],
    ...getService("svc-inf-007") ? [{ category: "infrastructure", id: "svc-inf-007" }] : [],
    ...getService("svc-edu-002") ? [{ category: "education", id: "svc-edu-002" }] : [],
    ...getService("svc-edu-003") ? [{ category: "education", id: "svc-edu-003" }] : [],
    ...getService("svc-edu-004") ? [{ category: "education", id: "svc-edu-004" }] : [],
    ...getService("svc-edu-007") ? [{ category: "community", id: "svc-edu-007" }] : [],
    ...getService("svc-edu-008") ? [{ category: "community", id: "svc-edu-008" }] : [],
    ...getService("svc-aud-001") ? [{ category: "audit", id: "svc-aud-001" }] : [],
    ...getService("svc-aud-002") ? [{ category: "audit", id: "svc-aud-002" }] : [],
  ];
  return services;
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ category: string; id: string }>;
}) {
  const { category: categoryKey, id } = await params;
  const service = getService(id);
  const category = CATEGORIES.find((c) => c.key === categoryKey);

  if (!service || !category) {
    notFound();
  }

  return (
    <div className="section">
      <div className="container">
        <nav className="mb-8 flex items-center gap-2 text-xs text-7g-500">
          <Link href="/services" className="hover:text-neon transition-colors">
            Services
          </Link>
          <span>/</span>
          <Link href={`/services/${categoryKey}`} className="hover:text-neon transition-colors">
            {category.name}
          </Link>
          <span>/{service.name}</span>
        </nav>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-10">
            <div>
              <span className="badge badge-soft inline-block mb-3">{category.name}</span>
              <h1 className="heading-lg mb-4">{service.name}</h1>
              <p className="text-lg text-7g-300 leading-relaxed">{service.tagline}</p>
              <div className="flex items-start gap-6 mt-8">
                <div className="flex flex-col gap-1">
                  <span className="text-3xl font-bold text-neon">₦{service.startingPriceNGN.toLocaleString()}</span>
                  <span className="text-xs text-7g-500">starting (estimate)</span>
                </div>
                <div className="flex flex-col gap-1 ml-6">
                  <span className="text-3xl font-bold text-white">$${service.startingPriceUSD.toLocaleString()}</span>
                  <span className="text-xs text-7g-500">USD starting (estimate)</span>
                </div>
              </div>
              <div className="mt-8 flex gap-4">
                <Button asChild href="/pricing">
                  Get an Estimate
                </Button>
                <Link href="/contact" className="btn-outline">
                  Ask a Question
                </Link>
              </div>
              <p className="mt-4 text-xs text-7g-500">
                Prices are starting estimates, not guaranteed quotations. Final
                price confirmed after discovery. Currency rate ₦1,500 = $1
                (placeholder — requires validation).
              </p>
            </div>

            <div className="card p-7">
              <h2 className="heading-md mb-4">What it involves</h2>
              <p className="text-7g-300 leading-relaxed mb-6">{service.description}</p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Business problems solved</h3>
                  <ul className="space-y-2 text-7g-400 text-sm">
                    {service.problemsSolved.map((p, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-neon font-bold">✓</span> {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Ideal customer</h3>
                  <p className="text-7g-400 text-sm leading-relaxed">{service.idealCustomer}</p>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Implementation methods</h3>
                <div className="flex flex-wrap gap-2">
                  {service.implementationMethods.map((m, i) => (
                    <span key={i} className="badge badge-outline">{m}</span>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Technology options</h3>
                <p className="text-7g-400 text-sm">{service.technologyOptions.join(", ")}.</p>
              </div>

              <div className="mb-8">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Estimated timeline</h3>
                <p className="text-7g-400 text-sm">{service.estimatedTimeline}</p>
              </div>

              <div className="mb-8">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Deliverables</h3>
                <ul className="space-y-2 text-7g-400 text-sm list-disc list-inside">
                  {service.deliverables.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>

              <div className="mb-8">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Exclusions</h3>
                <p className="text-7g-400 text-sm leading-relaxed">{service.exclusions.join("; ")}.</p>
              </div>

              <div className="mb-8">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Client responsibilities</h3>
                <ul className="space-y-2 text-7g-400 text-sm list-disc list-inside">
                  {service.clientResponsibilities.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card p-7">
              <h2 className="heading-md mb-4">Optional features</h2>
              <p className="text-7g-400 text-sm mb-6">Add-ons that change the one-time and/or recurring price.</p>
              <div className="space-y-3">
                {service.optionalFeatures.map((f) => (
                  <div key={f.id} className="flex items-center justify-between p-3 rounded-xl border border-white/10 bg-black/20">
                    <div>
                      <span className="text-sm font-medium text-white">{f.name}</span>
                      {f.priceImpact > 0 && (
                        <span className="ml-2 text-xs font-bold text-neon">+₦{f.priceImpact.toLocaleString()}</span>
                      )}
                    </div>
                    {f.recurringImpact > 0 && (
                      <span className="text-xs font-bold text-7g-500">+₦{f.recurringImpact.toLocaleString()}/mo</span>
                    )}
                  </div>
                ))}
                {service.optionalFeatures.length === 0 && (
                  <p className="text-7g-500 text-sm">No optional features defined for this service.</p>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <div className="card p-7 sticky top-6">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Implementation fee</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold text-white">₦{service.startingPriceNGN.toLocaleString()}</span>
                <span className="text-7g-500"> (from, estimate)</span>
              </div>
              <p className="text-xs text-7g-500 mb-4">Estimated timeline: {service.estimatedTimeline}</p>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-2">Recurring (per month)</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-3xl font-bold text-white">₦{service.recurringCostsNGN.toLocaleString()}</span>
                <span className="text-7g-500">/month (est.)</span>
              </div>
              <p className="text-xs text-7g-500 mb-6">Hosting, maintenance, monitoring — disclosed up front.</p>
              <Button className="w-full mb-4" asChild href="/pricing">
                Configure this service
              </Button>
              <div className="space-y-2 pt-4 border-t border-white/10">
                {service.ownershipOptions.map((o, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-7g-400">
                    <span className="text-neon font-bold">✓</span> {o}
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-7">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Risks & limitations</h3>
              <ul className="space-y-2 text-7g-400 text-sm list-disc list-inside">
                {service.risks.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>

            <div className="card p-7">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Security considerations</h3>
              <ul className="space-y-2 text-7g-400 text-sm list-disc list-inside">
                {service.securityConsiderations.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="card p-7">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Ownership options</h3>
              <ul className="space-y-2 text-7g-400 text-sm list-disc list-inside">
                {service.ownershipOptions.map((o, i) => (
                  <li key={i}>{o}</li>
                ))}
              </ul>
            </div>

            <div className="card p-7">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">FAQs</h3>
              <div className="space-y-4">
                {service.faqs.map((f, i) => (
                  <div key={i} className="border-b border-white/5 pb-3 last:border-0 last:pb-0">
                    <p className="text-sm font-medium text-white">{f.q}</p>
                    <p className="text-sm text-7g-400 mt-1">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
