"use client";

import { useEffect, useRef, useState } from "react";

type Stat = {
  label: string;
  sub: string;
  value: number;
  suffix?: string;
  live?: boolean;
};

const BASE_STATS: Stat[] = [
  { label: "Projects shipped", sub: "Web, mobile & AI", value: 11, suffix: "+" },
  { label: "DSA problems solved", sub: "LeetCode profile", value: 801, live: true },
  { label: "Hackathon wins", sub: "SIH 2025 · Techvanza", value: 2 },
  { label: "Years building", sub: "Two internships", value: 1, suffix: "+" },
];

function useCountUp(target: number, start: boolean, duration = 1500) {
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!start) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    setValue(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration]);

  return value;
}

function StatCell({ stat, start, index }: { stat: Stat; start: boolean; index: number }) {
  const count = useCountUp(stat.value, start, 1300 + index * 160);

  return (
    <div className="flex flex-col justify-between gap-4 bg-surface p-5 sm:p-6 lg:p-8">
      <dt className="order-2 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
        {stat.label}
      </dt>
      <dd className="order-1 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
        {count.toLocaleString("en-US")}
        {stat.suffix ? <span className="text-accent">{stat.suffix}</span> : null}
      </dd>
      <p className="order-3 text-xs text-muted/80">{stat.sub}</p>
    </div>
  );
}

export default function StatStrip() {
  const ref = useRef<HTMLDListElement | null>(null);
  const [started, setStarted] = useState(false);
  const [stats, setStats] = useState<Stat[]>(BASE_STATS);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch(
          "https://leetcode-stats-api.herokuapp.com/KrishRamani"
        );
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled && data?.status === "success" && typeof data.totalSolved === "number") {
          setStats((current) =>
            current.map((stat) =>
              stat.live ? { ...stat, value: data.totalSolved } : stat
            )
          );
        }
      } catch {
        // Keep the static fallback when the stats API is unavailable.
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="border-t border-border">
      <div className="shell">
        <dl
          ref={ref}
          className="grid grid-cols-2 gap-px border-x border-b border-border bg-border lg:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <StatCell
              key={stat.label}
              stat={stat}
              start={started}
              index={index}
            />
          ))}
        </dl>
      </div>
    </div>
  );
}
