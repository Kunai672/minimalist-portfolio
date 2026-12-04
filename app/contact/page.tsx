import type { Metadata } from "next";
import { portfolioData } from "@/data/portfolio";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: `Contact — ${portfolioData.profile.name}`,
  description: `Get in touch with ${portfolioData.profile.name}.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24">
      <ContactForm />
    </div>
  );
}
