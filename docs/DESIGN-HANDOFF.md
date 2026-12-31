# Design handoff — status and what is still needed

_Updated 2026-09-04. The designer's **version 1** (`graphics/version1/`, five
pages: HOME, SERVICE, ABOUT, CONTACTS, MENU) has been integrated in full._

## What was extracted from the files

The SVG/PDF exports have all text converted to outlines, so nothing had to be
guessed except the font names:

| Item | Source | Where it lives now |
|---|---|---|
| Palette (cream `#FDFBF1`, ink `#282626`, purple `#665CAD`, lavender `#BBB2FF`, sand `#E1DAC0`, grey `#BBBBBB`) | SVG fills | `src/app/globals.css` `@theme` |
| Type sizes (100 / 80 / 60 / 45 / 30 / 26 / 22 / 20 / 18 / 15 px) and line-heights | PDF text objects | harmonised into the `globals.css` type scale |
| Layout grid: 1512 canvas, 40 px left / 22 px right gutter, 471-wide cards, 8 px rules, 50 % cream insets | SVG rects | `Container`, section components |
| Wordmark, Q mark, ↗ / → arrows, hamburger, ×, + / − | SVG paths | `src/components/brand/` |
| Two gradient images | embedded JPEGs | `public/images/` |

## Fonts — confirmed by the designer, not yet licensed

- **Headings:** **Lastik** (commercial display serif).
- **Body:** **Neue Haas Grotesk** (Monotype; Text and Display cuts).

Both are commercial. The "free download" links that circulate are unlicensed
copies and must not be used on a company website. Until licensed files are
available the site uses free stand-ins, selected in `src/app/layout.tsx`:

- headings → **Fraunces** (Google Fonts; soft, wide serif — the closest free
  face to Lastik; the display optical size and soft terminals are enabled in
  `globals.css`);
- body → **Helvetica Neue** where installed (same lineage as Neue Haas
  Grotesk, near-identical metrics), **Inter** elsewhere.

The CSS font stacks already list "Lastik" and "Neue Haas Grotesk Text /
Display" first, so a machine that has them installed shows the real faces.

### Installing the licensed fonts (when purchased)

1. Put the `.woff2` files in `src/fonts/` (e.g. `Lastik-Regular.woff2`,
   `NeueHaasGroteskText-Regular.woff2`, `NeueHaasGroteskText-Bold.woff2`).
2. In `src/app/layout.tsx` replace the two `next/font/google` calls with
   `next/font/local`, keeping the variable names `--font-serif-face` and
   `--font-sans-face`:
   ```ts
   import localFont from "next/font/local";
   const serif = localFont({ src: "../fonts/Lastik-Regular.woff2", variable: "--font-serif-face" });
   const sans = localFont({
     src: [
       { path: "../fonts/NeueHaasGroteskText-Regular.woff2", weight: "400" },
       { path: "../fonts/NeueHaasGroteskText-Bold.woff2", weight: "700" },
     ],
     variable: "--font-sans-face",
   });
   ```
3. Remove the `font-variation-settings` line from `.font-serif` in
   `globals.css` (it only exists for Fraunces).
4. Where to license: Neue Haas Grotesk — Monotype / Linotype (webfont
   licence), or Adobe Fonts with a Creative Cloud subscription (web use
   included); Lastik — its foundry (see the credits on the font page).

## Still missing from the design

- [ ] **Icons for "Typical clients"** (grey placeholders in the mockup, gradient
      discs on the site).
- [ ] **Higher-resolution gradient images** — the embedded JPEGs are 337 × 597
      and 736 × 1194 px. The animation smooths them and redraws the grain, so
      this only affects visitors who see the still image.
- [ ] **Mobile layout.** No mobile mockup was provided; the responsive
      behaviour (stacking, type clamping, full-screen menu on all pages) was
      decided in code. Worth a review on a phone.
- [ ] **Favicon / social image** from the Q mark.
- [ ] Copy that was lorem ipsum in the mockup has been written (side notes,
      About lede, FAQ page). Review welcome.

## Deviations from the mockup (deliberate)

- **Harmonised sizes and margins** (2026-12-29, owner's request): six fluid
  type sizes instead of ten fixed ones, equal side margins instead of 40/22 px,
  one vertical rhythm.
- **Tighter layout** (2026-12-30, owner's request, about 15–30% shorter pages):
  principles in two columns with the title above;
  FAQ title beside the questions; process steps in one row instead of 2 × 2;
  shorter About tiles; short cards under "something else"; contacts and
  form in two coloured panels, without the three "where to start" cards (the form asks for the area).
- **Blue palette** (owner's request, 30 December 2026): indigo `#3F4F9F` for the purple,
  also in the logo, periwinkle `#B0C0FA` for the lavender, night blue `#232A54` for the
  black surfaces, lighter sand `#EDE7D8` and blue-grey `#D3D8E4`. To confirm with the designer.
- **Moving gradients**: the three gradient images are animated.
- **One gradient per service page** (one for all in the mockup): the purple one,
  the warm one (cropped and darkened for the cream title) and a petrol version
  made from the purple one. To be replaced by the designer's own files. The colours of
  each page follow its picture: indigo, brown and ochre, petrol and sand.
- **Rules on cards** take the accent colour instead of cream, which vanished on the lighter sand.
- **Card titles are purple**, not cream (cream on sand is about 1.4:1).
- **"Typical clients" discs** show the page's own gradient instead of flat grey,
  until real icons arrive.
- **Carousel arrows** sit next to the title instead of covering the card text.

- Header button reads "contact" on every page (the mockup has "contact" on
  HOME and "contacts" on inner pages).
- The FAQ eyebrow "Does another users already asked…" was corrected to
  "Has someone already asked what you are looking for?".
- Section eyebrows that were placeholders ("LOREM IPSUM") read "Services".
