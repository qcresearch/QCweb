import type { ProcessStep } from "@/content/types";
import { Container } from "@/components/ui/Container";
import { Eyebrow, SerifHeading, SideNote } from "@/components/ui/Text";

const tones = ["bg-lavender", "bg-sand", "bg-sand", "bg-lavender"];

/** "How an engagement works": 2 × 2 numbered blocks, edge to edge. */
export function ProcessSection({
  steps,
  eyebrow = "Process",
  title = "How an engagement\nworks",
  note = "Four steps, the same for every engagement. The first one is free and commits you to nothing.",
}: {
  steps: ProcessStep[];
  eyebrow?: string;
  title?: string;
  note?: string;
}) {
  return (
    <section className="pt-section">
      <Container className="grid items-end gap-y-6 lg:grid-cols-2">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <SerifHeading text={title} className="mt-2" />
        </div>
        <SideNote className="lg:pl-gutter">{note}</SideNote>
      </Container>
      <ol className="mt-10 grid md:grid-cols-2">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className={`grid gap-x-6 gap-y-4 px-edge py-8 text-ink md:min-h-[260px] md:odd:pr-gutter md:even:pl-gutter lg:grid-cols-2 ${tones[i % tones.length]}`}
          >
            <div>
              <span className="block text-display font-bold text-purple">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-1 max-w-[9em] text-heading font-bold tracking-[-0.01em] text-card-title">
                {step.title}
              </h3>
            </div>
            <p className="max-w-[24em] lg:self-end">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
