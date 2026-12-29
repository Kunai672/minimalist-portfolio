import type { Metadata } from "next";
import { portfolioData } from "@/data/portfolio";
import { ClientMarquee } from "@/components/ClientMarquee";
import { PageTitle } from "@/components/PageParts";
import { Reveal } from "@/components/Reveal";
import { ProjectSlide } from "@/components/ProjectCard";
import { CtaSection, KpiSection, PillLink, SectionHeading } from "@/components/Sections";

export const metadata: Metadata = {
  title: `Services — ${portfolioData.profile.name}`,
  description: portfolioData.services.intro,
};

export default function ServicesPage() {
  const { services, projects } = portfolioData;
  return (
    <>
      <PageTitle count={services.items.length}>Services</PageTitle>
      <section className="mx-auto flex max-w-7xl flex-col justify-center px-6 pt-16 pb-6 text-center md:min-h-[86svh] md:pt-24">
        <Reveal>
          <h2 className="text-foreground mx-auto max-w-4xl text-[34px] leading-[1.05] tracking-tight text-balance md:text-[clamp(40px,min(7vh,4.4vw),88px)]">
            {services.heading.replace("\n", " ")}
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="text-foreground-muted mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-balance">
            {services.intro}
          </p>
        </Reveal>
        <Reveal delay={160} className="mt-8 flex justify-center">
          <div className="bg-surface inline-flex items-center gap-5 rounded-full p-1.5 sm:pl-5">
            <span className="text-foreground-muted hidden text-sm sm:inline">Build · Attract · Convert</span>
            <a
              href="/contact"
              className="bg-accent text-accent-foreground inline-flex h-9 items-center rounded-full px-4 text-sm whitespace-nowrap transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]"
            >
              Talk about your project
            </a>
          </div>
        </Reveal>
        <Reveal className="mt-16 md:mt-24">
          <p className="text-foreground-soft text-base">They trust me</p>
          <ClientMarquee />
        </Reveal>
      </section>

      <section className="py-24 md:py-40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-4xl text-center">
            <Reveal>
              <p className="text-foreground-soft text-lg md:text-xl">One developer</p>
            </Reveal>
            <h2 className="text-foreground mx-auto mt-6 max-w-5xl text-3xl leading-snug tracking-tight md:text-4xl">
              <Reveal as="span" className="block text-balance">
                The product, the performance and the conversion.
              </Reveal>
            </h2>
            <Reveal>
              <p className="text-foreground-muted mx-auto mt-10 max-w-3xl text-lg leading-relaxed">
                A website, an SEO plan, analytics: usually three providers who never talk to each other. With me, one person builds, optimises and measures. The site is designed for growth, growth is measured on the site, and every improvement shows up in the results.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
      <KpiSection />

      {services.items.map((s) => (
        <section key={s.slug} id={s.slug} className="scroll-mt-24 py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <SectionHeading eyebrow={s.eyebrow}>{s.heading}</SectionHeading>
          </div>
          <Reveal className="mx-auto mt-14 max-w-7xl md:mt-16">
            <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {s.projects.map((slug) => {
                const p = projects.find((x) => x.slug === slug)!;
                return <ProjectSlide key={slug} project={p} line={p.summary.split(".")[0] + "."} />;
              })}
            </div>
          </Reveal>
          <div className="mx-auto mt-16 max-w-7xl px-6 md:mt-20">
            <Reveal className="max-w-3xl">
              <p className="text-foreground-muted text-lg leading-relaxed">{s.body}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <li key={t} className="border-border text-foreground-muted rounded-full border px-3.5 py-1.5 text-sm">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="text-foreground-soft mt-6 text-sm">Engagement : {s.engagement}</p>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <PillLink href="/contact">Talk about your project</PillLink>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
