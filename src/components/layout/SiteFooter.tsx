import Link from "next/link";
import { footerColumns } from "@/content/nav";
import { site } from "@/content/site";
import { QMark } from "@/components/brand/QMark";
import { Container } from "@/components/ui/Container";

/** Dark footer: Q mark + rule, description, three link columns, company details. */
export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-night text-cream">
      <Container className="pb-6 pt-10">
        <div className="flex items-end gap-3">
          <Link href="/" aria-label="Quantum Care, home" className="shrink-0">
            <QMark className="h-11 w-auto" />
          </Link>
          <div className="h-[6px] flex-1 bg-cream" />
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-[3fr_1fr_1fr_1fr]">
          <p className="max-w-[32em] max-sm:col-span-2 sm:max-lg:col-span-3">
            {site.description}
          </p>
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h2 className="text-small font-bold uppercase">{col.title}</h2>
              <ul className="mt-4 space-y-1">
                {col.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="font-normal transition-opacity hover:opacity-70"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 h-[6px] bg-cream" />
        <div className="mt-5 flex flex-wrap justify-between gap-x-6 gap-y-2 text-small font-normal">
          <p className="basis-full">
            {[
              site.legal.fullName,
              `Registered office: ${site.legal.registeredOffice}`,
              `VAT no. (P.IVA), tax code and ${site.legal.companiesRegister} no. ${site.legal.vatNumber}`,
              site.legal.reaNumber && `REA ${site.legal.reaNumber}`,
              `Share capital ${site.legal.paidUpCapital} fully paid up`,
              `PEC ${site.legal.pec}`,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
