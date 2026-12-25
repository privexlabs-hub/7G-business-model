import Link from "next/link";
import { SectionTitle, FeatureGrid, Button } from "@/components/ui";

export default function TrustPage() {
  return (
    <div className="section">
      <SectionTitle
        title="Trust, Credentials & Recovery"
        description="Trust is not assumed — it's established through written contracts, technical controls and documented recovery procedures."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24 lg:mb-32">
        <div className="space-y-6">
          <div className="card p-7">
            <h4 className="heading-md mb-4">Trust Model</h4>
            <ul className="space-y-4 text-7g-400 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-neon font-bold">✓</span>
                Written contracts defining ownership, access and liability
              </li>
              <li className="flex items-start gap-3">
                <span className="text-neon font-bold">✓</span>
                MFA, least privilege and audit logs
              </li>
              <li className="flex items-start gap-3">
                <span className="text-neon font-bold">✓</span>
                Transparent pricing — no hidden fees
              </li>
              <li className="flex items-start gap-3">
                <span className="text-neon font-bold">✓</span>
                Documented handover and recovery procedures
              </li>
              <li className="flex items-start gap-3">
                <span className="text-neon font-bold">✓</span>
                Client-owned assets at all times
              </li>
            </ul>
          </div>
          <div className="card p-7">
            <h4 className="heading-md mb-4">Credential Lifecycle</h4>
            <table className="table w-full text-sm">
              <thead>
                <tr>
                  <th className="thead">Stage</th>
                  <th className="thead">Action</th>
                  <th className="thead">Responsible</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-white/10">
                  <td className="py-2 font-medium text-white">Creation</td>
                  <td className="py-2 text-7g-400">Client creates account with business email</td>
                  <td className="py-2 text-7g-400">Client</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-2 font-medium text-white">Storage</td>
                  <td className="py-2 text-7g-400">Client saves in password manager</td>
                  <td className="py-2 text-7g-400">Client</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-2 font-medium text-white">Sharing</td>
                  <td className="py-2 text-7g-400">Scoped access via password manager vault</td>
                  <td className="py-2 text-7g-400">Client</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-2 font-medium text-white">Revocation</td>
                  <td className="py-2 text-7g-400">Client removes access at contract end</td>
                  <td className="py-2 text-7g-400">Client</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-2 font-medium text-white">Recovery</td>
                  <td className="py-2 text-7g-400">Client uses recovery codes</td>
                  <td className="py-2 text-7g-400">Client</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="space-y-6">
          <div className="card p-7">
            <h4 className="heading-md mb-4">Recovery Pack (at handover)</h4>
            <p className="text-7g-400 text-sm leading-relaxed mb-4">
              Every client receives a Recovery Pack containing:
            </p>
            <ul className="space-y-3 text-7g-400 text-sm list-disc list-inside">
              <li>List of all accounts created and where they live</li>
              <li>Instructions for recovering each account</li>
              <li>Contact information for each provider's support</li>
              <li>Steps to revoke 7G access</li>
            </ul>
          </div>
          <div className="card p-7 border-l-4 border-neon bg-neon-bg/20">
            <h4 className="heading-md mb-4">If 7G Becomes Unavailable</h4>
            <p className="text-7g-400 text-sm leading-relaxed">
              Because you own your assets, you can continue without us:
            </p>
            <ul className="space-y-3 text-7g-400 text-sm list-disc list-inside">
              <li>Source code remains in your GitHub account</li>
              <li>Infrastructure remains in your cloud accounts (Model A)</li>
              <li>Domains remain registered to you</li>
              <li>You hire any developer to continue work</li>
              <li>No license or access from 7G is required to run what we built</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24 lg:mb-32">
        {[
          { label: "You own", value: "The domain", sub: "Registered in your name" },
          { label: "You own", value: "The code", sub: "Your GitHub repository" },
          { label: "You own", value: "Infrastructure", sub: "Your cloud account" },
          { label: "You own", value: "Payments", sub: "Your merchant account" },
        ].map((s, i) => (
          <div key={i} className="card-hover p-6 text-center">
            <div className="text-3xl font-bold text-white mb-1">{s.value}</div>
            <div className="text-xs text-7g-500">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="mt-24 lg:mt-32 text-center">
        <Button asChild href="/ownership/handover">
          View Handover & Recovery Process
        </Button>
      </div>
    </div>
  );
}
