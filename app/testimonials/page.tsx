import type { Metadata } from "next";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { CtaSection } from "@/components/Sections";

export const metadata: Metadata = {
  title: `Testimonials — ${portfolioData.profile.name}`,
};

export default function TestimonialsPage() {
  const { testimonials } = portfolioData;
  return (
    <>
      <header>
        <div className="mx-auto max-w-7xl px-6 pt-16 md:pt-24">
          <Reveal>
            <p className="text-foreground-soft text-lg md:text-xl">Testimonials</p>
          </Reveal>
          <Reveal delay={60}>
            <h1 className="text-foreground mt-4 max-w-4xl text-[44px] leading-[1.02] tracking-tight text-balance md:text-[clamp(56px,6vw,88px)]">
              What my clients say.
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-foreground-muted mt-6 max-w-xl text-xl leading-relaxed">
              Words from the people I have built with, quoted as written.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <p className="text-foreground mt-10 flex items-center gap-3 text-base md:text-lg">
              <span aria-hidden="true" className="tracking-[0.15em]">★★★★★</span>
              5.0 out of 5 · {testimonials.items.length} reviews
            </p>
          </Reveal>
        </div>
      </header>
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 pt-8 md:pt-16">
          <Reveal>
            <h2 className="text-foreground max-w-5xl text-3xl leading-snug tracking-tight text-balance md:text-4xl">
              They trusted me with their project.
            </h2>
          </Reveal>
          <ul className="border-border mt-12 border-t md:mt-16">
            {testimonials.items.map((t) => (
              <li key={t.id} className="border-border border-b">
                <Reveal>
                  <figure className="grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:gap-8 md:py-14">
                    <figcaption className="md:col-span-4">
                      <p className="text-foreground text-[17px] font-semibold tracking-[-0.03em]">{t.company}</p>
                      <p className="text-foreground-muted mt-4 text-sm">
                        {t.author}, {t.role}
                      </p>
                    </figcaption>
                    <blockquote className="text-foreground max-w-2xl text-xl leading-relaxed md:col-span-8 md:text-2xl">
                      « {t.quote} »
                    </blockquote>
                  </figure>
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
