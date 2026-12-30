import type { Faq } from "./types";
import { pillars } from "./pillars";

/** FAQ section (used on service pages, About and the dedicated /faq page). */
export const faqSection = {
  eyebrow: "Has someone already asked what you are looking for?",
  title: "Frequently Asked Questions",
};

export const faqPage = {
  title: "Frequently Asked Questions",
  lede: "Questions about study design, evidence synthesis and our tools. If yours is not here, write to us.",
};

/** General questions not tied to one service area. */
export const generalFaqs: Faq[] = [
  {
    question: "Where are you based, and do you work remotely?",
    answer:
      "We are based in Umbria, Italy. Most of the work is remote, with regular video calls. We can travel for panel meetings and workshops.",
  },
  {
    question: "In which languages do you work?",
    answer:
      "Italian and English. A project can use both, for example an Italian protocol with an English analysis plan.",
  },
  {
    question: "How do you charge?",
    answer:
      "We give a fixed quote for a defined task, such as a sample-size calculation or a review protocol, and use a day rate for open-ended work. The proposal lists what is included.",
  },
];

/** All questions, general first, then per service area in site order. */
export const allFaqs: { group: string; items: Faq[] }[] = [
  { group: "General", items: generalFaqs },
  ...pillars.map((p) => ({ group: p.shortTitle, items: p.faqs ?? [] })),
];
