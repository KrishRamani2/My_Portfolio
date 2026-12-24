import { ArrowUpRight, Bot, Layers, Smartphone, type LucideIcon } from "lucide-react";
import { SERVICES } from "@/lib/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const SERVICE_ICONS: LucideIcon[] = [Layers, Smartphone, Bot];

export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="py-24 sm:py-28 lg:py-32"
    >
      <div className="shell">
        <SectionHeading
          id="services-title"
          index="05"
          eyebrow="Services"
          title={
            <>
              What I can <span className="text-accent-bright">build for you</span>
            </>
          }
          description="From a first prototype to a production build — scoped, shipped and handed over cleanly."
        />

        <div className="mt-14 grid gap-px border border-border bg-border lg:mt-20 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[index] ?? Layers;
            return (
              <Reveal
                key={service.title}
                delay={index * 0.08}
                className="bg-card"
              >
                <article className="group flex h-full flex-col bg-card p-7 transition-colors duration-300 hover:bg-surface sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center border border-border bg-background text-accent-bright transition-colors duration-300 group-hover:border-accent/60 group-hover:bg-accent/10">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-sm font-semibold tracking-[0.2em] text-muted">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-7 font-display text-2xl font-semibold tracking-tight text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                      <li key={tag} className="tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <a href="#contact" className="link-line text-[13px]">
                      Start a project
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
