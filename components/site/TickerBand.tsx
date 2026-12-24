const WORDS = [
  "Smart India Hackathon 2025 — Winner",
  "Techvanza — Winner",
  "Full Stack Developer",
  "MERN Stack",
  "React Native",
  "AI Integration",
  "Mumbai, India",
];

export default function TickerBand() {
  return (
    <div
      aria-hidden="true"
      className="group overflow-hidden border-y border-border bg-surface py-5 sm:py-6"
    >
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {WORDS.map((word) => (
              <span key={`${copy}-${word}`} className="flex items-center">
                <span className="mx-6 whitespace-nowrap font-display text-2xl font-semibold uppercase tracking-tight text-foreground/90 sm:mx-8 sm:text-4xl">
                  {word}
                </span>
                <span className="h-2 w-2 shrink-0 rotate-45 bg-signal" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
