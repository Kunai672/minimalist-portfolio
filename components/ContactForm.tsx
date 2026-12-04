"use client";

import { useState } from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";

const projectTypes = ["Website", "Web app", "Online store", "Performance audit", "Other"];
const budgets = ["$2,000 to $5,000", "$5,000 to $10,000", "$10,000 to $20,000", "Over $20,000", "I don't know yet"];

const line =
  "border-foreground/35 focus:border-foreground placeholder:text-foreground/35 text-foreground w-full border-0 border-b bg-transparent px-0 pt-1 pb-3 text-lg outline-none transition-colors";

function Chips({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="text-foreground-muted text-sm">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            onClick={() => onChange(value === o ? "" : o)}
            className={`focus-visible:outline-foreground h-10 cursor-pointer rounded-full px-3.5 text-sm transition-[background-color,color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] ${
              value === o
                ? "bg-foreground text-background"
                : "bg-background text-foreground hover:bg-border"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function ContactForm() {
  const { profile } = portfolioData;
  const [f, setF] = useState({ name: "", email: "", company: "", message: "" });
  const [type, setType] = useState("");
  const [budget, setBudget] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF((v) => ({ ...v, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name.trim() || !f.email.trim() || !f.message.trim())
      return setError("Please fill out your name, email and project details.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email))
      return setError("Please enter a valid email address.");
    setError("");
    const body = `${f.message}\n\n${f.name}${f.company ? ` - ${f.company}` : ""}\nType: ${type || "-"}\nBudget: ${budget || "-"}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      `Project inquiry from ${f.name}`
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-foreground-muted max-w-sm text-lg leading-relaxed lg:pt-[2.6rem]">
              Describe your project. If it fits what I do well, I&apos;ll offer you a 30-minute call within 24 business hours. No sales pitch: just a straight conversation.
            </p>
            <p className="text-foreground-soft mt-12 text-base">Email me directly</p>
            <a
              href={`mailto:${profile.email}`}
              className="text-foreground hover:text-foreground-muted mt-6 inline-flex items-baseline gap-2 text-2xl tracking-tight transition-colors duration-200"
            >
              {profile.email}
            </a>
            <dl className="border-border mt-16 border-t">
              <div className="border-border flex items-baseline justify-between gap-6 border-b py-5">
                <dt className="text-foreground-soft text-base">Based in</dt>
                <dd className="text-foreground text-sm">{profile.locationFull}</dd>
              </div>
              <div className="border-border flex items-baseline justify-between gap-6 border-b py-5">
                <dt className="text-foreground-soft text-base">Response time</dt>
                <dd className="text-foreground text-sm">Within 24 business hours</dd>
              </div>
            </dl>
          </div>

          <div className="bg-surface rounded-3xl p-7 md:p-10">
            <h2 className="text-foreground max-w-md text-2xl leading-snug tracking-tight md:text-3xl">
              Tell me about your project
            </h2>
            <form noValidate onSubmit={submit} className="mt-12 flex flex-col gap-10">
              <label className="flex flex-col gap-2">
                <span className="text-foreground-muted text-sm">Full name</span>
                <input className={line} placeholder="Jane Doe" autoComplete="name" value={f.name} onChange={set("name")} />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-foreground-muted text-sm">Email</span>
                <input className={line} type="email" placeholder="jane@example.com" autoComplete="email" value={f.email} onChange={set("email")} />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-foreground-muted text-sm">Company (optional)</span>
                <input className={line} placeholder="Acme Inc." autoComplete="organization" value={f.company} onChange={set("company")} />
              </label>
              <Chips legend="Project type" options={projectTypes} value={type} onChange={setType} />
              <Chips legend="Estimated budget" options={budgets} value={budget} onChange={setBudget} />
              <label className="flex flex-col gap-2">
                <span className="text-foreground-muted text-sm">Your project in a few lines</span>
                <textarea
                  rows={4}
                  placeholder="Context, goal, timeline…"
                  value={f.message}
                  onChange={set("message")}
                  className={`${line} resize-none`}
                />
              </label>
              {error && (
                <p role="alert" className="text-sm text-red-500">
                  {error}
                </p>
              )}
              <button
                type="submit"
                className="group bg-foreground text-background focus-visible:outline-foreground inline-flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-base transition-[transform,opacity] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:opacity-90 active:scale-[0.97]"
              >
                {sent ? "Opening your mail app…" : "Send my request"}
                <span aria-hidden="true" className="transition-transform duration-150 group-hover:translate-x-0.5">
                  →
                </span>
              </button>
              <p className="text-foreground-muted -mt-4 text-xs leading-relaxed">
                Your details are only used to reply to you. See the{" "}
                <Link
                  href="/privacy"
                  className="hover:text-foreground underline decoration-current/30 underline-offset-4 transition-colors"
                >
                  privacy policy
                </Link>
                .
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
