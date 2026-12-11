"use client";

import { useState, type FormEvent } from "react";
import { ArrowUp, Check, Copy, Download, Mail } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export function Footer() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name || "Recruiter"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${PORTFOLIO_PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      {/* Minimalist CONTACT Section (Tomasz Gajda style) */}
      <section
        id="contact"
        className="bg-[#E5E5E5] px-6 py-20 text-black sm:px-10 sm:py-24"
      >
        <div className="mx-auto max-w-xl text-center">
          <h2 className="tg-boxed-title">CONTACT</h2>

          <p className="mt-6 text-xs leading-relaxed text-[#333333] sm:text-sm">
            {PORTFOLIO_PROFILE.status} · {PORTFOLIO_PROFILE.location}. Reach
            out directly for network engineering internships, infrastructure
            roles, or technical collaborations.
          </p>

          <div
            aria-hidden="true"
            className="my-8 flex items-center justify-center gap-3 text-black/80"
          >
            <span className="h-[2px] w-12 bg-black" />
            <span className="font-mono text-xs font-bold tracking-widest">
              \\V/
            </span>
            <span className="h-[2px] w-12 bg-black" />
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6 text-left">
            <div>
              <label htmlFor="contact-name" className="sr-only">
                Enter your name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="ENTER YOUR NAME*"
                className="w-full border-b-[3px] border-l-[3px] border-black bg-transparent px-3 py-2.5 font-[family-name:var(--font-montserrat)] text-xs font-semibold tracking-wider text-black placeholder:text-[#666666] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="sr-only">
                Enter your email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ENTER YOUR EMAIL*"
                className="w-full border-b-[3px] border-l-[3px] border-black bg-transparent px-3 py-2.5 font-[family-name:var(--font-montserrat)] text-xs font-semibold tracking-wider text-black placeholder:text-[#666666] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="sr-only">
                Your message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="YOUR MESSAGE*"
                className="w-full resize-none border-b-[3px] border-l-[3px] border-black bg-transparent px-3 py-2.5 font-[family-name:var(--font-montserrat)] text-xs font-semibold tracking-wider text-black placeholder:text-[#666666] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5 pt-2">
              <button type="submit" className="tg-bar-btn">
                SUBMIT
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="tg-bar-btn"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    COPIED!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    COPY EMAIL
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Dark Minimalist Footer (Tomasz Gajda style) */}
      <footer className="bg-[#1A1A1A] px-6 py-12 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <a
            href="#top"
            className="inline-flex flex-col items-center gap-1.5 font-[family-name:var(--font-montserrat)] text-[11px] font-bold uppercase tracking-[0.25em] text-white transition-opacity hover:opacity-75"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            BACK TO TOP
          </a>

          <div className="mt-7 flex items-center justify-center gap-6">
            <a
              href={PORTFOLIO_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-white transition-opacity hover:opacity-70"
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
            <a
              href={PORTFOLIO_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-white transition-opacity hover:opacity-70"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${PORTFOLIO_PROFILE.email}`}
              aria-label="Email Mazen"
              className="text-white transition-opacity hover:opacity-70"
            >
              <Mail className="h-5 w-5" />
            </a>
            <a
              href={PORTFOLIO_PROFILE.cvPath}
              download="Mazen_Altelbany_CV.pdf"
              aria-label="Download CV PDF"
              className="text-white transition-opacity hover:opacity-70"
            >
              <Download className="h-5 w-5" />
            </a>
          </div>

          <p className="mt-7 text-xs text-[#999999]">
            @2026{" "}
            <span className="font-semibold text-white">
              {PORTFOLIO_PROFILE.name}
            </span>{" "}
            · Deployed on Vercel Edge Network
          </p>
        </div>
      </footer>
    </>
  );
}
