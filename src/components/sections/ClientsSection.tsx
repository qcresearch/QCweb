import { Container } from "@/components/ui/Container";
import { Eyebrow, SerifHeading } from "@/components/ui/Text";
import { asset } from "@/lib/assets";

/** "Who it is for" ("Typical clients" in the mockup): purple band with five drifting gradient discs and captions. */
export function ClientsSection({
  audiences,
  image,
  eyebrow = "Audience",
  title = "Who it is for",
}: {
  audiences: string[];
  image: string;
  eyebrow?: string;
  title?: string;
}) {
  return (
    <section className="mt-section bg-purple text-cream">
      <Container className="py-band text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <SerifHeading text={title} className="mt-2" />
        <ul className="mt-8 flex flex-wrap justify-center gap-4 sm:gap-y-8">
          {audiences.map((a, i) => (
            <li key={a} className="flex w-full items-center gap-4 text-left sm:flex-col sm:text-center sm:w-[calc(33%-1rem)] lg:w-[calc(20%-1rem)]">
              {/* Grey icon placeholders in the mockup; replace with real icons when available. */}
              <span
                aria-hidden="true"
                className="block size-12 shrink-0 rounded-full sm:size-[88px] bg-[length:300%] brightness-150 motion-safe:animate-drift"
                style={{
                  backgroundImage: `url(${asset(image)})`,
                  backgroundPosition: `${i * 25}% ${10 + i * 20}%`,
                  animationDelay: `${i * -5}s`,
                }}
              />
              <p className="sm:max-w-[13em]">{a}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
