"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function ContactForm() {
  const { profile } = portfolioData;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill out your name, email, and project details.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitted(true);
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Project inquiry from ${name || "Portfolio"}`
  )}&body=${encodeURIComponent(message)}`;

  return (
    <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
      {/* Left: Direct Details & Copy Email */}
      <div className="lg:col-span-5 space-y-8">
        <div className="space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
            Contact
          </p>
          <h1 className="text-4xl font-medium tracking-[-0.04em] leading-[1.05] sm:text-6xl">
            Let&apos;s build what lasts.
          </h1>
          <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            {profile.availability}. Share a brief note about your timeline,
            product goals, or design system needs.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
            Direct email
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="text-lg font-medium underline decoration-[var(--border)] underline-offset-4 hover:opacity-70 transition-opacity"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3.5 py-1.5 text-xs font-medium transition-colors hover:bg-[var(--fg)]/5 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
            Elsewhere
          </p>
          <div className="flex flex-wrap gap-5 text-sm">
            {profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[var(--fg)]/85 hover:text-[var(--fg)] transition-colors"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Minimal Editorial Form */}
      <div className="lg:col-span-7">
        {submitted ? (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-10 space-y-5">
            <h2 className="text-2xl font-medium tracking-tight">
              Message ready to send.
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted)]">
              Thanks, {name}. Since this portfolio runs as a static frontend
              without a mail server configured yet, you can open your email
              client with your message pre-filled—or reset the form.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--pill-bg)] px-6 py-3 text-sm font-medium text-[var(--pill-fg)] transition-opacity hover:opacity-85"
              >
                <span>Open in email app</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setEmail("");
                  setMessage("");
                }}
                className="text-sm text-[var(--muted)] underline underline-offset-4 hover:text-[var(--fg)] cursor-pointer"
              >
                Send another note
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10"
          >
            <div className="space-y-2">
              <label
                htmlFor="contact-name"
                className="block text-xs font-medium uppercase tracking-[0.14em] text-[var(--muted)]"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="w-full border-b border-[var(--border)] bg-transparent py-3 text-base text-[var(--fg)] placeholder:text-[var(--muted)]/50 focus:border-[var(--fg)] focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-email"
                className="block text-xs font-medium uppercase tracking-[0.14em] text-[var(--muted)]"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@company.com"
                className="w-full border-b border-[var(--border)] bg-transparent py-3 text-base text-[var(--fg)] placeholder:text-[var(--muted)]/50 focus:border-[var(--fg)] focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium uppercase tracking-[0.14em] text-[var(--muted)]"
              >
                Project Details
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about what you're building, timeline, and scope..."
                className="w-full resize-none border-b border-[var(--border)] bg-transparent py-3 text-base text-[var(--fg)] placeholder:text-[var(--muted)]/50 focus:border-[var(--fg)] focus:outline-none transition-colors"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-red-500">
                {error}
              </p>
            )}

            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--pill-bg)] px-7 py-3.5 text-sm font-medium text-[var(--pill-fg)] transition-opacity hover:opacity-85 cursor-pointer"
              >
                <span>Send inquiry</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
