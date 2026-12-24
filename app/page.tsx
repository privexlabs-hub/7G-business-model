import Link from "next/link";
import { SectionTitle, FeatureGrid, Button } from "@/components/ui";

export default function Home() {
  return (
    <div className="section">
      {/* Hero */}
      <div className="text-center mb-24 lg:mb-32">
        <span className="badge badge-soft mb-6 inline-block">7G Engineering</span>
        <h1 className="heading-xl mb-6 glitch" data-text="Build 7G-Ready Systems">
          Build 7G-Ready Systems
        </h1>
        <p className="subtitle mb-10">
          7G engineers terahertz communication, quantum-secured networking,
          holographic MIMO, AI-native RAN, and semantic communication — and
          teaches you how to do it yourself. Transparent pricing, honest
          recurring costs, and education you can trust for Nigerian, African and
          international clients.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild href="/pricing">
            Get a Project Estimate
          </Button>
          <Button asChild href="/education" className="btn-outline">
            Explore Courses
          </Button>
        </div>
      </div>

      {/* Marquee */}
      <div className="mb-24 lg:mb-32 border-t border-white/5 border-b border-white/5 py-6">
        <div className="marquee">
          <div className="marquee-content text-7g-400 text-sm font-mono tracking-widest uppercase px-8">
            7G Engineering  •  Terahertz Communication  •  Quantum-Secured Networking  •  Holographic MIMO  •  AI-Native RAN  •  Semantic Communication  •  7G Engineering  •  Terahertz Communication  •  Quantum-Secured Networking  •  Holographic MIMO  •  AI-Native RAN  •  Semantic Communication
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="container grid grid-cols-2 sm:grid-cols-4 gap-8 mb-24 lg:mb-32 text-center">
        <div>
          <p className="text-4xl font-bold text-neon">6+</p>
          <p className="text-sm text-7g-400 font-medium">Service divisions</p>
        </div>
        <div>
          <p className="text-4xl font-bold text-neon">NGN / USD</p>
          <p className="text-sm text-7g-400 font-medium">Billing currencies</p>
        </div>
        <div>
          <p className="text-4xl font-bold text-neon">12 & 36 mo</p>
          <p className="text-sm text-7g-400 font-medium">TCO disclosure</p>
        </div>
        <div>
          <p className="text-4xl font-bold text-neon">Build & Teach</p>
          <p className="text-sm text-7g-400 font-medium">Everything we build, we teach</p>
        </div>
      </div>

      {/* Services */}
      <SectionTitle
        title="What we build"
        description="Six commercial divisions plus education, community, kits and business audit — each with transparent pricing."
      />
      <FeatureGrid
        items={[
          {
            title: "Website & Digital Products",
            description:
              "Corporate, business, e-commerce, portal and PWA builds — with starting prices you can verify.",
          },
          {
            title: "Custom Software",
            description:
              "CRM, ERP, SaaS, marketplace and business management systems, scoped MVP to enterprise.",
          },
          {
            title: "AI Engineering",
            description:
              "Brand Voice Engine, AI agents, RAG and model development — least-cost architecture first.",
          },
          {
            title: "Workflow Automation",
            description:
              "n8n, Make, Zapier or custom-coded integrations connecting your CRM, e-commerce and payments.",
          },
          {
            title: "Infrastructure & Managed Services",
            description:
              "Hosting, domains, SSL, CDN, backups, monitoring, security and SLAs.",
          },
          {
            title: "Education & Community",
            description:
              "Courses, bootcamps, community membership, kits & resources — everything we build, we teach.",
          },
        ]}
      />

      {/* Transparent pricing CTA */}
      <div className="mb-24 lg:mb-32">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <div>
              <h2 className="heading-lg mb-4">Transparent pricing you can see before you buy</h2>
              <p className="text-7g-300 leading-relaxed mb-6">
                We don't hide recurring costs in small print. Use the project
                configurator to see one-time implementation, monthly recurring,
                annual renewals and usage-based charges — plus 12-month and
                36-month total cost of ownership.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3 text-7g-300">
                  <span className="text-neon font-bold">✓</span>
                  Transparent, configurable starting prices
                </li>
                <li className="flex items-start gap-3 text-7g-300">
                  <span className="text-neon font-bold">✓</span>
                  One-time vs recurring vs usage-based, separated
                </li>
                <li className="flex items-start gap-3 text-7g-300">
                  <span className="text-neon font-bold">✓</span>
                  Education installment options & community tiers
                </li>
                <li className="flex items-start gap-3 text-7g-300">
                  <span className="text-neon font-bold">✓</span>
                  No login required to explore pricing
                </li>
              </ul>
              <Button asChild href="/pricing">
                Open the Pricing Engine
              </Button>
            </div>
            <div className="card-hover p-7">
              <h3 className="heading-md mb-4">Every estimate shows</h3>
              <ul className="space-y-3 text-7g-300 text-sm">
                <li className="flex items-start gap-2">One-time implementation fee</li>
                <li className="flex items-start gap-2">Recurring monthly charges</li>
                <li className="flex items-start gap-2">Recurring annual charges</li>
                <li className="flex items-start gap-2">Usage-based charges</li>
                <li className="flex items-start gap-2">Third-party pass-through costs</li>
                <li className="flex items-start gap-2">Optional features & exclusions</li>
                <li className="flex items-start gap-2">Estimated delivery duration</li>
                <li className="flex items-start gap-2">12- & 36-month TCO</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="rounded-2xl border border-white/10 bg-black/40 p-10 lg:p-20 text-white overflow-hidden relative grid-bg">
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Ready to build for 7G?</h2>
          <p className="text-7g-300 mb-8 leading-relaxed">
            Configure your service or course, see the full cost breakdown and
            submit an enquiry — no registration required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild href="/pricing">
              Configure & Estimate
            </Button>
            <Link href="/contact" className="px-6 py-3 rounded-xl font-semibold border border-white/20 bg-white/5 hover:bg-white/10 transition-colors">
              Talk to us
            </Link>
          </div>
        </div>
        <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-neon/10 rounded-full blur-[100px] pointer-events-none" />
      </div>
    </div>
  );
}
