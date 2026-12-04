import { PageTitle } from "@/components/PageParts";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <>
      <PageTitle>Privacy</PageTitle>
      <section className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <p className="text-foreground-muted text-lg leading-relaxed">
          This site does not use tracking cookies. Messages sent through the contact form are used only to reply to you and are never shared with third parties.
        </p>
      </section>
    </>
  );
}
