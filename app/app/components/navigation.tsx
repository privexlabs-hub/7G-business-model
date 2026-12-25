"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Solutions", href: "/solutions" },
  { name: "7G Engineering", href: "/7g-engineering" },
  { name: "Education", href: "/education" },
  { name: "Community", href: "/community" },
  { name: "Pricing", href: "/pricing" },
  { name: "How We Work", href: "/how-we-work" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Resources", href: "/resources" },
  { name: "Ownership", href: "/ownership" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-lg">
      <div className="container">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-neon to-accent-purple flex items-center justify-center text-black font-bold text-lg tracking-widest uppercase shadow-neon">7G</span>
            <span className="font-bold text-xl tracking-tight text-white gradient-text">7G</span>
          </Link>

          <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-7g-300">
            {links.map((l) => (
              <Link
                key={l.name}
                href={l.href}
                className="transition-colors hover:text-neon"
              >
                {l.name}
              </Link>
            ))}
            <Link href="/pricing" className="ml-4 btn-primary">
              Get an Estimate
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <button
              className="btn-ghost hidden lg:inline-flex"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? "Close menu" : "Menu"}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`lg:hidden border-t border-white/10 bg-black/60 mt-2 ${open ? "max-height-[500px] opacity-100 mt-6 pb-8" : "max-h-0 opacity-0 overflow-hidden transition-all duration-300"}`}
        >
          <div className="flex flex-col gap-1 py-4">
            {links.map((l) => (
              <Link
                key={l.name}
                href={l.href}
                className="px-4 py-3 block rounded-xl text-7g-300 transition-colors hover:bg-white/5 hover:text-neon"
                onClick={() => setOpen(false)}
              >
                {l.name}
              </Link>
            ))}
            <div className="px-4 py-6">
              <Link href="/pricing" className="w-full btn-primary">
                Get an Estimate
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black pt-16 lg:pt-24">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-16">
          <div className="col-span-2 md:col-span-1">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-neon to-accent-purple flex items-center justify-center text-black font-bold text-lg tracking-widest uppercase inline-block mb-3 shadow-neon">7G</span>
            <span className="font-bold text-xl tracking-tight text-white gradient-text">7G</span>
            <p className="mt-3 text-sm text-7g-300 max-w-xs leading-relaxed">
              Preparing businesses and engineers for the post-6G era. Terahertz,
              quantum-secured, AI-native — transparent pricing, honest recurring
              costs, and education you can trust.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-white tracking-uppercase mb-6">Build</h4>
            <ul className="space-y-2 text-sm text-7g-300">
              <li><a href="/services" className="hover:text-neon transition-colors">Website Development</a></li>
              <li><a href="/services" className="hover:text-neon transition-colors">Custom Software</a></li>
              <li><a href="/7g-engineering" className="hover:text-neon transition-colors">7G Engineering</a></li>
              <li><a href="/services" className="hover:text-neon transition-colors">Automation</a></li>
              <li><a href="/services" className="hover:text-neon transition-colors">Infrastructure</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-white tracking-uppercase mb-6">Learn</h4>
            <ul className="space-y-2 text-sm text-7g-300">
              <li><a href="/education" className="hover:text-neon transition-colors">Courses & Bootcamps</a></li>
              <li><a href="/education" className="hover:text-neon transition-colors">Workshops & Masterclasses</a></li>
              <li><a href="/education" className="hover:text-neon transition-colors">Corporate Training</a></li>
              <li><a href="/education" className="hover:text-neon transition-colors">Kits & Resources</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-white tracking-uppercase mb-6">Company</h4>
            <ul className="space-y-2 text-sm text-7g-300">
              <li><a href="/about" className="hover:text-neon transition-colors">About</a></li>
              <li><a href="/how-we-work" className="hover:text-neon transition-colors">How We Work</a></li>
              <li><a href="/resources" className="hover:text-neon transition-colors">Resources</a></li>
              <li><a href="/ownership" className="hover:text-neon transition-colors">Digital Asset Ownership</a></li>
              <li><a href="/contact" className="hover:text-neon transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-7g-500">
          <p>7G. Build 7G-ready systems. Learn post-6G engineering.</p>
          <p>All estimates are estimates, not guaranteed quotations.</p>
        </div>
      </div>
    </footer>
  );
}
