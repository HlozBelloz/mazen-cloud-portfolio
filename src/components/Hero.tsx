"use client";

import { useState } from "react";
import Image from "next/image";
import { AtSign, Check, Download, Menu, X } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

const NAV_LINKS = [
  { label: "About me", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Portfolio", href: "#case-studies" },
];

export function Hero() {
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    <div id="top">
      {/* Diagonal Split Hero */}
      <section className="relative overflow-hidden bg-[#D7D7D7]">
        {/* Right Black Diagonal Half (Desktop) */}
        <div
          aria-hidden="true"
          className="tg-diagonal-black pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] bg-black lg:block"
        />

        {/* Integrated Top Navbar */}
        <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-6 py-7 sm:px-10">
          <a
            href="#top"
            aria-label="Mazen Altelbany Home"
            className="flex h-10 w-10 items-center justify-center border-[3px] border-black font-[family-name:var(--font-montserrat)] text-sm font-extrabold tracking-tighter text-black transition-transform hover:scale-105"
          >
            MA
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-[family-name:var(--font-montserrat)] text-sm font-semibold text-white transition-opacity hover:opacity-75"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full bg-white px-5 py-2.5 font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-wider text-black transition-transform hover:scale-105"
            >
              CONTACT ME
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-md border-2 border-black p-2 text-black lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </header>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="relative z-30 border-y border-black/15 bg-black px-6 py-5 text-white lg:hidden">
            <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-[family-name:var(--font-montserrat)] text-sm font-semibold uppercase tracking-wider text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-1 inline-flex w-fit rounded-full bg-white px-5 py-2 font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-wider text-black"
              >
                CONTACT ME
              </a>
            </nav>
          </div>
        )}

        {/* Hero Main Content */}
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-8 sm:px-10 lg:min-h-[640px] lg:grid-cols-12 lg:pb-0 lg:pt-0">
          {/* Left Column (Light Gray Side) */}
          <div className="lg:col-span-6 lg:pb-16">
            <p className="font-[family-name:var(--font-raleway)] text-xl font-bold text-black sm:text-2xl">
              Hi, I am
            </p>
            <h1 className="mt-4 font-[family-name:var(--font-raleway)] text-4xl font-extrabold tracking-tight text-black sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              {PORTFOLIO_PROFILE.shortName}
            </h1>
            <p className="mt-2 font-[family-name:var(--font-raleway)] text-sm font-bold text-[#6E6E6E] sm:text-base">
              Network &amp; Systems Engineer / GUC · 3× CCNA
            </p>

            {/* Signature Square Icon Buttons */}
            <div className="mt-10 flex items-center gap-5">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copied ? "Email Copied!" : "Copy Email"}
                title={`Copy ${PORTFOLIO_PROFILE.email}`}
                className="flex h-12 w-12 items-center justify-center bg-[#C4C4C4] text-black shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition-all hover:-translate-y-0.5 hover:bg-black hover:text-white"
              >
                {copied ? (
                  <Check className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                ) : (
                  <AtSign className="h-5 w-5" aria-hidden="true" />
                )}
              </button>

              <a
                href={PORTFOLIO_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mazen Altelbany on GitHub"
                className="flex h-12 w-12 items-center justify-center bg-[#C4C4C4] text-black shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition-all hover:-translate-y-0.5 hover:bg-black hover:text-white"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>

              <a
                href={PORTFOLIO_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mazen Altelbany on LinkedIn"
                className="flex h-12 w-12 items-center justify-center bg-[#C4C4C4] text-black shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition-all hover:-translate-y-0.5 hover:bg-black hover:text-white"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
            </div>

            {copied && (
              <p
                role="status"
                aria-live="polite"
                className="mt-3 font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-wider text-black"
              >
                Email Copied: {PORTFOLIO_PROFILE.email}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={PORTFOLIO_PROFILE.cvPath}
                download="Mazen_Altelbany_CV.pdf"
                className="tg-bar-btn"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download CV
              </a>
              <span className="font-[family-name:var(--font-montserrat)] text-[11px] font-semibold uppercase tracking-widest text-[#555555]">
                {PORTFOLIO_PROFILE.status}
              </span>
            </div>
          </div>

          {/* Right Column (Black Side with Portrait) */}
          <div className="relative flex justify-center lg:col-span-6 lg:justify-end lg:self-end">
            <div className="relative h-[420px] w-full max-w-[380px] overflow-hidden bg-black sm:h-[480px] lg:h-[580px] lg:max-w-[440px]">
              <Image
                src={PORTFOLIO_PROFILE.avatarPath}
                alt={PORTFOLIO_PROFILE.name}
                fill
                priority
                sizes="(max-width: 1024px) 380px, 440px"
                className="object-cover object-top"
              />
              {/* Subtle vignette blending edges into the black panel */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dark Overview Band (Tomasz Gajda "IT BERRIES" style strip) */}
      <section className="relative overflow-hidden bg-[#1D1D1D] px-6 py-12 text-white sm:px-10 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 right-6 select-none font-[family-name:var(--font-montserrat)] text-[180px] font-extrabold leading-none tracking-tighter text-white/[0.04] sm:text-[230px]"
        >
          MA
        </div>

        <div className="relative z-10 mx-auto max-w-6xl">
          <h2 className="font-[family-name:var(--font-montserrat)] text-lg font-bold uppercase tracking-[0.22em] text-white sm:text-xl">
            Network &amp; Infrastructure
          </h2>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-[#D4D4D4]">
            {PORTFOLIO_PROFILE.objective}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href="#case-studies"
              className="tg-bar-btn-light"
            >
              Read More
            </a>
            <a
              href={PORTFOLIO_PROFILE.cvPath}
              download="Mazen_Altelbany_CV.pdf"
              className="tg-bar-btn-light"
            >
              Download CV (PDF)
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
