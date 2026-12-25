import Link from "next/link";
import { SectionTitle, Button } from "@/components/ui";

export default function PricingPage() {
  return (
    <div className="section">
      <SectionTitle
        title="Asset Management Pricing"
        description="7G separates infrastructure costs from service fees. You always pay provider invoices directly — or are recharged at cost plus markup under Model B."
      />

      <SectionTitle title="Fee Categories" />
      <div className="card p-7 mb-24 lg:mb-32 overflow-x-auto">
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th className="thead">Fee Type</th>
              <th className="thead">What It Covers</th>
              <th className="thead">Charged To</th>
              <th className="thead">Frequency</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-white">Advisory / onboarding</td>
              <td className="py-2 text-7g-400">Domain selection, setup guidance, KYC support</td>
              <td className="py-2 text-7g-400">Client / student</td>
              <td className="py-2 text-7g-400">One-time</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-white">Infrastructure setup</td>
              <td className="py-2 text-7g-400">DNS, SSL, hosting, CI/CD, backups</td>
              <td className="py-2 text-7g-400">Client</td>
              <td className="py-2 text-7g-400">One-time</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-white">Management fee (Model B)</td>
              <td className="py-2 text-7g-400">Operating infrastructure, monitoring, security</td>
              <td className="py-2 text-7g-400">Client</td>
              <td className="py-2 text-7g-400">Monthly</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-white">Maintenance retainer</td>
              <td className="py-2 text-7g-400">Bug fixes, security scanning, dependency updates</td>
              <td className="py-2 text-7g-400">Client</td>
              <td className="py-2 text-7g-400">Monthly</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-white">Access audit</td>
              <td className="py-2 text-7g-400">Quarterly access review, asset register update</td>
              <td className="py-2 text-7g-400">Client</td>
              <td className="py-2 text-7g-400">Quarterly</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-white">Handover / migration</td>
              <td className="py-2 text-7g-400">Moving to new developer or provider</td>
              <td className="py-2 text-7g-400">Client</td>
              <td className="py-2 text-7g-400">One-time</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-white">Recovery assistance</td>
              <td className="py-2 text-7g-400">Regaining control after developer disappearance</td>
              <td className="py-2 text-7g-400">Client</td>
              <td className="py-2 text-7g-400">Hourly / per incident</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-white">Kit / template / tutorial access</td>
              <td className="py-2 text-7g-400">One-time code access (repo invite or download)</td>
              <td className="py-2 text-7g-400">Student / buyer</td>
              <td className="py-2 text-7g-400">One-time</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-white">Community subscription</td>
              <td className="py-2 text-7g-400">Monthly / annual membership (Basic / Pro / Enterprise)</td>
              <td className="py-2 text-7g-400">Member</td>
              <td className="py-2 text-7g-400">Recurring</td>
            </tr>
          </tbody>
        </table>
      </div>

      <SectionTitle title="Infrastructure Pass-Through" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24 lg:mb-32">
        <div className="card-hover p-7">
          <h4 className="heading-md mb-4">Model A: Client-owned</h4>
          <p className="text-7g-400 text-sm leading-relaxed mb-4">
            You pay provider invoices directly (AWS, Vercel, GitHub, Paystack,
            domain registrar). 7G's pass-through charge is ₦0.
          </p>
          <div className="flex items-start gap-2 text-7g-400 text-sm mb-4">
            <span className="text-neon font-bold">✓</span>
            No markup on infrastructure
          </div>
          <div className="flex items-start gap-2 text-7g-400 text-sm">
            <span className="text-neon font-bold">✓</span>
            Full transparency — you see every bill
          </div>
        </div>
        <div className="card-hover p-7 border-l-4 border-neon bg-neon-bg/20">
          <h4 className="heading-md mb-4">Model B: 7G-managed</h4>
          <p className="text-7g-400 text-sm leading-relaxed mb-4">
            7G pays provider invoices and recharges you at cost plus an agreed
            markup percentage — disclosed in writing before signing.
          </p>
          <div className="flex items-start gap-2 text-7g-400 text-sm mb-4">
            <span className="text-neon font-bold">✓</span>
            We operate; you pay at cost + markup
          </div>
          <div className="flex items-start gap-2 text-7g-400 text-sm">
            <span className="text-neon font-bold">✓</span>
            Markup percentage disclosed in contract
          </div>
        </div>
      </div>

      <SectionTitle title="Bundled With Existing Services" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-24 lg:mb-32">
        {[
          {
            title: "Website Development",
            desc: "Includes domain/DNS setup advisory, SSL, hosting selection.",
          },
          {
            title: "Custom Software",
            desc: "Includes repository setup, deployment pipeline, environment config.",
          },
          {
            title: "AI Engineering",
            desc: "Includes model API key management, usage monitoring.",
          },
          {
            title: "Automation",
            desc: "Includes n8n / Make / Zapier account ownership advice.",
          },
          {
            title: "Education",
            desc: "Student accounts owned by students; 7G never owns student data.",
          },
          {
            title: "Community",
            desc: "Member accounts owned by members; 7G operates platform.",
          },
          {
            title: "Kits & Resources",
            desc: "One-time code access via GitHub invite or download.",
          },
        ].map((s, i) => (
          <div key={i} className="card-hover p-6">
            <h4 className="heading-md mb-2">{s.title}</h4>
            <p className="text-7g-400 text-sm">{s.desc}</p>
          </div>
        ))}
      </div>

      <SectionTitle title="What's NOT Charged Separately" />
      <div className="card p-7 mb-24 lg:mb-32">
        <ul className="space-y-3 text-7g-400 text-sm list-disc list-inside">
          <li>Provider invoices (AWS, Vercel, GitHub, Paystack) — you pay these directly</li>
          <li>Domain renewal — you pay the registrar</li>
          <li>SSL (Let's Encrypt free) — no charge; paid SSL is pass-through</li>
          <li>Backup storage — you pay provider or are recharged at cost</li>
          <li>Course materials download — included in enrolment fee</li>
        </ul>
      </div>

      <div className="mt-24 lg:mt-32 text-center">
        <Button asChild href="/contact">
          Discuss Ownership & Pricing
        </Button>
      </div>
    </div>
  );
}
