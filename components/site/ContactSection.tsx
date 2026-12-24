"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Send,
} from "lucide-react";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { PROFILE } from "@/lib/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const TOPICS = [
  "Full Stack Web App",
  "Cross-Platform Mobile App",
  "AI Feature Integration",
  "Internship or Full-time Role",
  "Something else",
];

const CHANNELS = [
  {
    label: "Email",
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    icon: FaEnvelope,
    external: false,
  },
  {
    label: "Phone",
    value: PROFILE.phone,
    href: PROFILE.phoneHref,
    icon: FaPhoneAlt,
    external: false,
  },
  {
    label: "WhatsApp",
    value: PROFILE.phone,
    href: PROFILE.whatsappHref,
    icon: FaWhatsapp,
    external: true,
  },
  {
    label: "Location",
    value: "Mumbai, Maharashtra · India",
    href: PROFILE.mapsUrl,
    icon: FaMapMarkerAlt,
    external: true,
  },
];

const FACTS = [
  { term: "Based in", detail: "Mumbai · IST (GMT+5:30)" },
  { term: "Languages", detail: "English, Hindi, Gujarati" },
  { term: "Status", detail: "Open to work" },
  { term: "Focus", detail: "Web · Mobile · AI" },
];

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: TOPICS[0],
    message: "",
  });

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setStatus(null);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked in insecure contexts; the address stays visible.
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setStatus(null);
      setError("Please fill in your name, email and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus(null);
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    const subject = encodeURIComponent(`${form.topic} — inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus("Opening your mail app with the message ready to send.");
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden border-t border-border py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="contact-glow pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="bg-blueprint pointer-events-none absolute inset-0 opacity-50"
      />

      <div className="shell relative">
        <SectionHeading
          id="contact-title"
          index="06"
          eyebrow="Contact"
          title={
            <>
              Let&apos;s build something{" "}
              <span className="text-accent-bright">worth shipping.</span>
            </>
          }
          description="Open to internships, full-time roles and freelance builds. Tell me what you're working on — I usually reply within a day."
        />

        <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <ul className="divide-y divide-border border border-border bg-card">
              {CHANNELS.map((channel) => (
                <li
                  key={channel.label}
                  className="flex items-center gap-4 p-5 sm:p-6"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-border bg-background text-lg text-accent-bright">
                    <channel.icon aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                      {channel.label}
                    </span>
                    <a
                      href={channel.href}
                      {...(channel.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="mt-1 block truncate text-[15px] font-medium text-foreground transition-colors duration-300 hover:text-accent-bright"
                    >
                      {channel.value}
                    </a>
                  </span>
                  {channel.label === "Email" ? (
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label={
                        copied ? "Email address copied" : "Copy email address"
                      }
                      title={copied ? "Copied" : "Copy email address"}
                      className="flex h-10 w-10 shrink-0 items-center justify-center border border-border text-muted transition-colors duration-300 hover:border-accent hover:text-accent-bright"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-accent-bright" aria-hidden="true" />
                      ) : (
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  ) : (
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-muted"
                      aria-hidden="true"
                    />
                  )}
                </li>
              ))}
            </ul>

            <dl className="mt-5 grid grid-cols-2 gap-px border border-border bg-border">
              {FACTS.map((fact) => (
                <div key={fact.term} className="bg-card p-5">
                  <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
                    {fact.term}
                  </dt>
                  <dd className="mt-1.5 flex items-center gap-2 text-sm text-foreground">
                    {fact.term === "Status" ? (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent"
                      />
                    ) : null}
                    {fact.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="border border-border bg-card p-6 sm:p-8 lg:p-9">
              <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Send a message
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                Fill this in and your mail app opens with everything ready to
                send.
              </p>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-8 flex flex-col gap-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="field-label">
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      className="field"
                      placeholder="Ada Lovelace"
                      value={form.name}
                      onChange={(event) =>
                        updateField("name", event.target.value)
                      }
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="field-label">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className="field"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={(event) =>
                        updateField("email", event.target.value)
                      }
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-topic" className="field-label">
                    What&apos;s this about?
                  </label>
                  <div className="relative">
                    <select
                      id="contact-topic"
                      name="topic"
                      className="field appearance-none pr-10"
                      value={form.topic}
                      onChange={(event) =>
                        updateField("topic", event.target.value)
                      }
                    >
                      {TOPICS.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="field-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    className="field resize-y"
                    placeholder="Tell me about the product, the problem and the timeline…"
                    value={form.message}
                    onChange={(event) =>
                      updateField("message", event.target.value)
                    }
                    required
                  />
                </div>

                {error ? (
                  <p
                    role="alert"
                    className="border border-signal/40 bg-signal/10 px-4 py-3 text-sm text-signal"
                  >
                    {error}
                  </p>
                ) : null}
                {status ? (
                  <p role="status" className="text-sm text-accent-bright">
                    {status}
                  </p>
                ) : null}

                <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                  <button type="submit" className="btn btn-solid">
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Compose message
                  </button>
                  <p className="text-xs text-muted">
                    Prefer email?{" "}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent-bright"
                    >
                      {PROFILE.email}
                    </a>
                  </p>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
