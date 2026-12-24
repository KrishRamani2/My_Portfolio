import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  id: string;
};

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  id,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
      <div className="max-w-3xl">
        <Reveal>
          <p className="eyebrow">
            <span className="text-accent">{index}</span>
            <span aria-hidden="true" className="h-px w-8 bg-border" />
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2
            id={id}
            className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.02] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            {title}
          </h2>
        </Reveal>
      </div>
      {description ? (
        <Reveal delay={0.16} className="max-w-sm shrink-0 lg:pb-1.5">
          <p className="text-pretty text-base leading-relaxed text-muted">
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
