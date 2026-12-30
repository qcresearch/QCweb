import { about } from "@/content/about";
import { LivingGradient } from "@/components/ui/LivingGradient";
import { toneClass } from "@/components/ui/Text";
import { asset } from "@/lib/assets";

/** About: 3 × 2 grid — text tile, image, text tile / text tile, image, text tile. */
export function AboutTiles() {
  const [team, clients, research, origins] = about.tiles;
  const [warm, purple] = about.images;
  return (
    <section className="mx-auto mt-12 grid w-full max-w-[1512px] lg:grid-cols-3">
      <TextTile {...team} />
      <ImageTile {...warm} />
      <TextTile {...clients} />
      <TextTile {...research} />
      <ImageTile {...purple} />
      <TextTile {...origins} />
    </section>
  );
}

function TextTile({ title, body, tone }: (typeof about.tiles)[number]) {
  return (
    <div className={`p-gutter lg:min-h-[320px] ${toneClass[tone]}`}>
      <h2 className="text-center font-serif text-title">{title}</h2>
      <div className="mt-6 space-y-4">
        {body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </div>
  );
}

function ImageTile({ src }: { src: string }) {
  return <LivingGradient src={asset(src)} className="relative min-h-[200px]" />;
}
