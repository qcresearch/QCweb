import { Container } from "@/components/ui/Container";
import { LineButton } from "@/components/ui/LineButton";
import { SerifHeading } from "@/components/ui/Text";

/** Purple full-width band with a centred serif heading, a line and a button. */
export function CtaBand({
  heading,
  body,
  buttonLabel,
  href,
  className = "",
}: {
  heading: string;
  body: string;
  buttonLabel: string;
  href: string;
  className?: string;
}) {
  return (
    <section className={`bg-purple text-cream ${className}`}>
      <Container className="flex flex-col items-center py-band text-center">
        <SerifHeading text={heading} />
        <p className="mt-5 max-w-[34em]">{body}</p>
        <div className="mt-12 w-[240px] max-w-full">
          <LineButton href={href} rule="border-lavender">
            {buttonLabel}
          </LineButton>
        </div>
      </Container>
    </section>
  );
}
