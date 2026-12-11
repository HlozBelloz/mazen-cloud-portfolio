import { Cpu, Network, Server } from "lucide-react";
import { PORTFOLIO_PROFILE, SKILL_CATEGORIES } from "@/data/portfolio";

const PILLARS = [
  {
    title: "NETWORKING",
    description:
      "Cisco CCNA certified (ITN, SRWE, ENSA). Hands-on TCP/IP troubleshooting, Wireshark packet inspection, VLSM subnetting, and Strict Priority QoS bufferbloat mitigation.",
    icon: Network,
  },
  {
    title: "INFRASTRUCTURE",
    description:
      "Multi-stack Docker Compose orchestration, Nginx Proxy Manager TLS termination, Authelia zero-trust SSO, CrowdSec IDS, WireGuard VPNs, and automated backups.",
    icon: Server,
  },
  {
    title: "DEVELOPMENT",
    description:
      "Building typed web applications (Next.js, TypeScript, React), OOP Java systems, Python automation pipelines, and multi-agent SQLite blackboard tools.",
    icon: Cpu,
  },
];

function GeometricDivider() {
  return (
    <div
      aria-hidden="true"
      className="my-10 flex items-center justify-center gap-3 text-black/80"
    >
      <span className="h-[2px] w-12 bg-black" />
      <span className="font-mono text-xs font-bold tracking-widest">\\V/</span>
      <span className="h-[2px] w-12 bg-black" />
    </div>
  );
}

export function AboutAndSkills() {
  return (
    <div className="bg-[#E5E5E5] text-black">
      {/* ABOUT ME */}
      <section
        id="about"
        className="mx-auto max-w-5xl px-6 pt-20 text-center sm:px-10 sm:pt-24"
      >
        <h2 className="tg-boxed-title">ABOUT ME</h2>

        <p className="mx-auto mt-10 max-w-2xl text-sm leading-relaxed text-[#222222] sm:text-base">
          I&apos;m{" "}
          <strong className="font-semibold text-black">
            {PORTFOLIO_PROFILE.name}
          </strong>
          , a {PORTFOLIO_PROFILE.education.standing} Information Engineering &amp;
          Technology student at the{" "}
          <strong className="font-semibold text-black">
            {PORTFOLIO_PROFILE.education.institution}
          </strong>{" "}
          (GPA {PORTFOLIO_PROFILE.education.gpa} · Class of{" "}
          {PORTFOLIO_PROFILE.education.expectedGraduation}). I bridge enterprise
          networking fundamentals with self-hosted Docker infrastructure and
          practical software engineering.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#444444]">
          {PORTFOLIO_PROFILE.education.coursework.map((course) => (
            <span
              key={course}
              className="border border-black/20 bg-white/50 px-3 py-1 font-[family-name:var(--font-montserrat)] font-semibold"
            >
              {course}
            </span>
          ))}
        </div>

        <div className="mt-8">
          <a
            href={PORTFOLIO_PROFILE.cvPath}
            download="Mazen_Altelbany_CV.pdf"
            className="tg-bar-btn"
          >
            DOWNLOAD CV
          </a>
        </div>

        <GeometricDivider />

        {/* 3 Pillars (2 + 1 layout matching Tomasz Gajda) */}
        <div className="mx-auto mt-12 grid max-w-4xl gap-10 text-left sm:grid-cols-2">
          {PILLARS.slice(0, 2).map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="relative pl-10">
                <Icon
                  className="absolute left-0 top-0.5 h-7 w-7 text-black/25"
                  aria-hidden="true"
                />
                <h3 className="font-[family-name:var(--font-montserrat)] text-base font-bold tracking-[0.2em] text-black">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#333333] sm:text-sm">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-10 max-w-md text-left">
          {(() => {
            const PillarIcon = PILLARS[2].icon;
            return (
              <div className="relative pl-10">
                <PillarIcon
                  className="absolute left-0 top-0.5 h-7 w-7 text-black/25"
                  aria-hidden="true"
                />
                <h3 className="font-[family-name:var(--font-montserrat)] text-base font-bold tracking-[0.2em] text-black">
                  {PILLARS[2].title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#333333] sm:text-sm">
                  {PILLARS[2].description}
                </p>
              </div>
            );
          })()}
        </div>

        <GeometricDivider />
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="mx-auto max-w-5xl px-6 pb-20 pt-8 sm:px-10 sm:pb-24"
      >
        <div className="text-center">
          <h2 className="tg-boxed-title">SKILLS</h2>
        </div>

        <div className="mt-14 space-y-12">
          {SKILL_CATEGORIES.map((group) => (
            <div key={group.id}>
              <h3 className="font-[family-name:var(--font-montserrat)] text-sm font-bold uppercase tracking-[0.2em] text-black sm:text-base">
                {group.title}:
              </h3>
              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {group.skills.map((skill) => (
                  <div
                    key={skill}
                    className="flex min-h-[64px] items-center justify-center border border-black/15 bg-white/60 px-3 py-3 text-center font-[family-name:var(--font-montserrat)] text-xs font-semibold tracking-wide text-black transition-colors hover:border-black hover:bg-white"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Languages Row */}
          <div>
            <h3 className="font-[family-name:var(--font-montserrat)] text-sm font-bold uppercase tracking-[0.2em] text-black sm:text-base">
              LANGUAGES:
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {PORTFOLIO_PROFILE.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-center justify-between border border-black/15 bg-white/60 px-4 py-3.5"
                >
                  <span className="font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-wider text-black">
                    {lang.name}
                  </span>
                  <span className="font-[family-name:var(--font-montserrat)] text-xs font-medium text-[#555555]">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
