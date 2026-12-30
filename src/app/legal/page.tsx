import type { Metadata } from "next";
import { legalNotice, legalRows } from "@/content/legal";
import { site } from "@/content/site";
import { LegalTexts } from "@/components/sections/LegalTexts";
import { PageTitle } from "@/components/sections/PageTitle";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Legal notice",
  description: `Company information for ${site.legalName}`,
  robots: { index: false },
};

/** Company details and terms of use; what is required and why: docs/COMPLIANCE.md. */
export default function LegalPage() {
  return (
    <>
      <PageTitle title="Legal notice" />
      <Container className="pb-section pt-12">
        <div className="mx-auto max-w-[800px]">
          <dl className="border-t-[6px] border-purple">
            {legalRows.map((row) => (
              <div
                key={row.en}
                className="grid gap-x-6 border-b-[6px] border-purple py-2.5 sm:grid-cols-[2fr_3fr]"
              >
                <dt className="font-bold">
                  {row.en}
                  {row.it !== row.en && (
                    <span lang="it" className="block text-small font-normal">
                      {row.it}
                    </span>
                  )}
                </dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
          <LegalTexts texts={legalNotice} />
        </div>
      </Container>
    </>
  );
}
