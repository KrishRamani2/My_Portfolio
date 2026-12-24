import {
  Monitor,
  Server,
  Smartphone,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import type { ComponentType } from "react";
import {
  FaCss3,
  FaGitAlt,
  FaHtml5,
  FaJava,
  FaJenkins,
  FaJs,
  FaLinux,
  FaNodeJs,
  FaReact,
} from "react-icons/fa";
import { BiLogoSpringBoot } from "react-icons/bi";
import { IoLogoDocker } from "react-icons/io5";
import {
  SiFirebase,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiPostman,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";
import { STACK_GROUPS } from "@/lib/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type Skill = { name: string; icon: ComponentType<{ className?: string }> };

const ROW_ONE: Skill[] = [
  { name: "Java", icon: FaJava },
  { name: "React", icon: FaReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Node.js", icon: FaNodeJs },
  { name: "MongoDB", icon: SiMongodb },
  { name: "React Native", icon: TbBrandReactNative },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Spring Boot", icon: BiLogoSpringBoot },
  { name: "Docker", icon: IoLogoDocker },
];

const ROW_TWO: Skill[] = [
  { name: "JavaScript", icon: FaJs },
  { name: "MySQL", icon: SiMysql },
  { name: "Firebase", icon: SiFirebase },
  { name: "Redux", icon: SiRedux },
  { name: "Jenkins", icon: FaJenkins },
  { name: "Git", icon: FaGitAlt },
  { name: "Linux", icon: FaLinux },
  { name: "Postman", icon: SiPostman },
  { name: "HTML5", icon: FaHtml5 },
  { name: "CSS3", icon: FaCss3 },
];

const GROUP_ICONS: Record<string, LucideIcon> = {
  "01": Monitor,
  "02": Server,
  "03": Smartphone,
  "04": Terminal,
};

function MarqueeRow({ items, reverse = false }: { items: Skill[]; reverse?: boolean }) {
  return (
    <div className="fade-x group relative flex overflow-hidden">
      <div
        className={`flex w-max ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        } group-hover:[animation-play-state:paused]`}
      >
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
            className="flex shrink-0"
          >
            {items.map((item) => (
              <li
                key={`${copy}-${item.name}`}
                className="mr-3 flex items-center gap-3 border border-border bg-background px-4 py-3 sm:px-5"
              >
                <item.icon className="h-5 w-5 text-accent-bright" aria-hidden="true" />
                <span className="whitespace-nowrap text-sm font-medium text-foreground/90">
                  {item.name}
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function StackSection() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="border-y border-border bg-surface/40 py-24 sm:py-28 lg:py-32"
    >
      <div className="shell">
        <SectionHeading
          id="stack-title"
          index="02"
          eyebrow="Tech stack"
          title={
            <>
              Tools I <span className="text-accent-bright">build with</span>
            </>
          }
          description="A working toolkit across the stack — the frameworks I reach for first, and the infrastructure that keeps them shipping."
        />
      </div>

      <div className="mt-14 flex flex-col gap-3 lg:mt-16">
        <MarqueeRow items={ROW_ONE} />
        <MarqueeRow items={ROW_TWO} reverse />
      </div>

      <div className="shell mt-14 lg:mt-16">
        <div className="grid gap-px border border-border bg-border md:grid-cols-2 xl:grid-cols-4">
          {STACK_GROUPS.map((group, index) => {
            const Icon = GROUP_ICONS[group.code] ?? Monitor;
            return (
              <Reveal key={group.code} delay={index * 0.06} className="bg-card">
                <article className="group relative flex h-full flex-col bg-card p-6 sm:p-7">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center border border-border bg-background text-accent-bright transition-colors duration-300 group-hover:border-accent/60 group-hover:bg-accent/10">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-medium tracking-[0.2em] text-muted">
                      {group.code}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-foreground">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">
                    {String(group.items.length).padStart(2, "0")} tools
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="tag">
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
