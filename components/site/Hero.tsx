import Image from "next/image";
import { ArrowDownRight, Download, Trophy } from "lucide-react";
import { PROFILE, ROLES } from "@/lib/content";
import HeroHeading from "./HeroHeading";
import NodeField from "./NodeField";
import Reveal from "./Reveal";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="fade-bottom bg-blueprint pointer-events-none absolute inset-0 opacity-70"
      />
      <NodeField className="fade-bottom pointer-events-none absolute inset-0 h-full w-full" />

      <div className="shell relative z-10 flex flex-1 items-center pb-14 pt-28 lg:pt-32">
        <div className="grid w-full items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <HeroHeading roles={ROLES} />

            <Reveal delay={0.62} className="mt-7 max-w-xl">
              <p className="text-pretty text-base leading-relaxed text-muted sm:text-lg">
                {PROFILE.tagline}
              </p>
            </Reveal>

            <Reveal
              delay={0.72}
              className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <a href="#work" className="btn btn-solid group">
                Explore work
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={PROFILE.resumeUrl}
                download="KrishRamani_CV.pdf"
                className="btn btn-outline"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV
              </a>
              <SocialLinks className="sm:ml-1" />
            </Reveal>
          </div>

          <Reveal delay={0.35} className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[420px] lg:max-w-[440px]">
              <span
                aria-hidden="true"
                className="absolute -left-2 -top-2 z-10 h-5 w-5 border-l-2 border-t-2 border-accent"
              />
              <span
                aria-hidden="true"
                className="absolute -right-2 -top-2 z-10 h-5 w-5 border-r-2 border-t-2 border-accent"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-2 -left-2 z-10 h-5 w-5 border-b-2 border-l-2 border-accent"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-2 -right-2 z-10 h-5 w-5 border-b-2 border-r-2 border-accent"
              />

              <figure className="group relative border border-border bg-surface">
                <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                  <Image
                    src="/assets/photo.jpg"
                    alt="Krish Ramani holding the Smart India Hackathon 2025 grand finale winner cheque"
                    fill
                    priority
                    sizes="(min-width: 1024px) 440px, 92vw"
                    className="object-cover object-center grayscale-[35%] transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-background/0"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 bg-signal px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-signal-foreground">
                    <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                    Winner
                  </span>
                  <span className="absolute right-4 top-4 border border-foreground/15 bg-background/60 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-foreground/85 backdrop-blur-sm">
                    Dec 2025
                  </span>
                </div>
                <figcaption className="border-t border-border px-5 py-5 sm:px-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-signal">
                    Smart India Hackathon 2025
                  </p>
                  <p className="mt-1.5 font-display text-xl font-semibold tracking-tight text-foreground">
                    Grand Finale Winner
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Software Edition · ₹1,50,000 prize
                  </p>
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
