import { Container } from "@/components/ui/Container";
import { SerifHeading } from "@/components/ui/Text";

/** Centred page title + lede used by About, Contacts, FAQ, Privacy, Legal. */
export function PageTitle({ title, lede }: { title: string; lede?: string }) {
  return (
    <Container as="section" className="pt-section text-center">
      <SerifHeading as="h1" text={title} size="display" />
      {lede && (
        <p className="mx-auto mt-6 max-w-[32em] text-balance text-lead">
          {lede.split("\n").map((line, i, arr) => (
            <span key={i}>
              {line}
              {i < arr.length - 1 && <br className="hidden sm:inline" />}
              {i < arr.length - 1 && <span className="sm:hidden"> </span>}
            </span>
          ))}
        </p>
      )}
    </Container>
  );
}
