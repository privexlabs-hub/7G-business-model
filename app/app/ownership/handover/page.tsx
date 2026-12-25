import Link from "next/link";
import { SectionTitle, FeatureGrid, Button } from "@/components/ui";

export default function HandoverPage() {
  return (
    <div className="section">
      <SectionTitle
        title="Handover & Recovery"
        description="When a project ends — or if we ever become unavailable — you can take everything with you within 14 days."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24 lg:mb-32">
        <div className="card-hover p-7">
          <div className="w-12 h-12 rounded-xl bg-neon-bg flex items-center justify-center text-neon font-bold mb-4 shadow-neon">📦</div>
          <h3 className="heading-md mb-3">Full Handover Package</h3>
          <p className="text-7g-400 text-sm leading-relaxed">
            Delivered within 14 days of contract end, termination or your request to move to another developer.
          </p>
        </div>
        <div className="card-hover p-7">
          <div className="w-12 h-12 rounded-xl bg-neon-bg flex items-center justify-center text-neon font-bold mb-4 shadow-neon">🔐</div>
          <h3 className="heading-md mb-3">Secure Credential Transfer</h3>
          <p className="text-7g-400 text-sm leading-relaxed">
            No live credentials in email or WhatsApp. You rotate credentials; we verify; we revoke access.
          </p>
        </div>
        <div className="card-hover p-7">
          <div className="w-12 h-12 rounded-xl bg-neon-bg flex items-center justify-center text-neon font-bold mb-4 shadow-neon">🆘</div>
          <h3 className="heading-md mb-3">Bus Factor Protection</h3>
          <p className="text-7g-400 text-sm leading-relaxed">
            If 7G becomes unavailable, you use your recovery codes to log in, remove us, and hire a new developer.
          </p>
        </div>
      </div>

      <SectionTitle title="What's in the Handover Package" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-24 lg:mb-32">
        {[
          "Source code repository (with commit history)",
          "Database schema and migrations",
          "API documentation (endpoints, auth, examples)",
          "Environment template (.env.example — no secrets)",
          "Deployment guide and setup instructions",
          "Testing documentation",
          "Technical architecture and tech stack",
          "User manual and admin manual",
          "Infrastructure inventory (domains, servers, SSL)",
          "Backup and restoration instructions",
          "Dependency inventory and licences",
          "Model & dataset docs (AI projects)",
        ].map((item, i) => (
          <div key={i} className="card-hover p-5">
            <span className="text-neon font-bold">✓</span> {item}
          </div>
        ))}
      </div>

      <SectionTitle title="Student Code Handover" />
      <div className="card p-7 mb-24 lg:mb-32">
        <p className="text-7g-400 text-sm leading-relaxed mb-4">
          If you're a student who purchased a kit, template, tutorial, or
          enrolled in a bootcamp/career track:
        </p>
        <ul className="space-y-3 text-7g-400 text-sm list-disc list-inside mb-4">
          <li>GitHub repository invitation remains active (one-time purchase) or expires with your subscription (community tier)</li>
          <li>ZIP download available as an alternative to GitHub access</li>
          <li>You receive a licence to use, modify and deploy the code</li>
          <li>7G retains IP of the original kit/template/tutorial</li>
          <li>No ongoing obligation — 7G isn't required to update purchased code without a maintenance agreement</li>
        </ul>
      </div>

      <SectionTitle title="Migration Path (Changing Framework/Provider)" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24 lg:mb-32">
        <div className="space-y-4">
          <h4 className="heading-md mb-4">Steps</h4>
          <ol className="list-decimal list-inside space-y-3 text-7g-400 text-sm">
            <li>Export data from current database (SQL dump, CSV, JSON)</li>
            <li>Export source code from repository</li>
            <li>Export media/assets from object storage</li>
            <li>New developer builds on new stack using exported data</li>
            <li>Point domain to new hosting</li>
            <li>Keep old hosting running 30 days as read-only fallback</li>
            <li>Cancel old hosting after migration is verified</li>
          </ol>
        </div>
        <div className="card p-7">
          <h4 className="heading-md mb-4">Export Formats</h4>
          <ul className="space-y-2 text-7g-400 text-sm list-disc list-inside">
            <li><strong>Users/records:</strong> CSV, JSON or SQL dump</li>
            <li><strong>Files/media:</strong> Original files from object storage</li>
            <li><strong>Emails:</strong> IMAP export (provider dependent)</li>
            <li><strong>Analytics:</strong> CSV from analytics platform</li>
            <li><strong>Subscriptions:</strong> CSV from payment gateway</li>
            <li><strong>Course materials:</strong> ZIP/PDF download</li>
          </ul>
        </div>
      </div>

      <div className="mt-24 lg:mt-32 text-center">
        <Button asChild href="/ownership/audit">
          Learn How to Audit Your Digital Assets
        </Button>
      </div>
    </div>
  );
}
