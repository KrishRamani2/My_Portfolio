import Link from "next/link";

export default function Brand({
  onClick,
  className = "",
}: {
  onClick?: () => void;
  className?: string;
}) {
  return (
    <Link
      href="/#top"
      onClick={onClick}
      className={`group flex items-center gap-3 ${className}`}
      aria-label="Krish Ramani — back to top"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-accent/60 bg-accent/10 font-display text-[13px] font-bold tracking-tight text-accent-bright transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
        KR
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[13px] font-semibold tracking-[0.18em] text-foreground">
          KRISH RAMANI
        </span>
        <span className="mt-1.5 text-[10px] uppercase tracking-[0.22em] text-muted">
          Full Stack Developer
        </span>
      </span>
    </Link>
  );
}
