import { Award, Download, ExternalLink } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="border-t border-black/10 bg-[#DCDCDC] px-6 py-20 text-black sm:px-10 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h2 className="tg-boxed-title">CERTIFICATIONS</h2>
          <p className="mx-auto mt-6 max-w-xl text-xs leading-relaxed text-[#333333] sm:text-sm">
            Completed all three Cisco Networking Academy modules through
            Telecom Egypt, with verifiable PDF certificates hosted directly on
            this deployment.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col justify-between border-2 border-black bg-[#E5E5E5] p-6 transition-transform hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-black/15 pb-3">
                  <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-wider text-black">
                    <Award className="h-4 w-4" aria-hidden="true" />
                    {cert.shortCode}
                  </span>
                  <span className="font-[family-name:var(--font-montserrat)] text-xs font-semibold text-[#555555]">
                    {cert.date}
                  </span>
                </div>

                <h3 className="mt-4 font-[family-name:var(--font-montserrat)] text-base font-bold leading-snug text-black">
                  {cert.title}
                </h3>
                <p className="mt-1.5 text-xs font-medium text-[#555555]">
                  {cert.issuer}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs text-[#222222]">
                  {cert.topics.map((topic) => (
                    <li key={topic} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 bg-black" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-black/15 pt-4">
                <a
                  href={cert.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tg-bar-btn flex-1"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  View PDF
                </a>
                <a
                  href={cert.pdfPath}
                  download={`${cert.id}.pdf`}
                  aria-label={`Download ${cert.title} PDF`}
                  className="inline-flex h-9 w-9 items-center justify-center border-2 border-black bg-white text-black transition-colors hover:bg-black hover:text-white"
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
