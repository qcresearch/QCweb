import { home } from "@/content/home";
import { pillars } from "@/content/pillars";
import { Container } from "@/components/ui/Container";
import { Eyebrow, SerifHeading } from "@/components/ui/Text";
import { PillarCard } from "./PillarCard";

/** Home: "What we do — Our services" with the three pillar cards. */
export function ServicesSection() {
  return (
    <Container as="section" className="pt-section" id="what-we-do">
      <Eyebrow>{home.services.eyebrow}</Eyebrow>
      <SerifHeading text={home.services.title} className="mt-2" />
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {pillars.map((p) => (
          <PillarCard key={p.slug} pillar={p} buttonLabel={home.services.buttonLabel} />
        ))}
      </div>
    </Container>
  );
}
