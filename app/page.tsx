import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { HomeIntroStage } from "@/components/HomeIntroStage";
import { CapabilitiesMarquee } from "@/components/CapabilitiesMarquee";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { AnimatedMetric } from "@/components/AnimatedMetric";

export default function HomePage() {
  const { approach, kpis, cta, profile } = portfolioData;

  return (
    <>
      <HomeIntroStage />

      <CapabilitiesMarquee />

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mb-10 flex flex-col gap-6 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
              Selected work · 2023—25
            </p>
            <h2 className="text-[2rem] font-medium tracking-[-0.04em] leading-[1.05] sm:text-[3.25rem]">
              A few projects, shaped with care.
            </h2>
          </div>
          <Link
            href="/work"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-[var(--fg)] underline decoration-[var(--border)] underline-offset-4 transition-opacity hover:opacity-65"
          >
            <span>View all work</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioData.projects.slice(0, 3).map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="group block"
            >
              <div className="aspect-[16/11] overflow-hidden rounded-[10px] border border-[var(--border)]">
                <ProjectArtwork
                  project={project}
                  showLabels={false}
                  className="h-full w-full transition-transform duration-500 group-hover:scale-[1.025]"
                />
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-medium tracking-tight">{project.title}</h3>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    {project.client} <span aria-hidden="true">·</span> {project.category}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)]" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section
        aria-label="Selected collaborations"
        className="border-y border-[var(--border)] py-8 sm:py-10"
      >
        <div className="mx-auto mb-6 max-w-[1440px] px-5 sm:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
            Selected collaborations
          </p>
        </div>
        <div className="overflow-hidden">
          <div className="animate-marquee flex w-max items-center">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className="flex shrink-0 items-center"
              >
                {portfolioData.projects.map((project) => (
                  <span
                    key={`${copy}-${project.client}`}
                    className="flex items-center whitespace-nowrap text-lg font-medium tracking-[-0.035em] text-[var(--fg)]/50 sm:text-2xl"
                  >
                    {project.client}
                    <span
                      aria-hidden="true"
                      className="mx-7 h-1 w-1 shrink-0 rounded-full bg-[var(--muted)]/50 sm:mx-10"
                    />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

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

          <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
            {kpis.items.map((kpi) => (
              <div key={kpi.value} className="space-y-3">
                <p className="text-[3.5rem] font-medium tracking-[-0.04em] tabular-nums leading-none md:text-[4rem] lg:text-[5rem] xl:text-[5.5rem]">
                  <AnimatedMetric value={kpi.value} />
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
