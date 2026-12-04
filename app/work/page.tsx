import type { Metadata } from "next";
import { portfolioData } from "@/data/portfolio";
import { WorkGrid } from "@/components/WorkGrid";

export const metadata: Metadata = {
  title: `Work — ${portfolioData.profile.name}`,
  description: "Selected design engineering and digital product case studies.",
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24">
      <div className="mb-14 max-w-2xl space-y-4">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
          Selected Work
        </p>
        <h1 className="text-4xl font-medium tracking-[-0.04em] leading-[1.05] sm:text-6xl">
          Crafted for clarity, speed, and longevity.
        </h1>
      </div>

      <WorkGrid projects={portfolioData.projects} />
    </div>
  );
}
