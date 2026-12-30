import Link from "next/link";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { Wordmark } from "@/components/brand/Wordmark";
import { Container } from "@/components/ui/Container";
import { LineButton } from "@/components/ui/LineButton";
import { Eyebrow, SerifHeading } from "@/components/ui/Text";
import { mailto } from "@/lib/mailto";

/**
 * Home hero as designed: full-width wordmark, lavender title block, then a
 * sand description block and a purple "Do you have a project?" block.
 */
export function HomeHero() {
  const { hero } = home;
  return (
    <Container as="section" className="pt-[clamp(1.5rem,3vw,3rem)]">
      <Wordmark className="block h-auto w-full text-ink" />

      <div className="mt-3 bg-lavender p-[clamp(1.5rem,3.6vw,3.5rem)]">
        <Eyebrow>{hero.eyebrow}</Eyebrow>
        <SerifHeading as="h1" text={hero.title} size="display" className="mt-4" />
      </div>

      <div className="grid lg:grid-cols-2">
        <div className="flex flex-col gap-8 bg-sand p-[clamp(1.5rem,3.6vw,3.5rem)]">
          <p className="max-w-[34em] text-lead">{site.description}</p>
          <Link href="/faq/" className="mt-auto self-start underline underline-offset-4 hover:opacity-70">
            {hero.faqLabel}
          </Link>
        </div>
        <div className="flex flex-col gap-12 bg-purple p-[clamp(1.5rem,3.6vw,3.5rem)] text-cream">
          <SerifHeading as="h2" text={hero.projectHeading} />
          <div className="mt-auto">
            <LineButton href={mailto(hero.projectMailSubject)} rule="border-lavender">
              {hero.projectButton}
            </LineButton>
          </div>
        </div>
      </div>
    </Container>
  );
}
