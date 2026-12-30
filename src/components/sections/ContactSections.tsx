import { contact } from "@/content/contact";
import { pillars } from "@/content/pillars";
import { site } from "@/content/site";
import type { ContactEntry, Pillar } from "@/content/types";
import { Container } from "@/components/ui/Container";
import { LineButton } from "@/components/ui/LineButton";
import { Eyebrow, SerifHeading, SideNote, toneClass } from "@/components/ui/Text";
import { mailto } from "@/lib/mailto";

/** Two ruled tables: contacts (purple rules) and social links (sand rules). */
export function ContactTables() {
  const { contactEmail, contactPhone, legal } = site;
  const contacts: ContactEntry[] = [
    ...(contactEmail ? [{ label: "E-mail", value: contactEmail, href: `mailto:${contactEmail}` }] : []),
    ...(contactPhone
      ? [{ label: "Phone", value: contactPhone, href: `tel:${contactPhone.replace(/\s/g, "")}` }]
      : []),
    { label: "PEC (certified e-mail)", value: legal.pec, href: `mailto:${legal.pec}` },
    { label: "Office", value: legal.registeredOffice },
  ];
  return (
    <Container as="section" className="mt-16 grid items-start gap-x-16 gap-y-12 lg:grid-cols-[3fr_2fr]">
      <Table rows={contacts} rule="border-purple" underline />
      <Table rows={site.social} rule="border-sand" />
    </Container>
  );
}

function Table({ rows, rule, underline = false }: { rows: ContactEntry[]; rule: string; underline?: boolean }) {
  return (
    <dl className={`border-t-[6px] ${rule}`}>
      {rows.map((r) => (
        <div
          key={r.label}
          className={`flex items-baseline justify-between gap-x-6 border-b-[6px] py-2.5 text-lead max-sm:flex-col max-sm:gap-0 ${rule}`}
        >
          <dt className="font-bold">{r.label}</dt>
          <dd className="sm:text-right">
            {r.href ? (
              <a
                href={r.href}
                className={`hover:opacity-70 ${underline ? "underline underline-offset-[6px]" : ""}`}
                {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {r.value}
              </a>
            ) : (
              r.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** "You don't know from where to start?" + one card per service area, each opening an e-mail. */
export function StartSection() {
  return (
    <Container as="section" className="pt-section">
      <div className="grid items-end gap-x-4 gap-y-6 lg:grid-cols-3">
        <SerifHeading text={contact.start.title} className="lg:col-span-2" />
        <SideNote>{contact.start.note}</SideNote>
      </div>
      <ul className="mt-10 grid gap-4 lg:grid-cols-3">
        {pillars.map((p) => (
          <ContactCard key={p.slug} pillar={p} />
        ))}
      </ul>
    </Container>
  );
}

function ContactCard({ pillar }: { pillar: Pillar }) {
  return (
    <li className={`row-span-4 grid grid-rows-subgrid gap-y-0 p-[clamp(1.25rem,1.9vw,1.75rem)] ${toneClass[pillar.tone]}`}>
      <Eyebrow>{pillar.eyebrow}</Eyebrow>
      <h3 className="mt-4 text-heading font-bold tracking-[-0.01em] text-card-title">
        {pillar.shortTitle}
      </h3>
      <p className="mt-12 font-normal">{pillar.cta.body}</p>
      <div className="mt-8">
        <LineButton href={mailto(pillar.cta.mailSubject)}>{pillar.cta.buttonLabel}</LineButton>
      </div>
    </li>
  );
}
