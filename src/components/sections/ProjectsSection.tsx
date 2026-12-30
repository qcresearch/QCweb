import { home } from "@/content/home";
import { projects, projectStatusLabel } from "@/content/projects";
import type { Project } from "@/content/types";
import { Container } from "@/components/ui/Container";
import { LineButton } from "@/components/ui/LineButton";
import { Eyebrow, SerifHeading, SideNote } from "@/components/ui/Text";

/** "What we are building": lavender project cards linking to GitHub. */
export function ProjectsSection({
  eyebrow = home.building.eyebrow,
  title = home.building.title,
  note = home.building.note,
  items = projects,
  className = "",
}: {
  eyebrow?: string;
  title?: string;
  note?: string;
  items?: Project[];
  className?: string;
}) {
  return (
    <Container as="section" className={`pt-section ${className}`} id="projects">
      <div className="grid items-end gap-x-4 gap-y-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Eyebrow>{eyebrow}</Eyebrow>
          <SerifHeading text={title} className="mt-2" />
        </div>
        <SideNote>{note}</SideNote>
      </div>
      <ul className="mt-10 grid gap-4 lg:grid-cols-3">
        {items.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </ul>
    </Container>
  );
}

/** Rows are shared with the neighbouring cards (subgrid), as in PillarCard. */
function ProjectCard({ project: p }: { project: Project }) {
  return (
    <li className="relative row-span-5 grid grid-rows-subgrid gap-y-0 bg-lavender p-[clamp(1.25rem,1.9vw,1.75rem)] text-ink">
      <span className="absolute right-4 top-4 rounded-full bg-cream/50 px-3 py-0.5 text-small">
        {projectStatusLabel[p.status]}
      </span>
      <h3 className="mt-7 text-heading font-bold tracking-[-0.01em] text-card-title">{p.name}</h3>
      <p className="mt-2 max-w-[19em] text-lead font-bold">{p.tagline}</p>
      <p className="mt-8 font-normal">{p.description}</p>
      <ul className="mt-8 flex flex-wrap content-start gap-1.5">
        {p.tags.map((t) => (
          <li key={t} className="rounded-full bg-purple px-3 py-0.5 text-small text-cream">
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <LineButton href={p.repoUrl}>{home.building.buttonLabel}</LineButton>
      </div>
    </li>
  );
}
