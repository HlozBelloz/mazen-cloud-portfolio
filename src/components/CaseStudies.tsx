"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Layers,
  X,
} from "lucide-react";
import {
  ACADEMIC_PROJECTS,
  CASE_STUDY_CATEGORIES,
  FLAGSHIP_CASE_STUDIES,
  type CaseStudy,
  type CaseStudyCategory,
} from "@/data/portfolio";
import {
  HomelabArchitectureDiagram,
  QosLatencyWidget,
} from "./InteractiveWidgets";

export function CaseStudies() {
  const [selectedCategory, setSelectedCategory] =
    useState<CaseStudyCategory>("All");
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);

  const filteredStudies =
    selectedCategory === "All"
      ? FLAGSHIP_CASE_STUDIES
      : FLAGSHIP_CASE_STUDIES.filter((s) => s.category === selectedCategory);

  useEffect(() => {
    if (!activeStudy) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveStudy(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeStudy]);

  return (
    <section
      id="case-studies"
      className="bg-[#1A1A1A] px-6 py-20 text-white sm:px-10 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Centered Boxed PORTFOLIO Title */}
        <div className="text-center">
          <h2 className="tg-boxed-title-light">PORTFOLIO</h2>
        </div>

        {/* Tomasz Gajda Minimalist Filter Bar */}
        <div
          className="mt-12 flex flex-wrap items-center justify-center gap-6 border-b border-white/15 pb-3"
          role="group"
          aria-label="Filter case studies by domain"
        >
          {CASE_STUDY_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isActive}
                className={`relative pb-2 font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-[0.18em] transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-[#888888] hover:text-white"
                }`}
              >
                {category}
                {isActive && (
                  <span className="absolute -bottom-[13px] inset-x-0 h-[2px] bg-white" />
                )}
              </button>
            );
          })}
        </div>

        {/* Flagship Case Studies Grid */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {filteredStudies.map((study) => (
            <motion.article
              key={study.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col justify-between border border-white/15 bg-[#111111] p-6 transition-colors hover:border-white/40"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-[family-name:var(--font-montserrat)] text-[11px] font-bold uppercase tracking-[0.2em] text-[#A3A3A3]">
                    {study.category}
                  </span>
                  <span className="font-mono text-xs text-[#888888]">
                    {study.year}
                  </span>
                </div>

                <h3 className="mt-3 font-[family-name:var(--font-montserrat)] text-xl font-bold text-white">
                  {study.title}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#B3B3B3]">
                  {study.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#D4D4D4]">
                  {study.summary}
                </p>

                {/* Metrics Row */}
                <div className="mt-5 grid grid-cols-3 gap-2.5">
                  {study.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="border border-white/10 bg-[#1A1A1A] px-3 py-2"
                    >
                      <div className="font-mono text-sm font-bold text-white">
                        {m.value}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[#999999]">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Embedded Interactive Widget */}
                {study.interactiveWidget === "qos-latency" && (
                  <div className="mt-5">
                    <QosLatencyWidget />
                  </div>
                )}
                {study.interactiveWidget === "homelab-diagram" && (
                  <div className="mt-5">
                    <HomelabArchitectureDiagram />
                  </div>
                )}

                {/* Tech Stack Badges */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {study.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/15 bg-[#1A1A1A] px-2.5 py-1 font-mono text-[11px] text-[#D4D4D4]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setActiveStudy(study)}
                  className="tg-bar-btn-light"
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  Inspect
                </button>

                {study.liveUrl && (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tg-bar-btn-light"
                  >
                    {study.liveLabel ?? "Live Demo"}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Academic & Extra-Curricular Projects from CV */}
        <div className="mt-16 border-t border-white/15 pt-12">
          <div className="text-center sm:text-left">
            <h3 className="font-[family-name:var(--font-montserrat)] text-sm font-bold uppercase tracking-[0.22em] text-white">
              Academic Engineering &amp; Leadership
            </h3>
            <p className="mt-1 text-xs text-[#999999]">
              Foundational systems, networking, and teaching work from GUC &amp;
              IGCSE Chemistry.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {ACADEMIC_PROJECTS.map((item) => (
              <div
                key={item.id}
                className="border border-white/10 bg-[#111111] p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-[family-name:var(--font-montserrat)] text-sm font-bold text-white">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-xs text-[#A3A3A3]">{item.context}</p>
                  </div>
                  <span className="shrink-0 border border-white/15 px-2 py-0.5 font-mono text-xs text-[#A3A3A3]">
                    {item.year}
                  </span>
                </div>

                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#CCCCCC]">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 bg-white" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-white/10 bg-[#1A1A1A] px-2 py-0.5 font-mono text-[11px] text-[#B3B3B3]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-12 text-center font-[family-name:var(--font-montserrat)] text-xs font-semibold uppercase tracking-[0.2em] text-[#888888]">
          And many more engineering builds on GitHub
        </p>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {activeStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setActiveStudy(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto border-2 border-white/30 bg-[#141414] p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-[0.2em] text-[#A3A3A3]">
                    {activeStudy.category} · {activeStudy.year}
                  </span>
                  <h3
                    id="case-study-modal-title"
                    className="mt-2 font-[family-name:var(--font-montserrat)] text-2xl font-bold text-white"
                  >
                    {activeStudy.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#B3B3B3]">
                    {activeStudy.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveStudy(null)}
                  aria-label="Close case study details"
                  className="border border-white/25 bg-[#1A1A1A] p-2 text-white transition-colors hover:bg-white hover:text-black"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#D4D4D4]">
                <div>
                  <h4 className="font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-wider text-white">
                    Problem Statement
                  </h4>
                  <p className="mt-1.5">{activeStudy.problem}</p>
                </div>

                <div>
                  <h4 className="font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-wider text-white">
                    Engineering Architecture
                  </h4>
                  <p className="mt-1.5">{activeStudy.architecture}</p>
                </div>

                <div>
                  <h4 className="font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-wider text-white">
                    Measured Impact
                  </h4>
                  <p className="mt-1.5">{activeStudy.impact}</p>
                </div>

                <div>
                  <h4 className="font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-wider text-white">
                    Key Deliverables
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {activeStudy.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-white"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {activeStudy.interactiveWidget === "qos-latency" && (
                  <QosLatencyWidget />
                )}
                {activeStudy.interactiveWidget === "homelab-diagram" && (
                  <HomelabArchitectureDiagram />
                )}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {activeStudy.techStack.map((t) => (
                    <span
                      key={t}
                      className="border border-white/15 bg-[#1A1A1A] px-2.5 py-1 font-mono text-[11px] text-[#D4D4D4]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {activeStudy.liveUrl && (
                  <a
                    href={activeStudy.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tg-bar-btn-light"
                  >
                    {activeStudy.liveLabel ?? "Launch Live Demo"}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
