import type { SiteConfig } from "./types";

/**
 * Site-wide settings.
 *
 * TODO before going live (search for "TODO" across src/content):
 *  - contactEmail, contactPhone: the law requires an e-mail address and a
 *    second rapid means of contact (see docs/COMPLIANCE.md)
 *  - url: the final domain once registered
 *
 * A `null` value is simply not shown: never publish a placeholder or an
 * address on a domain the company does not own.
 */
export const site: SiteConfig = {
  name: "Quantum Care",
  legalName: "Quantum Care S.r.l.s.",
  tagline: "Methodology, statistics and evidence for clinical research",
  description:
    "Quantum Care is an independent consultancy supporting clinical research: study design and biostatistics, evidence synthesis and guideline methodology, and research tools that automate the repetitive parts of the work.",
  // TODO: replace with the final domain (no trailing slash).
  url: "https://quantumcare.example",
  locale: "en",
  contactEmail: null, // TODO
  contactPhone: null, // TODO
  social: [{ label: "Github", value: "github.com/qcresearch", href: "https://github.com/qcresearch" }],
  location: "Umbria, Italy",
  process: [
    {
      title: "Discovery call",
      description:
        "A short conversation to understand the research question, the stage of the project, constraints and timelines. Free, no commitment.",
    },
    {
      title: "Scoping and proposal",
      description:
        "We write down what will be delivered, by when and at what cost, and we flag the methodological risks we already see.",
    },
    {
      title: "Work with checkpoints",
      description:
        "We work in short, reviewable increments. You see intermediate results early — a draft sample-size memo, a screening sample, an analysis mock-up — so nothing arrives as a surprise.",
    },
    {
      title: "Deliverables and handover",
      description:
        "Documents, code and data dictionaries are delivered in a form your team can re-run and build on. We remain available for questions, reviewer responses and follow-up analyses.",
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
