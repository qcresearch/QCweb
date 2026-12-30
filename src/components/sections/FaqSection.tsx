import type { Faq } from "@/content/types";
import { faqSection } from "@/content/faq";
import { MinusIcon, PlusIcon } from "@/components/brand/icons";
import { Container } from "@/components/ui/Container";
import { Eyebrow, SerifHeading } from "@/components/ui/Text";

/**
 * FAQ accordion on a grey band. Native <details>/<summary> so it works
 * without JavaScript; the + / − icons swap with CSS. One group: title on the
 * left, questions on the right. Several groups: title above, two columns.
 */
export function FaqSection({
  groups,
  eyebrow = faqSection.eyebrow,
  title = faqSection.title,
  className = "",
}: {
  groups: { group?: string; items: Faq[] }[];
  eyebrow?: string;
  title?: string;
  className?: string;
}) {
  const several = groups.length > 1;
  return (
    <section className={`bg-grey text-ink ${className}`}>
      <Container className={`py-band ${several ? "" : "grid gap-x-16 gap-y-8 lg:grid-cols-[2fr_3fr]"}`}>
        <div className={several ? "text-center" : ""}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <SerifHeading text={title} className="mt-2" />
        </div>
        <div className={several ? "mt-10 grid items-start gap-x-4 gap-y-8 lg:grid-cols-2" : ""}>
          {groups.map(({ group, items }) => (
            <div key={group ?? "faq"}>
              {group && <Eyebrow className="mb-3">{group}</Eyebrow>}
              <ul className="space-y-1.5">
                {items.map((f) => (
                  <li key={f.question}>
                    <details className="group">
                      <summary className="flex cursor-pointer items-center justify-between gap-6 bg-cream px-5 py-4 text-lead sm:px-7">
                        <span>{f.question}</span>
                        <span className="flex size-8 shrink-0 items-center justify-center bg-lavender/20">
                          <PlusIcon className="size-4 group-open:hidden" />
                          <MinusIcon className="hidden size-4 group-open:block" />
                        </span>
                      </summary>
                      <div className="bg-purple px-5 py-6 font-normal text-cream sm:px-7">
                        {f.answer}
                      </div>
                    </details>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
