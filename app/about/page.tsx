import type { Metadata } from "next";
import { portfolioData } from "@/data/portfolio";
import { DarkBanner, PageHero, PageTitle } from "@/components/PageParts";
import { Reveal } from "@/components/Reveal";
import { CtaSection, SectionHeading } from "@/components/Sections";

export const metadata: Metadata = {
  title: `Approach — ${portfolioData.profile.name}`,
  description: portfolioData.profile.bio[0],
};

const principles = [
  ["The product is the strategy.", "A beautiful interface that doesn't convert is a showcase, not a tool. Design and performance go hand in hand."],
  ["No shipping without measuring.", "Every release is tracked: Core Web Vitals, conversion and errors. I only optimise what I can see."],
  ["Modern stack. Deliberate choices.", "Next.js. TypeScript. Postgres. Not because they're trendy, but because they outlast trends. No plugins, no page builders."],
  ["AI speeds things up. Humans make the call.", "Speed is useless if you're heading the wrong way. Tools explore the options; experience picks the right one."],
  ["Real craft shows without showing off.", "Restraint is the hardest thing to design. Confident enough to whisper, not shout."],
];

const stack = ["Next.js", "TypeScript", "React", "Postgres", "Vercel"];

export default function AboutPage() {
  return (
    <>
      <PageTitle>Approach</PageTitle>
      <section className="mx-auto max-w-7xl px-6 pt-3">
        <PageHero
          title="Craft, accelerated."
          text="I use modern tools, AI included, to explore more directions and refine every detail. The decisions that matter, though, stay human."
        />
        <DarkBanner>
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
          >
            <div className="animate-marquee flex w-max items-center" style={{ animationDuration: "40s" }}>
              {Array.from({ length: 8 }).flatMap((_, c) =>
                stack.map((s) => (
                  <span
                    key={`${c}-${s}`}
                    className="font-display flex shrink-0 items-center px-6 text-base tracking-tight text-white/85 md:px-10 md:text-xl"
                  >
                    {s}
                  </span>
                ))
              )}
            </div>
          </div>
        </DarkBanner>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="The principles">{"My methods have changed.\nMy standards have risen."}</SectionHeading>
          <ol className="border-border mt-16 border-t">
            {principles.map(([title, text], i) => (
              <li key={title} className="border-border border-b">
                <Reveal>
                  <div className="grid grid-cols-1 gap-4 py-10 md:grid-cols-12 md:gap-8 md:py-12">
                    <span className="text-foreground-soft tracking-caption pt-2 text-xs tabular-nums md:col-span-1">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="md:col-span-9">
                      <h3 className="text-foreground text-2xl leading-tight tracking-tight text-balance">
                        {title}
                      </h3>
                      <p className="text-foreground-muted mt-3 max-w-2xl text-lg leading-relaxed">
                        {text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="The stack">{"The tools that carry me.\nChosen, not imposed."}</SectionHeading>
          <Reveal>
            <p className="text-foreground-muted mt-6 max-w-2xl text-lg leading-relaxed">
              Tools that meet my standards, project after project. Five choices, owned.
            </p>
          </Reveal>
          <ul className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4">
            {stack.map((s) => (
              <li key={s}>
                <Reveal>
                  <span className="text-foreground-muted flex items-center gap-2.5 text-base">
                    <span className="bg-foreground-soft size-1.5 rounded-full" />
                    {s}
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
