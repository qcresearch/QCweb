import type { SiteConfig } from "./types";

/**
 * Site-wide settings.
 *
 * TODO before going live (search for "TODO" across src/content):
 *  - url: the final domain once registered
 *
 * contactFormUrl is the script in docs/CONTACT-FORM.md. Besides the e-mail
 * address the law requires a second rapid means of contact: a form or a phone.
 *
 * A `null` value is simply not shown: never publish a placeholder or an
 * address on a domain the company does not own.
 */
export const site: SiteConfig = {
  name: "Quantum Care",
  legalName: "Quantum Care S.r.l.s.",
  tagline: "Methodology, statistics and evidence for clinical research",
  description:
    "Quantum Care is an independent consultancy for clinical research. We design studies, analyse data, carry out reviews, support clinical guidelines and build software for research teams.",
  // TODO: replace with the final domain (no trailing slash).
  url: "https://quantumcare.example",
  locale: "en",
  contactEmail: "info@quantumcare.science",
  contactFormUrl: "https://script.google.com/macros/s/AKfycbwlXOSvCnXxqwlfK50BTKSt0nWOROJMtj3npd4q1s1qlGBut4l_ZUW8g_KImdV96XIEvg/exec",
  contactPhone: null,
  social: [{ label: "Github", value: "github.com/qcresearch", href: "https://github.com/qcresearch" }],
  location: "Umbria, Italy",
  process: [
    {
      title: "First call",
      description:
        "We talk about the research question, where the project stands and when you need the results.",
    },
    {
      title: "Proposal",
      description:
        "You receive a written proposal with the deliverables, the timeline and the cost. If we already see problems with the method, we tell you now.",
    },
    {
      title: "Work in stages",
      description:
        "We share drafts and first results along the way, so you can comment before the work is finished.",
    },
    {
      title: "Delivery",
      description:
        "You receive the documents and the code, ready for your team to use. We remain available for questions, replies to reviewers and further analyses.",
    },
  ],
  legal: {
    fullName: "QUANTUM CARE società a responsabilità limitata semplificata",
    registeredOffice: "Via dei Fabbri 4/2, 06019 Umbertide (PG), Italy",
    vatNumber: "04002720540",
    companiesRegister: "Registro delle Imprese dell'Umbria",
    reaNumber: "PG-371822",
    paidUpCapital: "€ 100,00",
    pec: "quantumcare@pec.it",
  },
};
