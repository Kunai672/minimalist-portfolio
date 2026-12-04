import { HomeIntroStage } from "@/components/HomeIntroStage";
import { ClientMarquee } from "@/components/ClientMarquee";
import { Reveal } from "@/components/Reveal";
import {
  ApproachList,
  CtaSection,
  KpiSection,
  SectionHeading,
  TextLink,
} from "@/components/Sections";
import { portfolioData } from "@/data/portfolio";

export default function HomePage() {
  const { approach } = portfolioData;

  return (
    <>
      <HomeIntroStage />
      <div id="apres-hero" />

      <section className="bg-background relative z-10 pt-6 pb-2 md:-mt-[14vh] md:pt-10">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <p className="text-foreground-soft text-lg md:text-xl">
              They trust me
            </p>
          </Reveal>
          <div className="mt-4 md:mt-6">
            <ClientMarquee />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading>{approach.heading}</SectionHeading>
          <div className="mt-16">
            <ApproachList />
          </div>
          <div className="mt-12">
            <TextLink href="/about">View my approach</TextLink>
          </div>
        </div>
      </section>

      <KpiSection />
      <CtaSection />
    </>
  );
}
