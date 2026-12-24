import Link from "next/link";
import { SectionTitle, Button } from "../components/ui";

const STEPS = [
  { n: "1", title: "Enquiry", d: "Submit your project configuration via the pricing engine." },
  { n: "2", title: "Discovery", d: "Paid or complimentary discovery to confirm requirements and feasibility." },
  { n: "3", title: "Proposal", d: "Transparent proposal with one-time and recurring costs, timeline and assumptions." },
  { n: "4", title: "Contract", d: "Signed agreement, deposit, and kickoff." },
  { n: "5", title: "Delivery", d: "Design, development, QA, client acceptance testing." },
  { n: "6", title: "Launch", d: "Production deployment, training, handover and warranty." },
  { n: "7", title: "Grow", d: "Maintenance subscription, support and ongoing improvement." },
];

export default function HowWeWorkPage() {
  return (
    <div className="section">
      <SectionTitle
        title="How we work"
        description="A transparent, milestone-driven delivery process from enquiry to ongoing partnership."
      />
      <div className="space-y-8">
        {STEPS.map((s) => (
          <div key={s.n} className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-2 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-neon flex items-center justify-center text-black font-bold mb-3 shadow-neon">
                {s.n}
              </div>
              <span className="text-xs font-semibold text-7g-500 uppercase tracking-wider">{s.title}</span>
            </div>
            <div className="lg:col-span-10 border-l border-white/10 pl-8">
              <p className="text-7g-400 leading-relaxed">{s.d}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-16 lg:mt-20 text-center">
        <Button asChild href="/pricing">
          Start with an estimate
        </Button>
      </div>
    </div>
  );
}
