import type { Tone } from "./types";

/**
 * About page copy. The page is a 3 × 2 grid of tiles (four text tiles and two
 * image tiles) followed by the principles and the FAQ.
 */
export interface AboutTile {
  title: string;
  body: string[];
  tone: Tone;
}

export const about = {
  title: "About",
  lede: "A small, independent consultancy for clinical research, based in Italy.",
  tiles: [
    {
      title: "Origins",
      tone: "sand",
      body: [
        "Quantum Care was founded in Italy in 2025 to give clinical researchers the methodological and statistical support that is usually found only in large academic centres. We prefer to be involved early, when the study is still an idea.",
      ],
    },
    {
      title: "Clients",
      tone: "dark",
      body: [
        "We have worked with scientific societies, associations and contract research organisations. Our services are also open to hospitals, universities and companies. We work in Italian and English, on single tasks and on longer collaborations.",
      ],
    },
    {
      title: "Research",
      tone: "lavender",
      body: [
        "We also do our own research on methods, in particular on the responsible use of language models in evidence synthesis. The tools that come out of it are open source.",
      ],
    },
    {
      title: "Team",
      tone: "purple",
      body: [
        // TODO: add two or three sentences of real biography.
        "Quantum Care is run by its founder, a biostatistician and research methodologist.",
      ],
    },
  ] satisfies AboutTile[],
  /** Image tiles: row 1 middle and row 2 middle. */
  images: [
    { src: "/images/gradient-warm.jpg", alt: "" },
    { src: "/images/gradient-purple.jpg", alt: "" },
  ],
  principles: {
    eyebrow: "Principles",
    title: "How we work",
  },
};
