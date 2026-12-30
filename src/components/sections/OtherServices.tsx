import type { Pillar } from "@/content/types";
import { home } from "@/content/home";
import { Container } from "@/components/ui/Container";
import { Eyebrow, SerifHeading } from "@/components/ui/Text";
import { PillarCard } from "./PillarCard";

/** "Are you looking for something else?" — the other two service areas. */
export function OtherServices({ pillars }: { pillars: Pillar[] }) {
  return (
    <Container as="section" className="grid gap-x-4 gap-y-10 py-section lg:grid-cols-3">
      <div>
        <Eyebrow>Services</Eyebrow>
        <SerifHeading text={"Are you\nlooking for\nsomething else?"} className="mt-2" />
        <p className="mt-5 text-lead">These are our other services.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:col-span-2">
        {pillars.map((p) => (
          <PillarCard key={p.slug} pillar={p} buttonLabel={home.services.buttonLabel} compact />
        ))}
      </div>
    </Container>
  );
}
