import type { ProcessStep } from "@/content/types";
import { Container } from "@/components/ui/Container";
import { Eyebrow, SerifHeading, SideNote } from "@/components/ui/Text";

/**
 * "How an engagement works": numbered blocks, all steps in one row on desktop
 * (number, title and text line up across the row), stacked below.
 */
export function ProcessSection({
  steps,
  eyebrow = "Process",
  title = "How an engagement\nworks",
  note = "The same steps for every engagement. The first one is free and commits you to nothing.",
}: {
  steps: ProcessStep[];
  eyebrow?: string;
  title?: string;
  note?: string;
}) {
  return (
    <Container as="section" className="pt-section">
      <div className="grid items-end gap-x-4 gap-y-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Eyebrow>{eyebrow}</Eyebrow>
          <SerifHeading text={title} className="mt-2" />
        </div>
        <SideNote>{note}</SideNote>
      </div>
      <ol className="mt-8 grid lg:auto-cols-fr lg:grid-flow-col lg:grid-rows-[repeat(3,auto)]">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className={`grid grid-cols-[4.5rem_1fr] p-[clamp(1.25rem,1.9vw,1.75rem)] text-ink lg:row-span-3 lg:grid-cols-1 lg:grid-rows-subgrid lg:gap-y-0 ${i % 2 ? "bg-sand" : "bg-lavender"}`}
          >
            <span className="text-display font-bold text-purple max-lg:row-span-2">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-1 max-w-[9em] text-heading font-bold tracking-[-0.01em] text-card-title">
              {step.title}
            </h3>
            <p className="mt-3 max-w-[32em]">{step.description}</p>
          </li>
        ))}
      </ol>
    </Container>
  );
}
