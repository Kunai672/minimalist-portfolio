import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { HomeIntroStage } from "@/components/HomeIntroStage";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CapabilitiesMarquee } from "@/components/CapabilitiesMarquee";

export default function HomePage() {
  const { approach, kpis, cta, profile } = portfolioData;

  return (
    <>
      <HomeIntroStage />

      <TestimonialsSection />

      <CapabilitiesMarquee />

      {/* 01 / 02 / 03 Numbered Approach List */}
      <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32">
        <h2 className="max-w-2xl whitespace-pre-line text-[2rem] font-medium tracking-[-0.035em] leading-[1.06] sm:text-[3.25rem] mb-16">
          {approach.heading}
        </h2>

        <div className="border-t border-[var(--border)]">
          {approach.items.map((item) => (
            <div
              key={item.number}
              className="group grid grid-cols-1 gap-4 border-b border-[var(--border)] py-9 sm:grid-cols-12 sm:items-baseline sm:gap-8 sm:py-12 transition-colors hover:bg-[var(--fg)]/[0.02] -mx-5 px-5 sm:-mx-8 sm:px-8"
            >
              <span className="text-xs font-medium tabular-nums text-[var(--muted)] sm:col-span-2 transition-colors group-hover:text-[var(--fg)]">
                {item.number}
              </span>
              <h3 className="text-2xl font-medium tracking-tight sm:col-span-4 sm:text-[1.75rem]">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--muted)] sm:col-span-6 sm:text-[0.9375rem]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/about"
            className="inline-flex items-center gap-1 text-sm font-medium text-[var(--fg)] underline decoration-[var(--border)] underline-offset-4 transition-opacity hover:opacity-70"
          >
            <span>Explore my approach</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 3-Column KPI Metrics Grid */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32">
          <h2 className="text-[2rem] font-medium tracking-[-0.035em] leading-[1.08] sm:text-[3.25rem] mb-16">
            {kpis.heading}
          </h2>

          <div className="grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-8">
            {kpis.items.map((kpi) => (
              <div key={kpi.value} className="space-y-3">
                <p className="text-[3.5rem] font-medium tracking-[-0.04em] tabular-nums leading-none sm:text-[4.5rem] lg:text-[5.5rem]">
                  {kpi.value}
                </p>
                <p className="max-w-xs text-sm leading-relaxed text-[var(--muted)]">
                  {kpi.linkSlug ? (
                    <Link
                      href={`/work/${kpi.linkSlug}`}
                      className="underline decoration-[var(--border)] underline-offset-4 transition-colors hover:text-[var(--fg)]"
                    >
                      {kpi.caption}
                    </Link>
                  ) : (
                    kpi.caption
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Conversion CTA */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto max-w-[1440px] px-5 py-28 sm:px-8 sm:py-36">
          <h2 className="max-w-2xl text-[2.5rem] font-medium tracking-[-0.04em] leading-[1.05] sm:text-[3.75rem] mb-12">
            {cta.heading}
          </h2>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--pill-bg)] px-7 py-3.5 text-sm font-medium text-[var(--pill-fg)] transition-opacity hover:opacity-85"
            >
              <span>{cta.buttonLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="text-sm font-medium text-[var(--fg)] underline decoration-[var(--border)] underline-offset-4 transition-opacity hover:opacity-70"
            >
              {profile.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
