"use client";

import { useState } from "react";
import { Download, Menu, Terminal, X } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Case Studies", href: "#case-studies" },
  { label: "Certifications", href: "#certifications" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#07090e]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-100 transition-colors hover:text-cyan-400"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-mono text-xs sm:text-sm">
            mazen.altelbany<span className="text-cyan-400">_</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-cyan-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={PORTFOLIO_PROFILE.cvPath}
            download="Mazen_Altelbany_CV.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-300 transition-all hover:border-cyan-400 hover:bg-cyan-500/20"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download CV
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-300 transition-colors hover:text-white md:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-[#0c1018] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/60 hover:text-cyan-400"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PORTFOLIO_PROFILE.cvPath}
              download="Mazen_Altelbany_CV.pdf"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-300"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV (PDF)
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
