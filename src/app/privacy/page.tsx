import type { Metadata } from "next";
import { privacyNotice, privacyUpdated } from "@/content/legal";
import { site } from "@/content/site";
import { LegalTexts } from "@/components/sections/LegalTexts";
import { PageTitle } from "@/components/sections/PageTitle";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy",
  description: `Privacy notice for the ${site.name} website.`,
  robots: { index: false },
};

export default function PrivacyPage() {
  return (
    <>
      <PageTitle title="Privacy notice" />
      <Container className="pb-section">
        <div className="mx-auto max-w-[800px]">
          <p className="mt-4 text-center">
            <a href="#it" lang="it" className="underline underline-offset-4 hover:opacity-70">
              Leggi in italiano
            </a>
          </p>
          <LegalTexts texts={privacyNotice} />
          <p className="mt-12 text-small">
            Last updated: {privacyUpdated.en}. <span lang="it">Ultimo aggiornamento: {privacyUpdated.it}.</span>
          </p>
        </div>
      </Container>
    </>
  );
}
