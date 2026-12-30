import type { Pillar } from "@/content/types";
import { LineButton } from "@/components/ui/LineButton";
import { Eyebrow, toneClass } from "@/components/ui/Text";

/**
 * Service-area card (home "Our services", "Are you looking for something
 * else?"): eyebrow, title, bold tagline, summary, a translucent inset with the
 * first four service groups, and a line button. Rows are shared with the
 * neighbouring cards (subgrid), so each part lines up across the row.
 * `compact` leaves out the summary and the list.
 */
export function PillarCard({
  pillar,
  buttonLabel,
  compact = false,
}: {
  pillar: Pillar;
  buttonLabel: string;
  compact?: boolean;
}) {
  return (
    <article
      className={`${compact ? "row-span-4" : "row-span-6"} grid grid-rows-subgrid gap-y-0 p-[clamp(1.25rem,1.9vw,1.75rem)] ${toneClass[pillar.tone]}`}
    >
      <Eyebrow>{pillar.eyebrow}</Eyebrow>
      <h3 className="mt-4 whitespace-pre-line text-heading font-bold tracking-[-0.01em] text-card-title">
        {pillar.title}
      </h3>
      <p className="mt-2 max-w-[17em] text-lead font-bold">{pillar.tagline}</p>
      {!compact && (
        <>
          <p className="mt-10 font-normal">{pillar.summary}</p>
          <ul className="mt-6 rounded-inset bg-cream/50 px-5 py-4 text-small">
            {pillar.services.slice(0, 4).map((s) => (
              <li key={s.title} className="flex gap-2.5">
                <span aria-hidden="true">•</span>
                {s.title}
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="mt-8">
        <LineButton href={`/${pillar.slug}/`}>{buttonLabel}</LineButton>
      </div>
    </article>
  );
}
