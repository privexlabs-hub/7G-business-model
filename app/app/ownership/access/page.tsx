import Link from "next/link";
import { SectionTitle, FeatureGrid, Button } from "@/components/ui";

export default function AccessPage() {
  return (
    <div className="section">
      <SectionTitle
        title="Infrastructure Access Framework"
        description="Least-privilege access for every project. 7G receives only what's needed, for only as long as needed — and you can revoke it anytime."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24 lg:mb-32">
        <div className="card-hover p-7">
          <div className="w-12 h-12 rounded-xl bg-neon-bg flex items-center justify-center text-neon font-bold mb-4 shadow-neon">👁️</div>
          <h3 className="heading-md mb-3">Viewer</h3>
          <p className="text-7g-400 text-sm leading-relaxed mb-4">
            Read-only access to logs, dashboards and metrics.
          </p>
          <span className="badge badge-outline text-xs">Contract duration</span>
        </div>
        <div className="card-hover p-7">
          <div className="w-12 h-12 rounded-xl bg-neon-bg flex items-center justify-center text-neon font-bold mb-4 shadow-neon">🔧</div>
          <h3 className="heading-md mb-3">Developer</h3>
          <p className="text-7g-400 text-sm leading-relaxed mb-4">
            Deploy code, configure services, view data. Project phase only.
          </p>
          <span className="badge badge-outline text-xs">Time-boxed</span>
        </div>
        <div className="card-hover p-7">
          <div className="w-12 h-12 rounded-xl bg-neon-bg flex items-center justify-center text-neon font-bold mb-4 shadow-neon">🛡️</div>
          <h3 className="heading-md mb-3">Admin</h3>
          <p className="text-7g-400 text-sm leading-relaxed mb-4">
            Change billing, delete resources, manage users. Exceptional only.
          </p>
          <span className="badge badge-outline text-xs">Written approval</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24 lg:mb-32">
        <div className="space-y-6">
          <div className="card p-7">
            <h4 className="heading-md mb-4">Access Request Process</h4>
            <ol className="list-decimal list-inside space-y-3 text-7g-400 text-sm">
              <li>7G identifies required access (repository, hosting, DNS, API).</li>
              <li>Client invites 7G using their own account — never the reverse.</li>
              <li>Access is logged in the asset register.</li>
              <li>Access expires at project milestone or 90 days, whichever is sooner.</li>
              <li>Quarterly access review removes stale access.</li>
            </ol>
          </div>
          <div className="card p-7">
            <h4 className="heading-md mb-4">Credential Sharing Protocol</h4>
            <p className="text-7g-400 text-sm leading-relaxed mb-4">
              We never send credentials via email, WhatsApp, Slack or plaintext.
            </p>
            <ul className="space-y-3 text-7g-400 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-neon font-bold">✓</span>
                Password manager shared vault for API keys
              </li>
              <li className="flex items-start gap-2">
                <span className="text-neon font-bold">✓</span>
                OAuth / SSO invites for GitHub, Vercel, AWS IAM
              </li>
              <li className="flex items-start gap-2">
                <span className="text-neon font-bold">✓</span>
                Scoped API keys for payment and email providers
              </li>
              <li className="flex items-start gap-2">
                <span className="text-neon font-bold">✓</span>
                Temporary tokens for emergency incident response
              </li>
            </ul>
          </div>
        </div>
        <div className="space-y-6">
          <div className="card p-7">
            <h4 className="heading-md mb-4">Multi-Factor Authentication</h4>
            <ul className="space-y-3 text-7g-400 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-neon font-bold">✓</span>
                All 7G-administered accounts require MFA
              </li>
              <li className="flex items-start gap-2">
                <span className="text-neon font-bold">✓</span>
                Recovery codes stored by the client — never 7G
              </li>
              <li className="flex items-start gap-2">
                <span className="text-neon font-bold">✓</span>
                Authenticator app preferred over SMS
              </li>
              <li className="flex items-start gap-2">
                <span className="text-neon font-bold">✓</span>
                Model B: client receives recovery codes at setup
              </li>
            </ul>
          </div>
          <div className="card p-7 border-l-4 border-neon bg-neon-bg/20">
            <h4 className="heading-md mb-4">Access Revocation</h4>
            <p className="text-7g-400 text-sm leading-relaxed mb-4">
              When a project ends or a developer leaves 7G:
            </p>
            <ul className="space-y-2 text-7g-400 text-sm list-disc list-inside mb-4">
              <li>Client removes 7G from GitHub, hosting, DNS and all accounts.</li>
              <li>7G rotates or revokes any API keys held.</li>
              <li>7G deletes local copies of client code and credentials.</li>
              <li>Revocation is logged with date, time and person.</li>
            </ul>
            <p className="text-7g-500 text-xs">
              Students: 7G does not revoke access to code you paid for except
              for cause and with a proportional refund.
            </p>
          </div>
        </div>
      </div>

      <div className="card p-7 border border-white/10 mb-24 lg:mb-32">
        <h4 className="heading-md mb-4">Access Matrix by Delivery Model</h4>
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th className="thead">Resource</th>
              <th className="thead">Model A (Client-owned)</th>
              <th className="thead">Model B (7G-managed)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-white">Domain registrar</td>
              <td className="py-2 text-7g-400">Client owns; 7G viewer</td>
              <td className="py-2 text-7g-400">7G manages; client viewer</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-white">Cloud / hosting</td>
              <td className="py-2 text-7g-400">Client owns; 7G developer</td>
              <td className="py-2 text-7g-400">7G operates; client billing viewer</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-white">GitHub repo (client project)</td>
              <td className="py-2 text-7g-400">Client owns; 7G collaborator</td>
              <td className="py-2 text-7g-400">7G maintains; client admin</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-white">Payment gateway</td>
              <td className="py-2 text-7g-400">Client owns; 7G no access</td>
              <td className="py-2 text-7g-400">Client owns; 7G no access</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-white">Backups</td>
              <td className="py-2 text-7g-400">Client owns; 7G runs</td>
              <td className="py-2 text-7g-400">7G runs; client restores</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-24 lg:mt-32 text-center">
        <Button asChild href="/ownership/trust">
          Learn About Trust & Recovery
        </Button>
      </div>
    </div>
  );
}
