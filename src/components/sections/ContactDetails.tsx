import { contact } from "@/content/contact";
import { site } from "@/content/site";
import type { ContactEntry } from "@/content/types";
import { SerifHeading } from "@/components/ui/Text";

/** Sand panel with the company's contacts. The rows share its height, so it ends level with the form beside it. */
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
    <section className="flex flex-col bg-sand p-[clamp(1.25rem,2.7vw,2.5rem)] lg:order-first">
      <SerifHeading text={contact.details.title} />
      <dl className="mt-6 grid flex-1 lg:auto-rows-fr">
        {rows.map((r) => (
          <div key={r.label} className="border-t-[4px] border-purple py-4">
            <dt className="font-bold">{r.label}</dt>
            <dd className="mt-1 text-lead font-normal">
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
    </section>
  );
}
