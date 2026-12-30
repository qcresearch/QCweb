import { principles } from "@/content/principles";
import { Container } from "@/components/ui/Container";
import { Eyebrow, SerifHeading } from "@/components/ui/Text";

/**
 * "Principles we do not negotiate on": title on the left, a ruled list on the
 * right. Home renders it as a sand band with cream rules; About renders it on
 * the page background with purple rules.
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
      <Container className="grid gap-10 lg:grid-cols-[2fr_3fr]">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <SerifHeading text={title} className="mt-2" />
        </div>
        <dl className={`border-t-[6px] ${rule}`}>
          {principles.map((p) => (
            <div
              key={p.title}
              className={`grid gap-x-8 gap-y-2 border-b-[6px] pb-6 pt-4 last:border-b-0 last:pb-0 md:grid-cols-2 ${rule}`}
            >
              <dt className="text-lead font-bold">{p.title}</dt>
              <dd className="md:pt-1">{p.description}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
