import type { Project } from "./types";

/**
 * Research & tooling projects shown in the Research section.
 *
 * Add a project by appending an object; the page and sitemap update
 * automatically. `liveUrl` is optional — add it when a project is deployed.
 * Keep internal / private tools out of this list.
 */
export const projects: Project[] = [
  {
    slug: "trialscope",
    name: "TrialScope",
    tagline: "See how eligibility criteria affect recruitment.",
    description:
      "Applies the eligibility criteria of a study to a synthetic cohort, one at a time, and shows how many candidates are left. It helps to discuss feasibility before recruitment starts.",
    repoUrl: "https://github.com/qcresearch/TrialScope",
    status: "active",
    tags: ["feasibility", "trial design", "simulation", "synthetic data"],
    since: 2025,
  },
  {
    slug: "harmonizerx",
    name: "HarmonizeRx",
    tagline: "Combine two research datasets, with help from AI.",
    description:
      "Compares two datasets, suggests how to match the variables and flags conflicts. A reviewer decides, and each decision is recorded. It runs in the browser.",
    repoUrl: "https://github.com/qcresearch/HarmonizeRx",
    status: "active",
    tags: ["data harmonisation", "FAIR", "pooled analysis", "LLM-assisted"],
    since: 2025,
  },
  {
    slug: "datapermit-eu",
    name: "DataPermit EU",
    tagline: "Find health data and prepare an access request.",
    description:
      "A prototype inspired by the European Health Data Space (EHDS). It explores how a researcher could find datasets and apply to use them. The content is fictional, and we are not affiliated with the EHDS or any data-access body.",
    repoUrl: "https://github.com/qcresearch/DataPermitEU",
    status: "prototype",
    tags: ["secondary use", "EHDS", "data access", "prototype"],
    since: 2026,
  },
];

export const projectStatusLabel: Record<Project["status"], string> = {
  active: "Active",
  prototype: "Prototype",
  planned: "Planned",
  archived: "Archived",
};
