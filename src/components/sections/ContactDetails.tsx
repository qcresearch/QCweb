import { site } from "@/content/site";
import type { ContactEntry } from "@/content/types";

/** Ruled table of the company's contacts and public profiles. */
export function ContactDetails() {
  const { contactEmail, contactPhone, legal, social } = site;
  const rows: ContactEntry[] = [
    ...(contactEmail ? [{ label: "E-mail", value: contactEmail, href: `mailto:${contactEmail}` }] : []),
    ...(contactPhone
      ? [{ label: "Phone", value: contactPhone, href: `tel:${contactPhone.replace(/\s/g, "")}` }]
      : []),
    { label: "PEC (certified e-mail)", value: legal.pec, href: `mailto:${legal.pec}` },
    { label: "Office", value: legal.registeredOffice },
    ...social,
  ];
  return (
    <dl className="border-t-[4px] border-purple">
      {rows.map((r) => (
        <div
          key={r.label}
          className="flex items-baseline justify-between gap-x-6 border-b-[4px] border-purple py-2.5 max-sm:flex-col"
        >
          <dt className="shrink-0 font-bold">{r.label}</dt>
          <dd className="sm:text-right">
            {r.href ? (
              <a
                href={r.href}
                className="underline underline-offset-4 hover:opacity-70"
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
