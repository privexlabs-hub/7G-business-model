import Link from "next/link";
import { SectionTitle, FeatureGrid, Button } from "@/components/ui";

export default function OnboardingPage() {
  return (
    <div className="section">
      <SectionTitle
        title="Client & Student Onboarding"
        description="A step-by-step guide for non-technical owners to set up their digital infrastructure — and safely invite 7G to work on it."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24 lg:mb-32">
        <div>
          <h3 className="heading-md mb-4">For Business Clients</h3>
          <ol className="space-y-6">
            {[
              {
                n: "0",
                title: "Create your business email",
                d: "Use your own domain (e.g., hello@yourcompany.com). Never a personal Gmail. Every other account chains back to this email.",
              },
              {
                n: "1",
                title: "Register your domain",
                d: "Buy it in your name, with your email, on your card. Enable auto-renewal and WHOIS privacy. We never register it for you.",
              },
              {
                n: "2",
                title: "Set up a password manager",
                d: "1Password, Bitwarden or Dashlane. One strong master password. Save every credential here — never share the master password.",
              },
              {
                n: "3",
                title: "Choose your infrastructure model",
                d: "Model A (you own hosting, we configure) or Model B (we manage, recharged at cost + markup). Decide before we start.",
              },
              {
                n: "4",
                title: "Create hosting/cloud account",
                d: "Sign up with your business email, add your card, enable MFA, invite 7G as a developer — not an admin.",
              },
              {
                n: "5",
                title: "Create source code repository",
                d: "GitHub under your email. Invite 7G as a collaborator (write access, not admin). You own the repo.",
              },
              {
                n: "6",
                title: "Set up payment gateway",
                d: "Paystack/Flutterwave in your business name with your KYC. We integrate the API; we never log into your merchant dashboard.",
              },
              {
                n: "7",
                title: "Set up email services",
                d: "Business email (Google Workspace/Microsoft 365) and transactional email (SendGrid/Mailgun/Postmark). We configure DNS.",
              },
              {
                n: "8",
                title: "Invite 7G",
                d: "Send us limited access per the table below. We sign an access agreement: no billing changes, no credential sharing.",
              },
              {
                n: "9",
                title: "Set up recovery access",
                d: "Save MFA recovery codes and registrar recovery emails. We provide a Recovery Pack at handover.",
              },
            ].map((s, i) => (
              <div key={i} className="flex gap-3">
                <span className="w-8 h-8 rounded-full bg-neon flex items-center justify-center text-black font-bold text-xs shadow-neon">
                  {s.n}
                </span>
                <div>
                  <div className="font-semibold text-white">{s.title}</div>
                  <div className="text-7g-400 text-sm">{s.d}</div>
                </div>
              </div>
            ))}
          </ol>
        </div>
        <div className="space-y-6">
          <div className="card p-7">
            <h4 className="heading-md mb-3">Access you grant 7G</h4>
            <table className="table w-full text-sm">
              <thead>
                <tr>
                  <th className="thead">Resource</th>
                  <th className="thead">Access Level</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-white/10">
                  <td className="py-2 font-medium text-white">GitHub repository</td>
                  <td className="py-2 text-7g-400">Collaborator (write)</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-2 font-medium text-white">Hosting (Vercel/AWS/etc.)</td>
                  <td className="py-2 text-7g-400">Member / Developer</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-2 font-medium text-white">Domain / DNS</td>
                  <td className="py-2 text-7g-400">Viewer or temporary editor</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-2 font-medium text-white">Payment gateway</td>
                  <td className="py-2 text-7g-400">None (API keys via vault)</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-2 font-medium text-white">Email / DNS records</td>
                  <td className="py-2 text-7g-400">DNS editor</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="card p-7 border-l-4 border-neon bg-neon-bg/20">
            <h4 className="heading-md mb-3">What not to do</h4>
            <ul className="space-y-3 text-7g-400 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-danger font-bold">✗</span>
                Let us register the domain in our name
              </li>
              <li className="flex items-start gap-2">
                <span className="text-danger font-bold">✗</span>
                Let us create hosting under our corporate account (Model A)
              </li>
              <li className="flex items-start gap-2">
                <span className="text-danger font-bold">✗</span>
                Share your password manager master password
              </li>
              <li className="flex items-start gap-2">
                <span className="text-danger font-bold">✗</span>
                Use SMS-only MFA
              </li>
              <li className="flex items-start gap-2">
                <span className="text-danger font-bold">✗</span>
                Let us be the only admin on GitHub
              </li>
            </ul>
          </div>
        </div>
      </div>

      <SectionTitle title="For Students & Community Members" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-24 lg:mb-32">
        {[
          {
            title: "Bootcamp / Career Track Student",
            desc: "Create your own GitHub account. We invite you to your course project repository. You clone, fork, and keep the code.",
            badge: "Code access included",
          },
          {
            title: "Kit / Template Buyer",
            desc: "One-time purchase. We send a GitHub repo invite or secure download link. The code is yours to use and modify.",
            badge: "One-time access",
          },
          {
            title: "Community Member",
            desc: "Basic: no repo access. Pro: kit discounts (20% off) + repo access per kit purchased. Enterprise: team seats + admin dashboard.",
            badge: "Tiered access",
          },
        ].map((s, i) => (
          <div key={i} className="card-hover p-6">
            <h4 className="heading-md mb-2">{s.title}</h4>
            <p className="text-7g-400 text-sm leading-relaxed mb-3">{s.desc}</p>
            <span className="badge badge-outline">{s.badge}</span>
          </div>
        ))}
      </div>

      <div className="mt-24 lg:mt-32 text-center">
        <Button asChild href="/pricing">
          Get Started with an Estimate
        </Button>
      </div>
    </div>
  );
}
