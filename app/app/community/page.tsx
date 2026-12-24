import Link from "next/link";
import { SectionTitle, Button } from "../components/ui";

export default function CommunityPage() {
  return (
    <div className="section">
      <SectionTitle
        title="Community"
        description="Join a practitioner network with mentorship, events, kit discounts and job board access."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-24 lg:mb-32">
        {[
          {
            name: "Basic (Student)",
            price: "₦2,500",
            period: "/month",
            desc: "Community access, resource library, roadmaps, peer support.",
            features: ["Resource library", "Learning roadmaps", "Peer support", "7-day trial"],
          },
          {
            name: "Pro (Practitioner)",
            price: "₦7,500",
            period: "/month",
            desc: "All Basic + mentorship, members-only events, kit discounts, job board.",
            features: ["Mentorship access", "Members-only events", "20% kit discounts", "Job board"],
            featured: true,
          },
          {
            name: "Enterprise (Team)",
            price: "₦25,000",
            period: "/month",
            desc: "All Pro + team seats, admin dashboard, corporate training discounts.",
            features: ["Team seats", "Admin dashboard", "Corporate training discounts", "Private channel"],
          },
        ].map((tier, i) => (
          <div key={i} className={`card-hover p-8 hover:border-neon/50 hover:bg-surface/90 flex flex-col ${tier.featured ? "border-neon bg-neon-bg relative ring-1 ring-neon" : "border-white/10 bg-black/20"}`}>
            <h3 className="heading-md mb-2">{tier.name}</h3>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-4xl font-bold text-white">{tier.price}</span>
              <span className="text-7g-500">{tier.period}</span>
            </div>
            <p className="text-7g-400 text-sm leading-relaxed mb-6">{tier.desc}</p>
            <ul className="space-y-3 mb-8 flex-1">
              {tier.features.map((f, j) => (
                <li key={j} className="flex items-start gap-2 text-sm text-7g-400">
                  <span className="text-neon font-bold">✓</span> {f}
                </li>
              ))}
            </ul>
            <Button asChild href="/pricing">
              Join {tier.name}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
