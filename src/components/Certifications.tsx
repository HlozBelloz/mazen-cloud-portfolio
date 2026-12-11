import { Award, Download, ExternalLink } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="border-y border-slate-800/70 bg-[#090d14]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            02 / Verified Credentials
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            Cisco CCNA Certifications
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
            Completed all three Cisco Networking Academy modules through
            Telecom Egypt, with verifiable PDF certificates hosted directly on
            this edge deployment.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0c1018] p-6 transition-colors hover:border-cyan-500/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-cyan-300">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    {cert.shortCode}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {cert.date}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold leading-snug text-slate-100">
                  {cert.title}
                </h3>
                <p className="mt-1.5 text-xs font-medium text-slate-400">
                  {cert.issuer}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
                  {cert.topics.map((topic) => (
                    <li key={topic} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center gap-2.5 border-t border-slate-800/70 pt-4">
                <a
                  href={cert.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-cyan-500/15 px-3 py-2 text-xs font-semibold text-cyan-300 transition-colors hover:bg-cyan-500/25"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  View Certificate (PDF)
                </a>
                <a
                  href={cert.pdfPath}
                  download={`${cert.id}.pdf`}
                  aria-label={`Download ${cert.title} PDF`}
                  className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-[#07090e] p-2 text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
