"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Check,
  Copy,
  Download,
  MapPin,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_PROFILE.email}`;
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-slate-800/70 bg-engineering-grid">
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_290px] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="max-w-3xl"
          >
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {PORTFOLIO_PROFILE.status}
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-[#0c1018] px-3 py-1 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              {PORTFOLIO_PROFILE.location}
            </span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
            {PORTFOLIO_PROFILE.name}
          </h1>

          <p className="mt-4 font-mono text-sm leading-relaxed text-cyan-400 sm:text-base">
            {PORTFOLIO_PROFILE.headline}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {PORTFOLIO_PROFILE.objective}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={PORTFOLIO_PROFILE.cvPath}
              download="Mazen_Altelbany_CV.pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:bg-cyan-400"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV (PDF)
            </a>

            <a
              href="#case-studies"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0c1018] px-5 py-3 text-sm font-semibold text-slate-100 transition-all hover:border-cyan-500/50 hover:text-cyan-300"
            >
              Explore Case Studies
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm font-medium text-slate-200 transition-all hover:border-slate-600 hover:bg-slate-800"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-300">Email Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href={PORTFOLIO_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mazen Altelbany on GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-[#0c1018] text-slate-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={PORTFOLIO_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mazen Altelbany on LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-[#0c1018] text-slate-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Accessible live region for toast confirmation */}
          <div className="sr-only" role="status" aria-live="polite">
            {copied ? `Copied ${PORTFOLIO_PROFILE.email} to clipboard.` : ""}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
          className="mx-auto w-56 sm:w-64 lg:mx-0 lg:w-full"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#0c1018] shadow-2xl shadow-cyan-500/10 ring-1 ring-slate-800/80">
            <Image
              src={PORTFOLIO_PROFILE.avatarPath}
              alt={PORTFOLIO_PROFILE.name}
              fill
              priority
              sizes="(max-width: 1024px) 256px, 290px"
              className="object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#07090e]/90 via-[#07090e]/40 to-transparent"
            />
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-lg border border-slate-700/60 bg-[#07090e]/80 px-3 py-1.5 backdrop-blur-md">
              <span className="font-mono text-[11px] font-semibold text-slate-200">
                GUC · Cairo, Egypt
              </span>
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
            </div>
          </div>
        </motion.div>
        </div>

        {/* Key Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: "easeOut" }}
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
        >
          {PORTFOLIO_PROFILE.heroMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-slate-800/80 bg-[#0c1018]/90 p-4 backdrop-blur-sm"
            >
              <div className="font-mono text-xl font-bold text-slate-50 sm:text-2xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                {metric.label}
              </div>
              <div className="mt-0.5 text-xs text-slate-400">{metric.detail}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
