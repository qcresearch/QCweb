import type { Metadata } from "next";
import { contact } from "@/content/contact";
import { site } from "@/content/site";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContactDetails } from "@/components/sections/ContactDetails";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageTitle } from "@/components/sections/PageTitle";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} about study design, statistics, evidence synthesis, guidelines or research tooling.`,
};

export default function ContactPage() {
  return (
    <>
      <PageTitle title={contact.title} lede={contact.lede} />
      <Container className="grid gap-4 pt-12 lg:grid-cols-[2fr_3fr]">
        {site.contactFormUrl && site.contactEmail && (
          <ContactForm action={site.contactFormUrl} email={site.contactEmail} />
        )}
        <ContactDetails />
      </Container>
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
