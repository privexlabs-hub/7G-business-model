"use client";

import { useState } from "react";
import { SectionTitle, Button } from "../components/ui";

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    setSubmitting(false);
    setSent(true);
  };

  return (
    <div className="section">
      <div className="container">
        {sent ? (
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-neon bg-opacity-10 text-neon mb-6 mx-auto shadow-neon">
              ✓
            </div>
            <h2 className="heading-lg mb-4">Message sent</h2>
            <p className="text-7g-400 mb-8">
              Thank you. We'll respond within 1–2 business days.
            </p>
            <Button asChild href="/">
              Back to home
            </Button>
          </div>
        ) : (
          <>
            <SectionTitle
              title="Get in touch"
              description="Discuss your project, enrol in a course, or ask about pricing."
            />
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="label">Full name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="input"
                    placeholder="e.g. Adeola Okafor"
                  />
                </div>
                <div>
                  <label className="label">Work email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="input"
                    placeholder="adeola@company.com"
                  />
                </div>
                <div>
                  <label className="label">Organisation</label>
                  <input
                    name="organisation"
                    className="input"
                    placeholder="e.g. Lagos Retail Ltd"
                  />
                </div>
                <div>
                  <label className="label">Interest</label>
                  <select name="interest" className="input">
                    <option>Website development</option>
                    <option>Custom software</option>
                    <option>AI engineering</option>
                    <option>Workflow automation</option>
                    <option>Infrastructure & managed services</option>
                    <option>Education & training</option>
                    <option>Community membership</option>
                    <option>Business audit</option>
                    <option>Not sure — need advice</option>
                  </select>
                </div>
                <div>
                  <label className="label">Message</label>
                  <textarea
                    name="message"
                    rows={5}
                    className="input"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <Button type="submit" className="w-full" disabled={submitting}>
                  {submitting ? "Sending…" : "Send message"}
                </Button>
              </form>
              <div className="space-y-8">
                <div className="card p-7">
                  <h3 className="heading-md mb-4">Other ways to reach us</h3>
                  <p className="text-7g-400 text-sm mb-4">
                    We're based in Nigeria and serve clients across Africa and
                    internationally.
                  </p>
                  <ul className="space-y-4 text-7g-400 text-sm">
                    <li className="flex items-start gap-3">
                      <span className="text-neon font-bold">✉</span>
                      hello@7g.example
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-neon font-bold">📍</span>
                      Lagos, Nigeria
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-neon font-bold">🌐</span>
                      NGN & USD billing supported
                    </li>
                  </ul>
                </div>
                <div className="card p-7 border-l-4 border-neon bg-neon-bg/20">
                  <h3 className="heading-md mb-4">Get an estimate</h3>
                  <p className="text-7g-400 text-sm mb-4">
                    Use the pricing engine to configure your project or course,
                    then submit an enquiry — no registration required.
                  </p>
                  <Button asChild href="/pricing">
                    Open the pricing engine
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
