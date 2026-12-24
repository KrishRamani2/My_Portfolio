import { ArrowUpRight, Download } from "lucide-react";
import { EDUCATION, EXPERIENCE, PROFILE } from "@/lib/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="border-y border-border bg-surface/40 py-24 sm:py-28 lg:py-32"
    >
      <div className="shell">
        <SectionHeading
          id="experience-title"
          index="04"
          eyebrow="Experience & education"
          title={
            <>
              Where I&apos;ve <span className="text-accent-bright">built</span>
            </>
          }
          description="Internships in backend and full-stack engineering, a college coding team, and the degrees behind them."
        />

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <h3 className="eyebrow">
                <span className="text-accent">A</span>
                <span aria-hidden="true" className="h-px w-6 bg-border" />
                Experience
              </h3>
            </Reveal>

            <ol className="mt-8 border-l border-border">
              {EXPERIENCE.map((item, index) => (
                <li
                  key={item.company}
                  className="relative pb-10 pl-7 last:pb-0 sm:pl-9"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[5px] top-1.5 h-[9px] w-[9px] rotate-45 border border-accent bg-background"
                  />
                  <Reveal delay={index * 0.07}>
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent-bright">
                      {item.duration}
                    </p>
                    <h4 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground">
                      {item.position}
                    </h4>
                    <p className="mt-1 text-sm text-muted">{item.company}</p>
                    {item.links && item.links.length > 0 ? (
                      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5">
                        {item.links.map((link) => (
                          <li key={link.label}>
                            <a
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="link-line text-[13px]"
                            >
                              {link.label}
                              <ArrowUpRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </Reveal>
                </li>
              ))}
            </ol>

            <Reveal className="mt-10">
              <div className="flex flex-col gap-5 border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-7">
                <div>
                  <p className="font-display text-lg font-semibold tracking-tight text-foreground">
                    The full résumé
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    One page — everything here, plus coursework and links.
                  </p>
                </div>
                <a
                  href={PROFILE.resumeUrl}
                  download="KrishRamani_CV.pdf"
                  className="btn btn-solid h-11 shrink-0 px-5 text-[13px]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download PDF
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal>
              <h3 className="eyebrow">
                <span className="text-accent">B</span>
                <span aria-hidden="true" className="h-px w-6 bg-border" />
                Education
              </h3>
            </Reveal>

            <ul className="mt-8 flex flex-col gap-4">
              {EDUCATION.map((item, index) => (
                <li key={item.institution}>
                  <Reveal delay={index * 0.07}>
                    <div className="border border-border bg-card p-6 transition-colors duration-300 hover:border-accent/50">
                      <div className="flex items-start justify-between gap-5">
                        <div>
                          <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
                            {item.duration}
                          </p>
                          <h4 className="mt-2 font-display text-xl font-semibold leading-snug tracking-tight text-foreground">
                            {item.institution}
                          </h4>
                          <p className="mt-1 text-sm text-muted">{item.degree}</p>
                        </div>
                        <div className="shrink-0 text-right">
                          <p className="font-display text-2xl font-semibold tracking-tight text-accent-bright sm:text-3xl">
                            {item.metric}
                          </p>
                          <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                            {item.metricLabel}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
