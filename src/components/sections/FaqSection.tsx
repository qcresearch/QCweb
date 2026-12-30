import type { Faq } from "@/content/types";
import { faqSection } from "@/content/faq";
import { MinusIcon, PlusIcon } from "@/components/brand/icons";
import { Container } from "@/components/ui/Container";
import { Eyebrow, SerifHeading } from "@/components/ui/Text";

/**
 * FAQ accordion on a grey band. Native <details>/<summary> so it works
 * without JavaScript; the + / − icons swap with CSS.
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
  return (
    <section className={`bg-grey text-ink ${className}`}>
      <Container className="py-section">
        <div className="text-center">
          <Eyebrow>{eyebrow}</Eyebrow>
          <SerifHeading text={title} className="mt-2" />
        </div>
        <div className="mx-auto mt-12 max-w-[800px] space-y-8">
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
