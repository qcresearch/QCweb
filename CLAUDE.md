# QCweb — notes for coding agents

Public marketing website for Quantum Care (clinical-research methodology
consultancy). Next.js 16 App Router, TypeScript, Tailwind 4, **static export**.

## Non-negotiables

- **Content ↔ design separation.** Visitor-facing text lives only in
  `src/content/*.ts`. Components never hard-code copy. Colours/fonts live only
  in `src/app/globals.css` `@theme`.
- **Static only.** `output: "export"` — no server actions, no route handlers
  that read the request, no `next/image` default loader, no middleware.
- **Trailing slashes.** Internal hrefs end with `/` (`trailingSlash: true`).
- Keep `npm run verify` green (lint, typecheck, vitest, build).

## The design follows the designer's mockup, harmonised

`graphics/version1/` (HOME, SERVICE, ABOUT, CONTACTS, MENU as SVG + PDF) is
the source of truth for composition, palette and glyphs. Sizes, spacing and
margins were harmonised at the owner's request (2026-12-29), so they are
**not** the mockup's pixel values:

- Palette and fonts: `globals.css` `@theme` (cream/ink/night/purple/lavender/sand/grey).
  The owner moved it from purple to blue (2026-12-30): `purple` is now indigo,
  `lavender` periwinkle, `night` replaces black surfaces.
- On a service page the hero picture sets the palette of the whole page: the same
  tokens are redefined per `data-pillar` in `globals.css`. Only the logo
  (`--color-brand`) stays the same everywhere.
  Designer's fonts are **Lastik** (headings, line-height 1) and **Neue Haas
  Grotesk** (text) — both commercial and not yet licensed; the site runs on
  Fraunces / Helvetica Neue → Inter stand-ins (`src/app/layout.tsx`). Never
  add font files from "free download" sites; see `docs/DESIGN-HANDOFF.md`.
- `public/` assets must go through `asset()` (`src/lib/assets.ts`) so they
  work under the GitHub Pages sub-path.
- Type: six fluid sizes (`text-display/title/heading/lead/body/small`).
  Spacing: `section`, `band`, `gutter`, `edge`. All in `globals.css`; don't
  add one-off pixel sizes.
- Side margins are symmetric. Full-bleed blocks use `px-edge` so their text
  lines up with `Container` at any width.
- `LineButton` rules are `purple` on cards (the mockup's cream vanished on the lighter
  sand) and `lavender` on purple.
- Card titles use `--color-card-title` (purple); the mockup's cream was
  unreadable on sand and grey.
- The designer's gradient images move through `LivingGradient` (WebGL2); the
  still image shows without WebGL2 or with reduced motion.
- Brand glyphs (wordmark, Q mark, arrows, icons) are traced paths in
  `src/components/brand/` — don't substitute icon fonts.
- Below `lg` the layout stacks; there is no mobile mockup, so mobile decisions
  are ours (see `docs/DESIGN-HANDOFF.md`).

When a new design version arrives, diff it against `graphics/version1` and
change tokens/components accordingly; content stays in `src/content`.

## Layout of the work

- Three service areas ("pillars") are peers: `clinical-research`,
  `evidence-synthesis`, `research`. Rendered by `src/components/PillarPage.tsx`
  from `src/content/pillars.ts`. The Research route additionally injects
  `ProjectsSection` (GitHub repo links from `src/content/projects.ts`).
- Home = sequence of sections in `src/app/page.tsx`.
- `SiteHeader` is a client component: home variant (horizontal nav) vs inner
  variant (hamburger + wordmark), both with the full-screen lavender menu.
- Plan, decisions and roadmap: `docs/PLAN.md`.

## Legal requirements

`docs/COMPLIANCE.md` lists what the site must show by law, with sources.
Company details come from `site.legal` and appear in the footer of every page
and in `/legal/`; legal texts live in `src/content/legal.ts`, in English and
Italian. Adding analytics, forms, embeds or another host means updating the
privacy notice first. Don't claim clients or experience the owner can't prove.

Missing data stays `null` (`grep -rn TODO src/content`): never publish a
placeholder, and don't invent values.
