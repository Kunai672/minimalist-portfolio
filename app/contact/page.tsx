import type { Metadata } from "next";
import { portfolioData } from "@/data/portfolio";
import { ContactForm } from "@/components/ContactForm";
import { ContactBanner } from "@/components/ContactBanner";
import { PageHero, PageTitle } from "@/components/PageParts";

export const metadata: Metadata = {
  title: `Contact — ${portfolioData.profile.name}`,
  description: `Get in touch with ${portfolioData.profile.name}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageTitle>Contact</PageTitle>
      <section className="mx-auto max-w-7xl px-6 pt-3">
        <PageHero title="Let's talk." text="Does your project deserve real craft? Tell me about it." />
        <ContactBanner />
      </section>
      <ContactForm />
    </>
  );
}
