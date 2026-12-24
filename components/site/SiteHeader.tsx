"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAV_LINKS, PROFILE } from "@/lib/content";
import Brand from "./Brand";
import SocialLinks from "./SocialLinks";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < window.innerHeight * 0.4) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id)
    ).filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.2, 0.5, 1] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <motion.div
        style={{ scaleX }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-accent"
        aria-hidden="true"
      />
      <div className="shell flex h-16 items-center justify-between gap-6 lg:h-20">
        <Brand />

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`relative py-1 text-[13px] font-medium tracking-wide transition-colors duration-300 ${
                  isActive
                    ? "text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {link.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-accent"
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#contact" className="btn btn-solid hidden h-10 px-5 sm:inline-flex">
            Hire me
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center border border-border text-foreground transition-colors hover:border-accent hover:text-accent-bright lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-[88vw] max-w-sm flex-col border-l border-border bg-background p-0 dark:bg-background"
            >
              <SheetTitle className="sr-only">Site navigation</SheetTitle>
              <div className="flex items-center border-b border-border px-6 py-5 pr-16">
                <Brand onClick={() => setOpen(false)} />
              </div>

              <nav
                aria-label="Mobile"
                className="flex flex-1 items-center px-6 py-6"
              >
                <ul className="flex w-full flex-col">
                  {NAV_LINKS.map((link, index) => (
                    <li
                      key={link.id}
                      className="border-b border-border last:border-b-0"
                    >
                      <SheetClose asChild>
                        <a
                          href={`#${link.id}`}
                          onClick={() => setOpen(false)}
                          aria-current={
                            active === link.id ? "location" : undefined
                          }
                          className={`group flex items-baseline justify-between py-4 font-display text-3xl font-semibold tracking-tight transition-colors duration-300 ${
                            active === link.id
                              ? "text-accent-bright"
                              : "text-foreground hover:text-accent-bright"
                          }`}
                        >
                          {link.label}
                          <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-muted">
                            0{index + 1}
                          </span>
                        </a>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="border-t border-border px-6 py-5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {PROFILE.email}
                </a>
                <SocialLinks className="mt-4" />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
