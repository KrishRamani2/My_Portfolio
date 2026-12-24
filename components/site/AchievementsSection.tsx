import { ArrowUpRight, Trophy } from "lucide-react";
import { LEDGER, WINS } from "@/lib/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-title"
      className="py-24 sm:py-28 lg:py-32"
    >
      <div className="shell">
        <SectionHeading
          id="achievements-title"
          index="03"
          eyebrow="Track record"
          title={
            <>
              Wins &amp; <span className="text-signal">recognition</span>
            </>
          }
          description="Two first-place finishes and eight more shortlists across India's toughest hackathons — every one documented."
        />

        <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-2">
          {WINS.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.08} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden border border-signal/35 bg-card p-7 transition-colors duration-300 hover:border-signal/70 sm:p-9">
                <Trophy
                  aria-hidden="true"
                  strokeWidth={1}
                  className="pointer-events-none absolute -right-4 -top-4 h-36 w-36 text-signal/[0.08] transition-transform duration-700 group-hover:rotate-6"
                />
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 bg-signal px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-signal-foreground">
                    <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                    Winner
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                    {item.date}
                  </span>
                </div>

                <h3 className="mt-8 max-w-[85%] font-display text-3xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-4xl">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm text-muted">{item.venue}</p>
                {item.note ? (
                  <p className="mt-5 max-w-md text-pretty text-sm leading-relaxed text-foreground/80">
                    {item.note}
                  </p>
                ) : null}

                <div className="mt-auto pt-8">
                  <div className="flex items-center justify-between gap-4 border-t border-border pt-5">
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-line"
                      >
                        View announcement
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-signal">
                      First place
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-5">
          <div className="border border-border bg-card">
            <div className="hidden grid-cols-[110px_1fr_200px_120px_44px] items-center gap-4 border-b border-border px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted lg:grid">
              <span>Date</span>
              <span>Event</span>
              <span>Venue</span>
              <span>Result</span>
              <span className="sr-only">Proof</span>
            </div>
            <ul className="divide-y divide-border">
              {LEDGER.map((item) => (
                <li
                  key={item.name}
                  className="transition-colors duration-300 hover:bg-surface/60"
                >
                  <div className="grid gap-1.5 px-5 py-5 sm:px-6 lg:grid-cols-[110px_1fr_200px_120px_44px] lg:items-center lg:gap-4">
                    <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
                      {item.date}
                    </span>
                    <span className="font-display text-lg font-semibold tracking-tight text-foreground">
                      {item.name}
                    </span>
                    <span className="text-sm text-muted">{item.venue}</span>
                    <span>
                      <span
                        className={`inline-flex border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${
                          item.result === "Shortlisted"
                            ? "border-accent/40 bg-accent/10 text-accent-bright"
                            : "border-border text-muted"
                        }`}
                      >
                        {item.result}
                      </span>
                    </span>
                    <span className="lg:justify-self-end">
                      {item.link ? (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View proof for ${item.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center border border-border text-muted transition-colors duration-300 hover:border-accent hover:text-accent-bright"
                        >
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      ) : (
                        <span
                          aria-hidden="true"
                          className="hidden text-muted/50 lg:inline"
                        >
                          —
                        </span>
                      )}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
