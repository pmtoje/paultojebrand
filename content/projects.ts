import type { Project } from "@/lib/types";

/**
 * Case studies. A section set to `null` has not been documented yet. The page
 * lists it under "Still being documented" rather than filling it with guesses.
 * See research/project-inventory.md for the evidence behind each entry.
 */
export const projects: Project[] = [
  {
    slug: "gosa-cooperative-operating-system",
    title: "A digital operating system for an alumni cooperative",
    summary:
      "Membership, a double-entry ledger, credit, governance and reporting for the GOSA Lagos Branch Alumni Cooperative Society. Every rule traces back to the society's policy manual.",
    category: "technology",
    status: "staging",
    year: 2026,
    period: "October 2026 – present",
    organisation: "GOSA Lagos Branch Alumni Cooperative Society",
    collaborators: [],
    role: "Designer and builder",
    location: "Lagos",
    tags: ["Cooperatives", "Ledger", "Governance", "TypeScript"],
    approval: "approved",
    sections: {
      overview: [
        "A software system for running the day-to-day operations of the GOSA Lagos Branch Alumni Cooperative Society. It covers members, money, lending, governance and reporting.",
      ],
      problem: [
        "A cooperative's policy manual sets out who may join, how contributions work, what members may borrow and who must approve what. Those rules only protect members if they are applied the same way every time, and if committees and members can check afterwards that they were.",
      ],
      context: [
        "The system was built from the society's Cooperative Policy & Operations Manual, 2026 edition. The manual is still a draft, so the rules it contains will change.",
      ],
      role: [
        "Paul designed and built the system. The code is published in a public repository on his GitHub account. His formal role within the cooperative is being confirmed.",
      ],
      organisation: ["GOSA Lagos Branch Alumni Cooperative Society."],
      constraints: [
        "Because the manual is still in draft, rules could not be hard-coded. Every limit, rate and threshold is stored as configurable policy and references the manual section it comes from, so changing a rule does not mean changing code.",
        "The project README is explicit about what the system does not yet do: for example, it performs no live regulator lookups, and it carries investments at cost.",
      ],
      execution: ["The system was delivered in phases, starting with membership and controls and then adding money, credit, governance and reporting."],
      delivered: [
        "Foundation: membership, KYC, roles, approval controls and an audit trail.",
        "Money: a double-entry ledger, payments, reconciliation, withdrawals and member statements.",
        "Credit: the loan process from eligibility through repayment and provisioning.",
        "Governance and treasury: committees, resolutions, conflict-of-interest declarations, and a 90-day liquidity coverage check that gates disbursements and investments.",
        "Reporting: dashboards, financial statements, exports and member reports.",
      ],
      outcomes: [
        "According to the project README, the in-house phases (1–7) are complete. A QA and security audit in October 2026 concluded the system is ready for staging and user acceptance testing, not yet for production.",
      ],
      lessons: null,
      status: ["In staging and user acceptance testing. It is not yet in production use."],
    },
    evidence: [
      { label: "Public repository: pmtoje/GOSA", url: "https://github.com/pmtoje/GOSA", note: "Source code and README, including scope, phases and audit status." },
    ],
  },
  {
    slug: "agency-banking-network-development",
    title: "Agency banking network development",
    summary:
      "Developing an agency banking network for Sterling Alternative Finance, the non-interest banking business of Sterling Bank Plc, across parts of Nigeria.",
    category: "employer",
    status: "to-confirm",
    year: 2017,
    period: "From November 2017",
    organisation: "Sterling Bank Plc — Sterling Alternative Finance (now The Alternative Bank Ltd)",
    collaborators: [],
    role: "Network development (title to be confirmed)",
    location: "Nigeria",
    tags: ["Agency banking", "Financial inclusion", "Non-interest banking", "Distribution"],
    approval: "approved",
    sections: {
      overview: [
        "From November 2017, Paul worked on developing an agency banking network for Sterling Alternative Finance, extending the network across parts of Nigeria.",
      ],
      problem: [
        "Many Nigerians live and work far from a bank branch. Under the Central Bank of Nigeria's agent banking framework, a licensed bank can instead serve customers through third-party agents, typically local businesses, which act on the bank's behalf. Building that network is how a bank reaches people that branches do not.",
      ],
      context: [
        "Sterling Alternative Finance began operating in January 2014 as the non-interest banking window of Sterling Bank Plc. In June 2023 it received final approval from the Central Bank of Nigeria to operate separately, and it now trades as The Alternative Bank Limited.",
      ],
      role: [
        "Paul's work focused on developing the agent network. His exact title, team and responsibilities are being confirmed before they are published here.",
      ],
      organisation: ["Sterling Bank Plc, through Sterling Alternative Finance. This was employer work, not a personal venture."],
      constraints: null,
      execution: null,
      delivered: null,
      outcomes: null,
      lessons: null,
      status: null,
    },
    evidence: [
      { label: "Paul Toje on LinkedIn: project entry", url: "https://ng.linkedin.com/in/paul-toje-61a90b107", note: "First-person project listing (November 2017)." },
      { label: "Sterling Bank (Nigeria): background", url: "https://en.wikipedia.org/wiki/Sterling_Bank_(Nigeria)", note: "Context on the separation of the non-interest banking business. Does not describe this project." },
    ],
  },
  {
    slug: "bordo-village-rural-transformation",
    title: "Bordo Village rural transformation project",
    summary: "A community project in Bordo Village, Jigawa State, carried out in conjunction with HelpMum in August 2021.",
    category: "community",
    status: "completed",
    year: 2021,
    period: "August 2021",
    organisation: "In conjunction with HelpMum",
    collaborators: ["HelpMum"],
    role: "Participant (role to be confirmed)",
    location: "Bordo Village, Jigawa State",
    tags: ["Community", "Rural development", "Northern Nigeria"],
    approval: "approved",
    sections: {
      overview: [
        "In August 2021 Paul took part in a rural transformation project in Bordo Village, Jigawa State, carried out in conjunction with HelpMum.",
      ],
      problem: null,
      context: [
        "Bordo is a rural community in Jigawa State, in north-west Nigeria. HelpMum is a Nigerian social enterprise working on maternal and child health. This page describes Paul's involvement in one project only. HelpMum's wider work and achievements are its own.",
      ],
      role: null,
      organisation: ["HelpMum (partner organisation)."],
      constraints: null,
      execution: null,
      delivered: null,
      outcomes: null,
      lessons: null,
      status: ["Completed (a single project in August 2021)."],
    },
    evidence: [
      { label: "Paul Toje on LinkedIn: project entry", url: "https://ng.linkedin.com/in/paul-toje-61a90b107", note: "First-person project listing (August 2021)." },
    ],
  },
];

export const categoryLabels: Record<Project["category"], string> = {
  employer: "Employer project",
  community: "Community initiative",
  technology: "Technology build",
};

export const statusLabels: Record<Project["status"], string> = {
  active: "Active",
  completed: "Completed",
  staging: "In staging",
  concept: "Concept",
  proposed: "Proposed",
  "to-confirm": "Status to be confirmed",
};

export const sectionHeadings: Record<keyof Project["sections"], string> = {
  overview: "Overview",
  problem: "The problem",
  context: "Context and objectives",
  role: "Paul's role",
  organisation: "Organisation and collaborators",
  constraints: "Constraints and decisions",
  execution: "Strategy and execution",
  delivered: "What was delivered",
  outcomes: "Verified outcomes",
  lessons: "Lessons",
  status: "Current status",
};
