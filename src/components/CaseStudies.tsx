"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Cpu,
  FlaskConical,
  Layers,
  Network,
  Server,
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

function getCategoryIcon(category: CaseStudy["category"]) {
  switch (category) {
    case "Networking":
      return <Network className="h-4 w-4 text-cyan-400" aria-hidden="true" />;
    case "Infrastructure":
      return <Server className="h-4 w-4 text-emerald-400" aria-hidden="true" />;
    case "Software & EdTech":
      return <FlaskConical className="h-4 w-4 text-sky-400" aria-hidden="true" />;
    case "AI Systems":
      return <Bot className="h-4 w-4 text-amber-400" aria-hidden="true" />;
  }
}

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
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            01 / Flagship Engineering Work
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            Interactive Case Studies
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
            Production systems spanning QoS network engineering, zero-trust
            Docker infrastructure, full-stack EdTech simulation, and autonomous
            AI pipelines.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          className="flex flex-wrap gap-2"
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
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                  isActive
                    ? "border-cyan-500/50 bg-cyan-500/15 text-cyan-300"
                    : "border-slate-800 bg-[#0c1018] text-slate-400 hover:border-slate-700 hover:text-slate-200"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Flagship Case Studies Grid */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {filteredStudies.map((study) => (
          <motion.article
            key={study.id}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0c1018] p-6 transition-colors hover:border-slate-700"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-[#07090e] px-3 py-1 text-xs font-medium text-slate-300">
                  {getCategoryIcon(study.category)}
                  {study.category}
                </span>
                <span className="font-mono text-xs text-slate-400">
                  {study.year}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold text-slate-50">
                {study.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-cyan-400/90">
                {study.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {study.summary}
              </p>

              {/* Metrics Row */}
              <div className="mt-5 grid grid-cols-3 gap-2.5">
                {study.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg border border-slate-800/80 bg-[#07090e] px-3 py-2"
                  >
                    <div className="font-mono text-sm font-bold text-slate-100">
                      {m.value}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-400">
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
                    className="rounded-md border border-slate-800 bg-slate-900/70 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Card Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/70 pt-4">
              <button
                type="button"
                onClick={() => setActiveStudy(study)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#07090e] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                Inspect Architecture &amp; Details
              </button>

              {study.liveUrl && (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500/15 px-3.5 py-2 text-xs font-semibold text-cyan-300 transition-colors hover:bg-cyan-500/25"
                >
                  {study.liveLabel ?? "Launch Live Demo"}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      {/* Academic & Extra-Curricular Projects from CV */}
      <div className="mt-16">
        <div className="flex items-center gap-2.5">
          <Cpu className="h-5 w-5 text-cyan-400" aria-hidden="true" />
          <h3 className="text-xl font-bold text-slate-100">
            Academic Engineering &amp; Leadership
          </h3>
        </div>
        <p className="mt-1 text-sm text-slate-400">
          Foundational systems, networking, and teaching work from GUC &amp;
          IGCSE Chemistry.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {ACADEMIC_PROJECTS.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-800/80 bg-[#0c1018]/80 p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-semibold text-slate-100">{item.title}</h4>
                  <p className="text-xs text-cyan-400/90">{item.context}</p>
                </div>
                <span className="shrink-0 rounded border border-slate-800 bg-[#07090e] px-2 py-0.5 font-mono text-xs text-slate-400">
                  {item.year}
                </span>
              </div>

              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-300">
                {item.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {activeStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setActiveStudy(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0c1018] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-400">
                    {getCategoryIcon(activeStudy.category)}
                    {activeStudy.category} · {activeStudy.year}
                  </span>
                  <h3
                    id="case-study-modal-title"
                    className="mt-2 text-2xl font-bold text-slate-50"
                  >
                    {activeStudy.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {activeStudy.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveStudy(null)}
                  aria-label="Close case study details"
                  className="rounded-lg border border-slate-800 bg-[#07090e] p-2 text-slate-400 transition-colors hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-300">
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Problem Statement
                  </h4>
                  <p className="mt-1.5">{activeStudy.problem}</p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Engineering Architecture
                  </h4>
                  <p className="mt-1.5">{activeStudy.architecture}</p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Measured Impact
                  </h4>
                  <p className="mt-1.5">{activeStudy.impact}</p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Key Deliverables
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {activeStudy.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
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

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {activeStudy.techStack.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-slate-800 bg-[#07090e] px-2.5 py-1 font-mono text-[11px] text-slate-300"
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
                    className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-400"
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
