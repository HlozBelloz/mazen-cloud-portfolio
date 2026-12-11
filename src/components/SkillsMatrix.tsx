import { GraduationCap, Globe, Wrench } from "lucide-react";
import { PORTFOLIO_PROFILE, SKILL_CATEGORIES } from "@/data/portfolio";

export function SkillsMatrix() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div>
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
          03 / Technical Stack &amp; Education
        </span>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
          Engineering Capabilities
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
          Core competencies across enterprise networking, containerized
          infrastructure, software engineering, and automated AI systems.
        </p>
      </div>

      {/* 4-Category Skills Grid */}
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_CATEGORIES.map((group) => (
          <div
            key={group.id}
            className="rounded-2xl border border-slate-800/90 bg-[#0c1018] p-5"
          >
            <div className="flex items-center gap-2">
              <Wrench className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              <h3 className="text-base font-bold text-slate-100">
                {group.title}
              </h3>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              {group.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-slate-800 bg-[#07090e] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Education & Languages */}
      <div
        id="education"
        className="mt-10 grid gap-6 lg:grid-cols-3"
      >
        <div className="rounded-2xl border border-slate-800/90 bg-[#0c1018] p-6 lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="h-5 w-5 text-cyan-400" aria-hidden="true" />
            <h3 className="text-lg font-bold text-slate-100">
              {PORTFOLIO_PROFILE.education.institution}
            </h3>
          </div>
          <p className="mt-1.5 text-sm font-medium text-cyan-300">
            {PORTFOLIO_PROFILE.education.degree}
          </p>

          <div className="mt-4 flex flex-wrap gap-3 font-mono text-xs text-slate-300">
            <span className="rounded-md border border-slate-800 bg-[#07090e] px-3 py-1.5">
              Status: {PORTFOLIO_PROFILE.education.standing}
            </span>
            <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-emerald-300">
              Current GPA: {PORTFOLIO_PROFILE.education.gpa}
            </span>
            <span className="rounded-md border border-slate-800 bg-[#07090e] px-3 py-1.5">
              Expected Graduation: {PORTFOLIO_PROFILE.education.expectedGraduation}
            </span>
          </div>

          <div className="mt-5">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              Relevant Coursework
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {PORTFOLIO_PROFILE.education.coursework.map((course) => (
                <span
                  key={course}
                  className="rounded-md border border-slate-800 bg-slate-900/70 px-3 py-1 text-xs text-slate-200"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800/90 bg-[#0c1018] p-6">
          <div className="flex items-center gap-2.5">
            <Globe className="h-5 w-5 text-emerald-400" aria-hidden="true" />
            <h3 className="text-lg font-bold text-slate-100">Languages</h3>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Multilingual technical communication.
          </p>
          <ul className="mt-4 space-y-3">
            {PORTFOLIO_PROFILE.languages.map((lang) => (
              <li
                key={lang.name}
                className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#07090e] px-3.5 py-2.5 text-sm"
              >
                <span className="font-medium text-slate-200">{lang.name}</span>
                <span className="font-mono text-xs text-cyan-400">
                  {lang.level}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
