import { principles } from "@/content/principles";
import { Container } from "@/components/ui/Container";
import { Eyebrow, SerifHeading } from "@/components/ui/Text";

/**
 * "Principles we do not negotiate on": title above a ruled list in two
 * columns. Home renders it as a sand band with cream rules; About renders it
 * on the page background with purple rules.
 */
export function PrinciplesSection({
  eyebrow,
  title,
  band = false,
  className = "",
}: {
  eyebrow: string;
  title: string;
  band?: boolean;
  className?: string;
}) {
  const rule = band ? "border-cream" : "border-purple";
  return (
    <section className={`${band ? "bg-sand py-band" : ""} ${className}`}>
      <Container>
        <Eyebrow>{eyebrow}</Eyebrow>
        <SerifHeading text={title} className="mt-2" />
        <dl className="mt-8 grid gap-x-4 gap-y-6 lg:grid-cols-2">
          {principles.map((p) => (
            <div key={p.title} className={`border-t-[6px] pt-4 ${rule}`}>
              <dt className="text-lead font-bold">{p.title}</dt>
              <dd className="mt-2 max-w-[38em]">{p.description}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
