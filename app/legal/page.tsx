import { PageTitle } from "@/components/PageParts";
import { portfolioData } from "@/data/portfolio";

export const metadata = { title: "Legal notice" };

export default function LegalPage() {
  const { profile } = portfolioData;
  return (
    <>
      <PageTitle>Legal</PageTitle>
      <section className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <p className="text-foreground-muted text-lg leading-relaxed">
          {profile.name}, independent developer based in {profile.locationFull}. Contact: {profile.email}.
        </p>
      </section>
    </>
  );
}
