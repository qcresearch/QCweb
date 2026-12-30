import type { Principle } from "./types";

/** Cross-cutting commitments, shown on the home page and the About page (order as designed). */
export const principles: Principle[] = [
  {
    title: "Planned in advance",
    description:
      "We write the protocol and the analysis plan before the work starts, and register them when appropriate. Reports follow the relevant guideline, such as CONSORT, STROBE or PRISMA.",
  },
  {
    title: "Clear about uncertainty",
    description:
      "We tell you what the data can and cannot show. We base the sample size on the aim of the study and on well-supported assumptions, to the standard that ethics committees expect.",
  },
  {
    title: "Reproducible",
    description:
      "Every analysis comes with its code and a data dictionary, so that you or a reviewer can run it again.",
  },
  {
    title: "Data protection",
    description:
      "Patient data stay in your infrastructure, under a data-processing agreement. Our public tools use synthetic data.",
  },
  {
    title: "People check the automation",
    description:
      "We use language models for repetitive tasks. We compare their output with human work and disclose where we used them.",
  },
  {
    title: "Independent",
    description: "We have no stake in the results of the studies we work on.",
  },
];
