"use client";

import { useRef } from "react";
import type { ServiceGroup, Tone } from "@/content/types";
import { ArrowRight } from "@/components/brand/icons";
import { Container } from "@/components/ui/Container";
import { Eyebrow, SerifHeading, toneClass } from "@/components/ui/Text";

const tones: Tone[] = ["sand", "lavender", "dark"];

/** Translucent list background per card tone; light text on the dark card, where the mockup's was hard to read. */
const insets = ["bg-cream/50 text-ink", "bg-cream/50 text-ink", "bg-cream/15 text-cream"];

/**
 * "What we offer": a horizontal carousel of cards (sand → lavender → dark,
 * repeating). Scrolls natively (touch / trackpad), snaps to cards, and has
 * previous / next buttons next to the title.
 */
export function OfferSection({
  eyebrow,
  title,
  groups,
}: {
  eyebrow: string;
  title: string;
  groups: ServiceGroup[];
}) {
  const track = useRef<HTMLUListElement>(null);

  function step(direction: 1 | -1) {
    const [first, second] = track.current!.children as unknown as HTMLElement[];
    track.current!.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft) });
  }

  return (
    <section id="services" className="pt-section">
      <Container className="flex items-end justify-between gap-6">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <SerifHeading text={title} className="mt-2" />
        </div>
        {/* Three cards fit side by side on desktop, so there is nothing to scroll. */}
        <div className={`flex gap-1.5 ${groups.length > 3 ? "" : "lg:hidden"}`}>
          <StepButton label="Previous services" onClick={() => step(-1)} flip />
          <StepButton label="Next services" onClick={() => step(1)} />
        </div>
      </Container>
      <ul
        ref={track}
        className="scrollbar-none mt-10 flex snap-x snap-mandatory scroll-px-edge gap-4 overflow-x-auto scroll-smooth px-edge motion-reduce:scroll-auto"
      >
        {groups.map((g, i) => (
          <li
            key={g.title}
            className={`flex w-[clamp(290px,30vw,440px)] shrink-0 grow snap-start flex-col p-[clamp(1.25rem,1.9vw,1.75rem)] ${toneClass[tones[i % tones.length]]}`}
          >
            <h3 className="min-h-[3.4em] text-balance text-center font-serif text-title">{g.title}</h3>
            <ul
              className={`mt-6 rounded-inset px-5 py-4 text-small ${insets[i % insets.length]}`}
            >
              {g.items.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span aria-hidden="true">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-6">{g.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function StepButton({
  label,
  onClick,
  flip = false,
}: {
  label: string;
  onClick: () => void;
  flip?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-11 w-16 cursor-pointer items-center justify-center bg-night text-lavender transition-opacity hover:opacity-80"
    >
      <ArrowRight className={`size-6 ${flip ? "rotate-180" : ""}`} />
    </button>
  );
}
