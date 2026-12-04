import type { Metadata } from "next";
import { portfolioData } from "@/data/portfolio";
import { WorkGrid } from "@/components/WorkGrid";
import { PageHero, PageTitle } from "@/components/PageParts";
import { CtaSection } from "@/components/Sections";

export const metadata: Metadata = {
  title: `Work — ${portfolioData.profile.name}`,
  description: "Selected websites, platforms and products. The proof, in detail.",
};

export default function WorkPage() {
  const { projects } = portfolioData;
  return (
    <>
      <PageTitle count={projects.length}>Work</PageTitle>
      <section className="mx-auto max-w-7xl px-6 pt-15 pb-24 md:pt-23 md:pb-32">
        <PageHero
          title="Selected work. The proof, in detail."
          text="Websites, web platforms and products. Every project is documented: the context, the decisions, the results."
          className="pb-12 md:pb-16"
        />
        <WorkGrid projects={projects} />
      </section>
      <CtaSection />
    </>
  );
}
