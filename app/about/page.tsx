import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `About — ${portfolioData.profile.name}`,
  description: portfolioData.profile.bio[0],
};

export default function AboutPage() {
  const { profile, approach, capabilitiesMarquee, cta } = portfolioData;

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24">
      {/* Intro */}
      <section className="max-w-3xl space-y-6 mb-20">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
          About · {profile.role}
        </p>
        <h1 className="text-4xl font-medium tracking-[-0.04em] leading-[1.05] sm:text-6xl">
          {profile.tagline}
        </h1>
        <div className="space-y-4 pt-4 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
          {profile.bio.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Detailed Approach */}
      <section className="border-t border-[var(--border)] pt-16 mb-20">
        <h2 className="text-2xl font-medium tracking-[-0.03em] sm:text-4xl mb-12">
          How I work
        </h2>

        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {approach.items.map((item) => (
            <div
              key={item.number}
              className="grid grid-cols-1 gap-6 py-10 sm:grid-cols-12 sm:gap-8"
            >
              <span className="text-xs font-medium tabular-nums text-[var(--muted)] sm:col-span-2">
                {item.number}
              </span>
              <div className="sm:col-span-4">
                <h3 className="text-2xl font-medium tracking-tight">
                  {item.title}
                </h3>
              </div>
              <div className="space-y-4 sm:col-span-6">
                <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                  {item.description}
                </p>
                <ul className="space-y-1.5 text-sm text-[var(--fg)]/85">
                  {item.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-[var(--muted)]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section className="mb-24">
        <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)] mb-6">
          Tools &amp; disciplines
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {capabilitiesMarquee.map((cap) => (
            <span
              key={cap}
              className="rounded-full border border-[var(--border)] px-4 py-2 text-sm"
            >
              {cap}
            </span>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[var(--border)] pt-16">
        <h2 className="text-3xl font-medium tracking-[-0.035em] sm:text-5xl mb-8">
          {cta.heading}
        </h2>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--pill-bg)] px-7 py-3.5 text-sm font-medium text-[var(--pill-fg)] transition-opacity hover:opacity-85"
        >
          <span>{cta.buttonLabel}</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
