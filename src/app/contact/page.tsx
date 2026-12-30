import type { Metadata } from "next";
import { contact } from "@/content/contact";
import { site } from "@/content/site";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContactTables, StartSection } from "@/components/sections/ContactSections";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageTitle } from "@/components/sections/PageTitle";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} about study design, statistics, evidence synthesis, guidelines or research tooling.`,
};

export default function ContactPage() {
  return (
    <>
      <PageTitle title={contact.title} lede={contact.lede} />
      <ContactTables />
      {site.contactFormUrl && site.contactEmail && (
        <ContactForm action={site.contactFormUrl} email={site.contactEmail} />
      )}
      {site.contactEmail && <StartSection />}
      <CtaBand
        heading={contact.faq.heading}
        body={contact.faq.body}
        buttonLabel={contact.faq.buttonLabel}
        href={contact.faq.href}
        className="mt-section"
      />
    </>
  );
}
