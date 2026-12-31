import type { Pillar } from "./types";

/**
 * The three service areas. Order here = order everywhere (nav, home, footer).
 *
 * Keep the copy plain and short: each service has one or two sentences and up
 * to five items of a few words, without sub-lists of examples. Each pillar
 * page is rendered from this object by `src/components/PillarPage.tsx`.
 */
export const pillars: Pillar[] = [
  // ---------------------------------------------------------------------------
  // 1. Clinical research methodology & biostatistics
  // ---------------------------------------------------------------------------
  {
    slug: "clinical-research",
    eyebrow: "Methodology & biostatistics",
    title: "Clinical research\nmethodology",
    shortTitle: "Clinical research",
    menuTitle: "Clinical research methodology",
    tone: "lavender",
    heroImage: "/images/gradient-purple-wide.jpg",
    tagline: "We help you design the study and analyse the data.",
    summary:
      "We work on clinical trials, observational studies and registries, from the protocol to the publication. We also use observational data to answer causal questions.",
    seoDescription:
      "Study design, biostatistics and data analysis for clinical trials, observational studies and registries, including causal inference from observational data.",
    intro: [
      "We like to start early, while the research question is still being defined, because the main choices are made before the first patient is enrolled. When a trial is not possible, we can use observational data to study cause and effect, if the data allow it.",
      "Our team combines training in statistics, medicine and clinical epidemiology, so we can discuss the clinical question as well as the analysis. With each analysis you receive the code and an explanation of the choices we made.",
    ],
    services: [
      {
        title: "Study design and protocols",
        description:
          "We help you choose the design, the population and the outcomes, and we write the statistical and methods sections of the protocol.",
        items: [
          "Randomised trials",
          "Observational and registry-based studies",
          "Diagnostic and prognostic studies",
          "Definition of outcomes and estimands",
          "Feasibility of the eligibility criteria",
        ],
      },
      {
        title: "Causal inference from observational data",
        description:
          "Registries, cohorts and other real-world data can answer questions about the effect of a treatment when a trial is not possible. We design the study around the causal question and state the assumptions behind the answer.",
        items: [
          "Target trial emulation",
          "Propensity scores and weighting",
          "G-methods",
          "Checks on data quality",
          "Sensitivity analyses",
        ],
      },
      {
        title: "Sample size and simulation",
        description:
          "We calculate the sample size from the aim of the study and justify each assumption, as ethics committees expect. When a design has no standard formula, we use simulation.",
        items: [
          "Superiority, non-inferiority and equivalence trials",
          "Simulation for adaptive and other complex designs",
          "Scenarios with different assumptions",
          "A short text for the protocol or grant application",
        ],
      },
      {
        title: "Statistical analysis",
        description:
          "We write the analysis plan, run the analysis in R or Python and help you report the results.",
        items: [
          "Statistical analysis plans",
          "Survival and longitudinal data",
          "Prediction models, including machine learning",
          "Interim analyses",
          "Tables, figures and replies to reviewers",
        ],
      },
      {
        title: "Data management",
        description: "We help you collect the data in a form that can be analysed later.",
        items: [
          "Case report forms",
          "Data checks for trials and registries",
          "Harmonisation of data from different centres",
          "Reports for data-monitoring committees",
        ],
      },
      {
        title: "Training and review",
        description:
          "For clinical teams that want to get better at planning and reading studies, or want a second opinion before submitting.",
        items: [
          "Workshops on study design and statistics",
          "Review of protocols, grant applications and manuscripts",
          "Support for journal clubs and residency programmes",
        ],
      },
    ],
    audiences: [
      "Hospital research units and IRCCS",
      "Universities and PhD students",
      "Scientific societies",
      "Pharmaceutical, device and diagnostics companies",
      "Contract research organisations",
    ],
    faqs: [
      {
        question: "Which software do you use?",
        answer:
          "R and Python. We can also work in SAS or Stata if the sponsor requires it. Please tell us in the first call.",
      },
      {
        question: "Can you join a project that is already running?",
        answer:
          "Yes, for example to answer a reviewer, to write an analysis plan before unblinding or to redo an analysis. We first look at what you have and tell you what can still be changed.",
      },
      {
        question: "Do you co-author?",
        answer:
          "Yes, when our contribution meets the ICMJE authorship criteria. Otherwise an acknowledgement is fine. We agree on this in the proposal.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 2. Evidence synthesis, consensus & guidelines
  // ---------------------------------------------------------------------------
  {
    slug: "evidence-synthesis",
    eyebrow: "Evidence-based medicine",
    title: "Evidence synthesis\nand guidelines",
    shortTitle: "Evidence synthesis",
    menuTitle: "Evidence synthesis and guidelines",
    tone: "sand",
    heroImage: "/images/gradient-warm-wide.jpg",
    tagline: "Systematic reviews, consensus studies and clinical guidelines.",
    summary:
      "We carry out systematic and scoping reviews, run Delphi and other consensus studies, and support the panels that write clinical practice guidelines.",
    seoDescription:
      "Systematic and scoping reviews, Delphi and other consensus studies, and methodological support for clinical practice guidelines with GRADE.",
    intro: [
      "We work with scientific societies, hospitals and guideline panels. We can follow the whole process, from the review question to the final recommendations, or take on only the part you need. Language models help us with the repetitive steps, and a person checks the output and remains responsible for every decision.",
      "Our specialists in evidence synthesis work with colleagues trained in medicine, clinical epidemiology and biostatistics. The same team can carry out the review, run the meta-analysis and support the panel.",
    ],
    services: [
      {
        title: "Systematic reviews and meta-analysis",
        description:
          "We follow Cochrane and JBI methods and report according to PRISMA 2020. You can ask for a full review or for help with one step.",
        items: [
          "Protocol and PROSPERO registration",
          "Search strategy",
          "Screening, data extraction and risk of bias",
          "Pairwise and network meta-analysis",
          "Certainty of evidence with GRADE",
        ],
      },
      {
        title: "Scoping, rapid and living reviews",
        description: "We help you choose the type of review that suits your question and your timeline.",
        items: ["Scoping reviews", "Rapid reviews", "Umbrella reviews", "Living reviews"],
      },
      {
        title: "Reviews assisted by language models",
        description:
          "Language models save time on repetitive steps. We test them against human reviewers and report what was automated and the error rates.",
        items: [
          "Removal of duplicates",
          "Title and abstract screening",
          "Draft data extraction",
          "Pipelines your team can use again",
        ],
      },
      {
        title: "Consensus studies",
        description:
          "When the evidence is limited or inconsistent, a structured process helps a group of experts agree on recommendations.",
        items: [
          "Delphi studies",
          "Nominal group technique",
          "RAND/UCLA appropriateness method",
          "Consensus statements and position papers",
        ],
      },
      {
        title: "Clinical practice guidelines",
        description:
          "We support the panel on methods, from the choice of the clinical questions to publication.",
        items: [
          "Choice and priority of the questions",
          "Evidence-to-Decision frameworks",
          "GRADE training and panel meetings",
          "Submission to the Italian guideline system (SNLG)",
          "Adaptation and update of existing guidelines",
        ],
      },
    ],
    audiences: [
      "Scientific societies and professional associations",
      "Hospital and regional guideline committees",
      "HTA and health-policy bodies",
      "Academic research groups",
      "Medical-affairs teams in companies",
    ],
    faqs: [
      {
        question: "Do journals accept reviews that used a language model?",
        answer:
          "Increasingly yes, if you disclose it and show how it was checked. We follow the current guidance, for example from Cochrane and RAISE, and human reviewers decide which studies to include and approve the extracted data.",
      },
      {
        question: "Can you work with our own panel and authors?",
        answer:
          "Yes, this is the usual arrangement. We take care of the methods and the synthesis, and your clinicians bring the clinical expertise.",
      },
      {
        question: "Do you run Delphi studies from start to finish?",
        answer:
          "Yes, from the first list of statements to the final report. We can also do a single part, such as the analysis between rounds.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 3. Research & tools
  // ---------------------------------------------------------------------------
  {
    slug: "research",
    eyebrow: "Research & tools",
    title: "Research\nand tools",
    shortTitle: "Research & tools",
    menuTitle: "Research and tools",
    tone: "grey",
    heroImage: "/images/gradient-petrol-wide.jpg",
    tagline: "We study research methods and write software.",
    summary:
      "We do our own research on methods, publish open-source tools and build software for the needs of a specific team.",
    seoDescription:
      "Research on clinical research methods, open-source tools, and custom software that automates repetitive work for research teams.",
    intro: [
      "In our consulting work we see which tasks take up a team's time and where the usual methods fall short. Some of these problems become research projects and others become software. We are especially interested in how far language models can be trusted in evidence synthesis.",
      "The people behind this work have experience in biostatistics, medicine, clinical epidemiology and evidence synthesis. We try out new ideas here before using them with clients.",
    ],
    services: [
      {
        title: "Methodological research",
        description:
          "Projects on questions that come up in our own work, often with academic partners.",
        items: [
          "Language models compared with human reviewers",
          "Simulation studies",
          "Target trial emulation",
          "Quality of registry data",
          "Harmonisation of clinical datasets",
        ],
      },
      {
        title: "Open-source tools",
        description:
          "Small applications that you can use without an account. The code is on GitHub.",
        items: [
          "Feasibility of eligibility criteria",
          "Harmonisation of research datasets",
          "Applications for access to health data",
        ],
      },
      {
        title: "Software for your team",
        description:
          "We automate tasks that take up too much of your team's time, and hand over the code with its documentation.",
        items: [
          "Screening and data extraction",
          "Data checks and quality reports",
          "Automatic tables, figures and reports",
          "Dashboards for study monitoring",
          "Connection with REDCap and other platforms",
        ],
      },
    ],
    audiences: [
      "Research units with repetitive processes",
      "Evidence-synthesis and guideline groups",
      "Registry owners and data managers",
      "Academic partners",
      "Health-tech companies",
    ],
    process: [
      {
        title: "Look at the workflow",
        description: "We talk with the people who do the task and find out where the time goes.",
      },
      {
        title: "Build a prototype",
        description:
          "Within weeks you can try a first version, on real or synthetic data, and decide whether to continue.",
      },
      {
        title: "Deliver the tool",
        description:
          "We test and document the software, install it where you need it and show your team how to use it. The code is yours.",
      },
    ],
    faqs: [
      {
        question: "Who owns the tools you build for us?",
        answer:
          "You do. You receive the source code and the documentation, and we agree on the licence in the proposal. If a part could be useful to others, we may ask your permission to publish it as open source.",
      },
      {
        question: "Do you work with real patient data?",
        answer:
          "Only under a data-processing agreement and inside the client's infrastructure. Our public tools run in the browser and come with synthetic data, so you can try them safely.",
      },
    ],
  },
];

export function getPillar(slug: string): Pillar {
  const pillar = pillars.find((p) => p.slug === slug);
  if (!pillar) throw new Error(`Unknown pillar: ${slug}`);
  return pillar;
}
