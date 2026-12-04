import type { Metadata } from "next";
import { portfolioData } from "@/data/portfolio";
import { PageTitle } from "@/components/PageParts";
import { JournalList } from "@/components/JournalList";
import { CtaSection } from "@/components/Sections";

export const metadata: Metadata = {
  title: `Journal — ${portfolioData.profile.name}`,
  description: "Field notes, technical perspectives, methods.",
};

export default function JournalPage() {
  const { journal } = portfolioData;
  return (
    <>
      <PageTitle count={journal.length}>Journal</PageTitle>
      <section className="mx-auto flex max-w-7xl flex-col justify-center px-6 pt-16 pb-6 text-center md:pt-24">
        <p className="text-foreground-muted mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-balance">
          Field notes, technical perspectives, methods. What I learn, project after project.
        </p>
      </section>
      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <JournalList posts={journal} />
        </div>
      </section>
      <CtaSection />
    </>
  );
}
