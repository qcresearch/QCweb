import { about } from "@/content/about";
import { LivingGradient } from "@/components/ui/LivingGradient";
import { toneClass } from "@/components/ui/Text";
import { asset } from "@/lib/assets";

/** About: 3 × 2 grid — text tile, image, text tile / text tile, image, text tile. */
export function AboutTiles() {
  const [origins, clients, research, team] = about.tiles;
  const [warm, purple] = about.images;
  return (
    <section className="mx-auto mt-section grid w-full max-w-[1512px] lg:grid-cols-3">
      <TextTile {...origins} />
      <ImageTile {...warm} />
      <TextTile {...clients} />
      <TextTile {...research} />
      <ImageTile {...purple} />
      <TextTile {...team} />
    </section>
  );
}

function TextTile({ title, body, tone }: (typeof about.tiles)[number]) {
  return (
    <div className={`flex min-h-[320px] flex-col p-gutter lg:min-h-[clamp(420px,36vw,560px)] ${toneClass[tone]}`}>
      <h2 className="text-center font-serif text-title">{title}</h2>
      <div className="mt-auto space-y-4 pt-10">
        {body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </div>
  );
}

function ImageTile({ src }: { src: string }) {
  return <LivingGradient src={asset(src)} className="relative min-h-[260px]" />;
}
