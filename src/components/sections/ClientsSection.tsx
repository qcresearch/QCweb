import { Container } from "@/components/ui/Container";
import { Eyebrow, SerifHeading } from "@/components/ui/Text";
import { asset } from "@/lib/assets";

/** "Who it is for" ("Typical clients" in the mockup): purple band with five drifting gradient discs and captions. */
export function ClientsSection({
  audiences,
  eyebrow = "Audience",
  title = "Who it is for",
}: {
  audiences: string[];
  eyebrow?: string;
  title?: string;
}) {
  return (
    <section className="mt-section bg-purple text-cream">
      <Container className="py-band text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <SerifHeading text={title} className="mt-2" />
        <ul className="mt-12 flex flex-wrap justify-center gap-x-4 gap-y-10">
          {audiences.map((a, i) => (
            <li key={a} className="flex w-[calc(50%-0.5rem)] flex-col items-center sm:w-[calc(33%-1rem)] lg:w-[calc(20%-1rem)]">
              {/* Grey icon placeholders in the mockup; replace with real icons when available. */}
              <span
                aria-hidden="true"
                className="block size-[88px] rounded-full bg-[length:170%] motion-safe:animate-drift"
                style={{
                  backgroundImage: `url(${asset("/images/gradient-warm.jpg")})`,
                  backgroundPosition: `${i * 25}% ${10 + i * 20}%`,
                  animationDelay: `${i * -5}s`,
                }}
              />
              <p className="mt-5 max-w-[13em]">
                {a}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
