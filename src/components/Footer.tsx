"use client";

import { useState } from "react";
import { Check, Copy, Download, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_PROFILE.email}`;
    }
  };

  return (
    <footer className="mt-auto border-t border-slate-800/80 bg-[#06080c]">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center">
        <div>
          <div className="font-mono text-sm font-semibold text-slate-100">
            {PORTFOLIO_PROFILE.name}
          </div>
          <p className="mt-1 text-xs text-slate-400">
            {PORTFOLIO_PROFILE.location} ·{" "}
            <a
              href={`mailto:${PORTFOLIO_PROFILE.universityEmail}`}
              className="hover:text-cyan-400"
            >
              {PORTFOLIO_PROFILE.universityEmail}
            </a>
          </p>
          <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Deployed on Vercel Edge Network · Zero-Downtime Portfolio
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#0c1018] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                Copied {PORTFOLIO_PROFILE.email}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {PORTFOLIO_PROFILE.email}
              </>
            )}
          </button>

          <a
            href={`mailto:${PORTFOLIO_PROFILE.email}`}
            aria-label="Send email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0c1018] text-slate-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
          >
            <Mail className="h-4 w-4" />
          </a>

          <a
            href={PORTFOLIO_PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0c1018] text-slate-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <a
            href={PORTFOLIO_PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0c1018] text-slate-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>

          <a
            href={PORTFOLIO_PROFILE.cvPath}
            download="Mazen_Altelbany_CV.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-400"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            CV (PDF)
          </a>
        </div>
      </div>
    </footer>
  );
}
