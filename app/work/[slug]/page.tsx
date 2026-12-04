import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { ProjectArtwork } from "@/components/ProjectArtwork";

export function generateStaticParams() {
  return portfolioData.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioData.projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — ${portfolioData.profile.name}`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = portfolioData.projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = portfolioData.projects[index];
  const nextProject =
    portfolioData.projects[(index + 1) % portfolioData.projects.length];

  return (
    <article className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-20">
      <Link
        href="/work"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--fg)] mb-10"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>All work</span>
      </Link>

      {/* Header */}
      <header className="max-w-4xl space-y-5 mb-12">
        <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{project.year}</span>
        </div>
        <h1 className="text-4xl font-medium tracking-[-0.04em] leading-[1.04] sm:text-6xl">
          {project.title}
        </h1>
        <p className="text-lg leading-relaxed text-[var(--muted)] sm:text-xl max-w-2xl">
          {project.summary}
        </p>
      </header>

      {/* Hero Artwork */}
      <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--border)] mb-14">
        <ProjectArtwork project={project} className="h-full w-full" />
      </div>

      {/* Metadata Strip */}
      <div className="grid grid-cols-2 gap-6 border-y border-[var(--border)] py-8 sm:grid-cols-4 mb-16">
        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-[var(--muted)] mb-1.5">
            Client
          </p>
          <p className="text-sm font-medium">{project.client}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-[var(--muted)] mb-1.5">
            Role
          </p>
          <p className="text-sm font-medium">{project.role}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-[var(--muted)] mb-1.5">
            Year
          </p>
          <p className="text-sm font-medium tabular-nums">{project.year}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-[var(--muted)] mb-1.5">
            Stack
          </p>
          <p className="text-sm font-medium">{project.stack.join(", ")}</p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 mb-20">
        {project.metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-[var(--border)] p-6 sm:p-8"
          >
            <p className="text-4xl font-medium tracking-[-0.03em] tabular-nums sm:text-5xl mb-2">
              {metric.value}
            </p>
            <p className="text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
              {metric.label}
            </p>
          </div>
        ))}
      </div>

      {/* Narrative */}
      <div className="mx-auto max-w-3xl space-y-12 mb-24">
        <section className="space-y-3">
          <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
            01 · The Challenge
          </h2>
          <p className="text-base leading-relaxed sm:text-lg">
            {project.challenge}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
            02 · The Solution
          </h2>
          <p className="text-base leading-relaxed sm:text-lg">
            {project.solution}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
            03 · The Outcome
          </h2>
          <p className="text-base leading-relaxed sm:text-lg">
            {project.outcome}
          </p>
        </section>

        {project.liveUrl && (
          <div className="pt-4">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--pill-bg)] px-6 py-3 text-sm font-medium text-[var(--pill-fg)] transition-opacity hover:opacity-85"
            >
              <span>Visit live project</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>

      {/* Next Project */}
      <div className="border-t border-[var(--border)] pt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)] mb-1">
            Next case study
          </p>
          <Link
            href={`/work/${nextProject.slug}`}
            className="text-2xl font-medium tracking-tight hover:opacity-70 transition-opacity sm:text-3xl"
          >
            {nextProject.title}
          </Link>
        </div>
        <Link
          href={`/work/${nextProject.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium underline decoration-[var(--border)] underline-offset-4 hover:opacity-70"
        >
          <span>Read case study</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
