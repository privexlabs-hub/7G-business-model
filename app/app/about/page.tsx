import Link from "next/link";
import { SectionTitle, Button, FeatureGrid } from "../components/ui";

export default function AboutPage() {
  return (
    <div className="section">
      <SectionTitle
        title="About 7G"
        description="Build software, learn skills, join a community — for Nigerian, African and international clients."
      />

      <div className="mb-24 lg:mb-32">
        <div className="container grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div>
            <h2 className="heading-lg mb-4">Build. Learn. Community.</h2>
            <p className="text-7g-300 leading-relaxed mb-6">
              We don't just build software and disappear. 7G is a long-term
              engineering and education partner: we design, build, operate,
              maintain and secure the systems we deliver — and we teach you
              how to do it yourself.
            </p>
            <p className="text-7g-300 leading-relaxed mb-8">
              Our hybrid model combines custom software development,
              proprietary products, recurring managed services, specialist AI
              engineering, education & training, community access, kits &
              resources, and business audit — so you pay for outcomes, not just
              a launch.
            </p>
            <ul className="space-y-3 text-7g-400">
              <li className="flex items-start gap-2">
                <span className="text-neon font-bold">✓</span>
                Build software & AI systems
              </li>
              <li className="flex items-start gap-2">
                <span className="text-neon font-bold">✓</span>
                Teach skills through courses & bootcamps
              </li>
              <li className="flex items-start gap-2">
                <span className="text-neon font-bold">✓</span>
                Community membership & kits
              </li>
              <li className="flex items-start gap-2">
                <span className="text-neon font-bold">✓</span>
                Business audit & consulting
              </li>
              <li className="flex items-start gap-2">
                <span className="text-neon font-bold">✓</span>
                Transparent pricing, no hidden fees
              </li>
            </ul>
          </div>
          <div className="card p-8">
            <h3 className="heading-md mb-4">Our commercial model</h3>
            <FeatureGrid
              items={[
                {
                  title: "Custom development",
                  description:
                    "One-time project revenue, milestone-based pricing.",
                },
                {
                  title: "Managed services",
                  description:
                    "Recurring hosting, maintenance, security and support.",
                },
                {
                  title: "AI engineering",
                  description:
                    "Intelligent agents and AI systems with usage-based pricing.",
                },
                {
                  title: "Education & training",
                  description:
                    "Courses, bootcamps and workshops with installment options.",
                },
                {
                  title: "Community & kits",
                  description: "Membership access and downloadable resources.",
                },
                {
                  title: "Business audit",
                  description: "Strategy sessions, operations & compliance audits.",
                },
              ]}
            />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 pt-16 lg:pt-24">
        <div className="container">
          <h2 className="heading-md text-center mb-12">Who we serve</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {[
              "Small businesses",
              "SMEs",
              "Startups",
              "Students & career switchers",
              "Marketing agencies",
              "Enterprises",
            ].map((a) => (
              <div key={a} className="p-4 rounded-xl border border-white/10 bg-white/5 text-sm font-medium text-7g-400">
                {a}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
