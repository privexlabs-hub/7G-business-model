import Link from "next/link";
import { SectionTitle } from "../components/ui";

export default function AIEngineeringPage() {
  return (
    <div className="section">
      <SectionTitle
        title="7G Engineering"
        description="Intelligent agents, brand voice, RAG and model development — least-cost architecture first."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          {
            title: "AI Brand Voice Engine",
            desc: "On-brand content assistant trained on your guidelines.",
          },
          {
            title: "AI Support Chatbot",
            desc: "24/7 support from your knowledge base with human escalation.",
          },
          {
            title: "AI Sales Agent",
            desc: "Lead qualification and appointment booking via chat/WhatsApp.",
          },
          {
            title: "WhatsApp AI Agent",
            desc: "AI agent on WhatsApp Business Platform.",
          },
          {
            title: "RAG System",
            desc: "Retrieval-augmented generation over your documents.",
          },
          {
            title: "Model Fine-tuning",
            desc: "Specialist model adaptation when prompting isn't enough.",
          },
        ].map((s, i) => (
          <Link
            key={i}
            href="/services/ai"
            className="card-hover p-8 hover:border-neon/50 hover:bg-surface/90"
          >
            <h3 className="heading-md mb-2">{s.title}</h3>
            <p className="text-7g-400 text-sm leading-relaxed">{s.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
