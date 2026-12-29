import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { portfolioData } from "@/data/portfolio";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { ProjectSlide } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { Arrow } from "@/components/Arrow";
import { CtaSection } from "@/components/Sections";

export function generateStaticParams() {
  return portfolioData.projects.map((p) => ({ slug: p.slug }));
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
    title: `${project.client} — ${portfolioData.profile.name}`,
    description: project.summary,
  };
}

async function CaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { projects } = portfolioData;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pt-3">
        <div className="pt-12 pb-12 text-center md:pt-20 md:pb-16">
          <Reveal>
            <h1 className="text-foreground mx-auto max-w-4xl text-[34px] leading-[1.05] tracking-tight text-balance md:text-[clamp(40px,min(7vh,4.4vw),88px)]">
              {project.client}
            </h1>
          </Reveal>
          <Reveal delay={80}>
            <p className="text-foreground-muted mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-balance">
              {project.summary}
            </p>
          </Reveal>
          <Reveal delay={160} className="mt-8 flex justify-center">
            <div className="bg-surface inline-flex max-w-full flex-col items-center gap-3 rounded-[24px] p-1.5 pt-3.5 md:flex-row md:gap-5 md:rounded-full md:pt-1.5 md:pl-5">
              <ul className="text-foreground-muted flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 px-4 text-sm leading-snug md:flex-nowrap md:px-0">
                {[project.category, project.role, project.year].map((x, i) => (
                  <li key={x} className="flex items-center gap-x-2">
                    {i > 0 && (
                      <span aria-hidden="true" className="text-foreground/25">
                        /
                      </span>
                    )}
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-accent text-accent-foreground inline-flex h-9 w-full shrink-0 items-center justify-center gap-1.5 rounded-full px-4 text-sm whitespace-nowrap md:w-auto"
                >
                  Visit the site
                  <Arrow />
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div
            className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl px-[6%] md:aspect-[16/10]"
            style={{ backgroundColor: project.accentBg }}
          >
            <div className="aspect-video w-full overflow-hidden rounded-[clamp(6px,1vw,14px)] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] ring-1 ring-beige/15">
              <ProjectArtwork project={project} showLabels={false} large className="h-full w-full" />
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-20 md:grid-cols-3 md:gap-10 md:py-32">
        <Reveal>
          <p className="text-foreground-muted text-lg">The project</p>
        </Reveal>
        <Reveal className="md:col-span-2">
          <h2 className="font-display text-foreground text-[28px] leading-[1.1] tracking-tight text-balance md:text-4xl">
            {project.metrics[0].value} {project.metrics[0].label.toLowerCase()}.
          </h2>
          <p className="text-foreground-muted mt-6 max-w-2xl text-lg leading-relaxed">{project.challenge}</p>
          <p className="text-foreground-muted mt-6 max-w-2xl text-lg leading-relaxed">{project.solution}</p>
        </Reveal>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <p className="text-foreground-soft text-lg md:text-xl">The impact in numbers</p>
          </Reveal>
        </div>
        <div className="mx-auto mt-12 grid max-w-7xl grid-cols-1 gap-4 px-6 md:mt-16 md:grid-cols-3">
          {project.metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 80}>
              <div className="bg-surface flex h-full flex-col justify-between gap-10 rounded-3xl p-8 md:p-10">
                <p className="text-foreground font-display text-3xl leading-[0.95] tracking-tight md:text-4xl">{m.value}</p>
                <p className="text-foreground-muted max-w-[28ch] text-base leading-snug">{m.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-20 md:grid-cols-3 md:gap-10 md:py-28">
        <Reveal>
          <p className="text-foreground-muted text-lg">The outcome</p>
        </Reveal>
        <Reveal className="md:col-span-2">
          <p className="text-foreground max-w-2xl text-xl leading-relaxed md:text-2xl">{project.outcome}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <li key={t} className="border-border text-foreground-muted rounded-full border px-3.5 py-1.5 text-sm">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <p className="text-foreground-soft text-lg md:text-xl">Next project</p>
          </Reveal>
        </div>
        <div className="mx-auto mt-10 flex max-w-7xl px-6">
          <ProjectSlide project={next} line={next.summary.split(".")[0] + "."} />
        </div>
        <div className="mx-auto mt-10 max-w-7xl px-6">
          <Link
            href="/work"
            className="group text-foreground inline-flex items-center gap-1.5 text-[16px] underline-offset-4 hover:underline"
          >
            All work
            <Arrow />
          </Link>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense>
      <CaseStudy params={params} />
    </Suspense>
  );
}
