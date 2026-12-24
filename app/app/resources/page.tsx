import Link from "next/link";
import { SectionTitle } from "../components/ui";

export default function ResourcesPage() {
  return (
    <div className="section">
      <SectionTitle
        title="Resources"
        description="Documentation, research and commercial reference material for the 7G platform."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          {
            t: "Business model",
            d: "Hybrid model: custom development + proprietary products + recurring managed services + AI engineering + education + community.",
          },
          {
            t: "Revenue model",
            d: "One-time, recurring, usage-based, subscription, installment and tiered access revenue streams.",
          },
          {
            t: "Target markets",
            d: "Nigeria first, then Africa and international clients.",
          },
          {
            t: "Pricing assumptions",
            d: "Editable, date-versioned assumptions database with supplier cost benchmarks.",
          },
          {
            t: "Service catalogue",
            d: "Full taxonomy across eight divisions with attributes and pricing.",
          },
          {
            t: "Technical architecture",
            d: "Next.js, TypeScript, Tailwind, PostgreSQL, Prisma — modular monolith.",
          },
        ].map((r, i) => (
          <div key={i} className="card-hover p-6 hover:border-neon/50 hover:bg-surface/90">
            <h3 className="heading-md mb-2">{r.t}</h3>
            <p className="text-7g-400 text-sm leading-relaxed mb-4">{r.d}</p>
            <Link
              href="/contact"
              className="text-sm font-medium text-neon inline-flex items-center gap-1"
            >
              Learn more →
            </Link>
          </div>
        ))}
      </div>
      <div className="mt-16 lg:mt-20 border-t border-white/10 pt-8">
        <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Platform documentation</h3>
        <p className="text-7g-400 text-sm mb-4">
          Full planning deliverables live in /docs (business, research,
          catalogue, pricing, operations, legal, technical, product).
        </p>
      </div>
    </div>
  );
}
