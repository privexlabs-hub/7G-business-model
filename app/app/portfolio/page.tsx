import Link from "next/link";
import { SectionTitle } from "../components/ui";

export default function PortfolioPage() {
  return (
    <div className="section">
      <SectionTitle
        title="Portfolio"
        description="Representative engagements. No fabricated results — client names withheld where confidentiality applies."
      />
      <p className="text-7g-400 text-sm mb-12 max-w-2xl">
        We don't publish invented case studies or fake client logos. During a
        discovery call we can share relevant, anonymised examples of websites,
        AI agents and custom software we've delivered for Nigerian and African
        clients.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          {
            t: "Business website",
            s: "WordPress site for a professional services firm, with CMS and booking.",
          },
          {
            t: "AI support chatbot",
            s: "RAG-powered support chatbot for an e-commerce store on WhatsApp.",
          },
          {
            t: "Custom CRM",
            s: "Lead and pipeline CRM for a growing sales team, with reporting.",
          },
        ].map((p, i) => (
          <Link
            key={i}
            href="/contact"
            className="card-hover p-8 hover:border-neon/50 hover:bg-surface/90"
          >
            <h3 className="heading-md mb-2">{p.t}</h3>
            <p className="text-7g-400 text-sm">{p.s}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
