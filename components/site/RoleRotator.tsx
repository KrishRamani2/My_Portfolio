"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function RoleRotator({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % roles.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [roles.length]);

  return (
    <p className="flex h-8 items-center text-sm font-medium uppercase tracking-[0.2em] text-accent-bright sm:text-base">
      <span aria-hidden="true" className="mr-3 text-muted">
        {">"}
      </span>
      <span
        aria-hidden="true"
        className="relative inline-flex h-8 items-center overflow-hidden"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={roles[index]}
            initial={{ y: 22, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -22, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="block whitespace-nowrap"
          >
            {roles[index]}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="sr-only">{roles.join(", ")}</span>
      <span
        aria-hidden="true"
        className="ml-2 inline-block h-4 w-[7px] animate-blink bg-accent"
      />
    </p>
  );
}
