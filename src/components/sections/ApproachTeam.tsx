import type { Pillar } from "@/content/types";
import { Eyebrow } from "@/components/ui/Text";

/** Two half-width blocks under the hero: "Approach" (sand) and "Team" (purple). */
export function ApproachTeam({ pillar }: { pillar: Pillar }) {
  const [approach, team] = pillar.intro;
  return (
    <section id="approach" className="grid md:grid-cols-2">
      <Block label="Approach" tone="bg-sand text-ink md:pr-gutter">
        {approach}
      </Block>
      <Block label="Team" tone="bg-purple text-cream md:pl-gutter">
        {team}
      </Block>
    </section>
  );
}

function Block({
  label,
  tone,
  children,
}: {
  label: string;
  tone: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`grid content-start gap-x-6 gap-y-3 px-edge py-10 lg:grid-cols-[9rem_1fr] ${tone}`}>
      <Eyebrow>{label}</Eyebrow>
      <p className="max-w-[32em]">{children}</p>
    </div>
  );
}
