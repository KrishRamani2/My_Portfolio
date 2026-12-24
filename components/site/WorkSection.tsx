import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { PROJECTS, type Project, type ProjectLink } from "@/lib/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function ProjectLinks({
  links,
  compact = false,
}: {
  links: ProjectLink[];
  compact?: boolean;
}) {
  return (
    <ul
      className={`flex flex-wrap items-center ${
        compact ? "gap-x-5 gap-y-2" : "gap-3"
      }`}
    >
      {links.map((link) => (
        <li key={link.href}>
          {compact ? (
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line text-[13px]"
            >
              {link.kind === "code" ? (
                <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {link.label}
            </a>
          ) : (
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn h-11 px-5 text-[13px] ${
                link.kind === "code" ? "btn-outline" : "btn-solid"
              }`}
            >
              {link.kind === "code" ? (
                <FaGithub className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              )}
              {link.label}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="group grid overflow-hidden border border-border bg-card transition-colors duration-300 hover:border-accent/50 lg:grid-cols-12">
      <div className="relative aspect-[4/3] overflow-hidden bg-white sm:aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[440px]">
        <Image
          src={project.image}
          alt={`${project.title} — ${project.type}`}
          fill
          sizes="(min-width: 1024px) 720px, 100vw"
          className="object-contain object-center transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute left-5 top-5 inline-flex items-center gap-2 border border-border bg-background/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground backdrop-blur-sm">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          Featured build
        </span>
      </div>
      <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:col-span-5 lg:p-10">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent-bright">
            {project.type}
          </p>
          <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {project.title}
          </h3>
          <p className="mt-4 text-pretty leading-relaxed text-muted">
            {project.description}
          </p>
        </div>
        <div>
          <ul
            className="flex flex-wrap gap-1.5"
            aria-label={`${project.title} tech stack`}
          >
            {project.stack.map((item) => (
              <li key={item} className="tag">
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <ProjectLinks links={project.links} />
          </div>
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col border border-border bg-card transition-colors duration-300 hover:border-accent/50">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        <Image
          src={project.image}
          alt={`${project.title} — ${project.type}`}
          fill
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 46vw, 92vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent-bright">
          {project.type}
        </p>
        <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground">
          {project.title}
        </h3>
        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">
          {project.description}
        </p>
        <ul
          className="mt-4 flex flex-wrap gap-1.5"
          aria-label={`${project.title} tech stack`}
        >
          {project.stack.map((item) => (
            <li key={item} className="tag">
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <ProjectLinks links={project.links} compact />
        </div>
      </div>
    </article>
  );
}

export default function WorkSection() {
  const featured = PROJECTS.find((project) => project.featured);
  const rest = PROJECTS.filter((project) => !project.featured);

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="py-24 sm:py-28 lg:py-32"
    >
      <div className="shell">
        <SectionHeading
          id="work-title"
          index="01"
          eyebrow="Selected work"
          title={
            <>
              Things I&apos;ve <span className="text-accent-bright">shipped</span>
            </>
          }
          description="Nine products built across hackathons, internships and late-night side quests — from agri-tech chatbots to multi-vendor commerce."
        />

        {featured ? (
          <Reveal className="mt-14 lg:mt-20">
            <FeaturedProject project={featured} />
          </Reveal>
        ) : null}

        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {rest.map((project, index) => (
            <Reveal
              key={project.title}
              delay={(index % 3) * 0.06}
              className="h-full"
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}

          <Reveal delay={0.06} className="h-full">
            <a
              href="#contact"
              className="group flex h-full min-h-[300px] flex-col justify-between border border-dashed border-border bg-surface/40 p-6 transition-colors duration-300 hover:border-accent hover:bg-accent/5"
            >
              <span className="eyebrow">
                <span className="text-accent">+</span>
                Next project
              </span>
              <span>
                <span className="block font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  Have something in mind?
                </span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent-bright">
                  Let&apos;s build it
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
