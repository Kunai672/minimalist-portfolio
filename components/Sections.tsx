import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { Arrow } from "./Arrow";

export function SectionHeading({
  children,
  eyebrow,
}: {
  children: string;
  eyebrow?: string;
}) {
  return (
    <>
      {eyebrow && (
        <Reveal>
          <p className="text-foreground-soft text-lg md:text-xl">{eyebrow}</p>
        </Reveal>
      )}
      <h2 className="text-foreground mt-6 max-w-5xl text-3xl leading-snug tracking-tight md:text-4xl">
        {children.split("\n").map((line, i) => (
          <Reveal as="span" key={line} delay={i * 80} className="block text-balance">
            {line}
          </Reveal>
        ))}
      </h2>
    </>
  );
}

export function KpiSection() {
  const { kpis } = portfolioData;
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading>{kpis.heading}</SectionHeading>
        <div className="mt-16">
          <div className="grid grid-cols-1 gap-y-12 md:grid-cols-3 md:gap-x-12">
            {kpis.items.map((kpi, i) => (
              <Reveal key={kpi.caption} delay={i * 100}>
                <p className="font-display text-foreground text-3xl leading-[0.95] tracking-tight tabular-nums md:text-4xl">
                  {"prefix" in kpi ? kpi.prefix : ""}
                  <span>{kpi.value}</span>
                  <span>{kpi.unit}</span>
                </p>
                <p className="text-foreground-muted mt-5 max-w-[30ch] text-[17px] leading-snug">
                  {kpi.linkSlug ? (
                    <Link
                      href={`/work/${kpi.linkSlug}`}
                      className="decoration-current/30 underline underline-offset-4 transition-[text-decoration-color] hover:decoration-current"
                    >
                      {kpi.caption}
                    </Link>
                  ) : (
                    kpi.caption
                  )}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PillLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group bg-foreground text-background focus-visible:outline-foreground inline-flex h-12 items-center gap-2 rounded-full px-6 text-[14px] transition-[transform,opacity] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.97]"
    >
      {children}
      <Arrow />
    </Link>
  );
}

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group text-foreground inline-flex items-center gap-1.5 text-[16px] underline-offset-4 hover:underline"
    >
      {children}
      <Arrow />
    </Link>
  );
}

export function CtaSection() {
  const { cta, profile } = portfolioData;
  return (
    <section>
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <Reveal>
          <h2 className="text-foreground max-w-4xl text-[clamp(36px,4.6vw,68px)] leading-[1.02] tracking-tight text-balance">
            {cta.heading}
          </h2>
        </Reveal>
        <Reveal delay={100} className="mt-10">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
            <PillLink href="/contact">{cta.buttonLabel}</PillLink>
            <a
              href={`mailto:${profile.email}`}
              className="text-foreground-muted hover:text-foreground text-[14px] underline decoration-current/30 underline-offset-4 transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]"
            >
              {profile.email}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ApproachList() {
  const { approach } = portfolioData;
  return (
    <ul className="border-border border-t">
      {approach.items.map((item, i) => (
        <li key={item.number} className="border-border border-b">
          <Reveal delay={i * 60}>
            <div className="grid grid-cols-1 gap-4 py-10 md:grid-cols-12 md:items-baseline md:gap-8 md:py-14">
              <span className="text-foreground-soft tracking-caption text-[14px] md:col-span-1">
                {item.number}
              </span>
              <h3 className="text-foreground text-2xl tracking-tight md:col-span-3 md:text-3xl">
                {item.title}
              </h3>
              <p className="text-foreground-muted max-w-xl text-[17px] leading-relaxed md:col-span-8">
                {item.description}
              </p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
