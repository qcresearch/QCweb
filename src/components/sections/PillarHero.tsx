import type { Pillar } from "@/content/types";
import { ArrowDown } from "@/components/brand/icons";
import { LivingGradient } from "@/components/ui/LivingGradient";
import { SerifHeading } from "@/components/ui/Text";
import { asset } from "@/lib/assets";

/** Gradient hero of a service page. It fills the screen on purpose: the moving gradient is the opening. */
export function PillarHero({ pillar }: { pillar: Pillar }) {
  return (
    <section
      data-pillar={pillar.slug}
      className="relative isolate flex h-[calc(100svh-6rem)] max-h-[800px] min-h-[440px] flex-col items-center justify-center bg-purple px-gutter text-center text-cream"
    >
      <LivingGradient
        src={asset(pillar.heroImage)}
        className="absolute inset-0 -z-10"
      />
      <SerifHeading as="h1" text={pillar.title} size="display" />
      <p className="mt-6 text-lead">{pillar.tagline}</p>
      <a
        href="#approach"
        aria-label="Scroll to content"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream transition-opacity hover:opacity-70"
      >
        <ArrowDown className="size-6" />
      </a>
    </section>
  );
}
