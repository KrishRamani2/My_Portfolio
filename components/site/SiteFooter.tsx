import { ArrowUp } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/lib/content";
import Brand from "./Brand";
import LocalClock from "./LocalClock";
import SocialLinks from "./SocialLinks";

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="shell py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Brand />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              Full stack developer from Mumbai, building web, mobile and AI
              products that ship — and win.
            </p>
            <SocialLinks className="mt-6" />
          </div>

          <div className="lg:col-span-3 lg:col-start-7">
            <p className="eyebrow">Sections</p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow">Contact</p>
            <ul className="mt-5 flex flex-col gap-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="break-all text-muted transition-colors hover:text-foreground"
                >
                  {PROFILE.email}
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.phoneHref}
                  className="text-muted transition-colors hover:text-foreground"
                >
                  {PROFILE.phone}
                </a>
              </li>
              <li className="text-muted">Mumbai, India</li>
            </ul>
            <p className="mt-6 flex items-center gap-2 text-xs text-muted">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-signal"
              />
              Local time · <LocalClock /> IST
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Krish Ramani. All rights reserved.</p>
          <p>Built with Next.js, Tailwind CSS &amp; Framer Motion.</p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-foreground transition-colors hover:text-accent-bright"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
