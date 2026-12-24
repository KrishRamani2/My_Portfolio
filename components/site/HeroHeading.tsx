"use client";

import { motion } from "framer-motion";
import RoleRotator from "./RoleRotator";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function HeroHeading({ roles }: { roles: string[] }) {
  return (
    <div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="eyebrow"
      >
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-accent" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        <span className="text-foreground">Available for work</span>
        <span aria-hidden="true" className="h-3 w-px bg-border" />
        <span>Mumbai, India</span>
      </motion.p>

      <h1 className="mt-6 font-display text-[clamp(3.5rem,11vw,8.25rem)] font-bold uppercase leading-[0.86] tracking-[-0.03em] text-foreground">
        <span className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className="block"
            initial={{ y: "108%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.95, delay: 0.1, ease: EASE }}
          >
            Krish
          </motion.span>
        </span>
        <span className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className="block"
            initial={{ y: "108%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.95, delay: 0.22, ease: EASE }}
          >
            Ramani<span className="text-accent">.</span>
          </motion.span>
        </span>
      </h1>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
        className="mt-6"
      >
        <RoleRotator roles={roles} />
      </motion.div>
    </div>
  );
}
