import type { Project, ProjectImage } from "@/lib/types";

/**
 * Case studies. A section set to `null` has not been documented yet. The page
 * lists it under "Still being documented" rather than filling it with guesses.
 * See research/project-inventory.md for the evidence behind each entry.
 */

const demo = "Demo data: all people and figures are fictional.";
const gosa = (file: string, device: ProjectImage["device"], alt: string, caption: string): ProjectImage => ({
  src: `/images/work/gosa/${file}`,
  width: device === "desktop" ? 1280 : 390,
  height: device === "desktop" ? 860 : 844,
  alt,
  caption: `${caption} ${demo}`,
  device,
});

export const gosaScreens = {
  today: gosa("staff-today.webp", "desktop", "GOSA staff console showing the day's approvals queue and policy readiness", "The staff \"Today\" view: every decision waiting on this person, oldest first."),
  member: gosa("member-home-mobile.webp", "mobile", "GOSA member home screen on a phone, showing member ID, savings and loan balances", "Member home on a phone."),
  policies: gosa("policies.webp", "desktop", "GOSA policy register listing settings marked Provisional or Awaiting decision", "The policy register. Every limit and rate is traced to the manual and changes need an independent approver."),
  audit: gosa("audit-log.webp", "desktop", "GOSA audit log table with hash-chained entries and an integrity check button", "A tamper-evident audit log: each entry is chained to the previous one by a cryptographic hash."),
  portfolio: gosa("loan-portfolio.webp", "desktop", "GOSA loan portfolio with ageing buckets, PAR30 and required provisions", "Portfolio and provisioning, computed from the ledger."),
  governance: gosa("governance.webp", "desktop", "GOSA governance centre listing committees and their chairs", "Committees, meetings, resolutions and declarations in one place."),
  liquidity: gosa("liquidity-mobile.webp", "mobile", "GOSA treasury screen on a phone showing a 90-day liquidity coverage ratio", "The 90-day liquidity ratio gates every disbursement and investment."),
  offer: gosa("loan-offer-mobile.webp", "mobile", "GOSA loan offer screen on a phone with an accept-and-sign step", "A member reads and signs a loan offer. Nothing is paid until they accept."),
  landing: gosa("landing.webp", "desktop", "GOSA cooperative public landing page", "The cooperative's public site."),
};

export const projects: Project[] = [
  {
    slug: "gosa-cooperative-operating-system",
    title: "A digital operating system for an alumni cooperative",
    tagline: "Turning a cooperative's rulebook into software that members, committees and auditors can trust.",
    summary:
      "Membership, a double-entry ledger, credit, governance and reporting for the GOSA Lagos Branch Alumni Cooperative Society. Every rule traces back to the society's policy manual.",
    category: "technology",
    status: "staging",
    year: 2026,
    period: "October 2026 – present",
    organisation: "GOSA Lagos Branch Alumni Cooperative Society",
    collaborators: [],
    role: "Product owner · AI-assisted build",
    location: "Lagos",
    tags: ["Cooperatives", "Ledger", "Governance", "Credit", "TypeScript"],
    cover: "gosa",
    gallery: [gosaScreens.today, gosaScreens.member, gosaScreens.policies, gosaScreens.liquidity, gosaScreens.audit, gosaScreens.offer, gosaScreens.portfolio, gosaScreens.governance],
    facts: {
      items: [
        { value: "7", label: "build phases, from controls to reporting" },
        { value: "19", label: "reports, each exportable as CSV, Excel and PDF" },
        { value: "26", label: "workflow types tested for segregation of duties" },
        { value: "10,000", label: "member load test, on a fictional dataset" },
      ],
      source: "Project documentation in the public repository (README, ROADMAP, Phase 7 acceptance). These describe the software, not adoption or impact.",
    },
    approval: "approved",
    sections: {
      overview: [
        "A complete operating system for a member cooperative in Lagos: joining and KYC, savings and a double-entry ledger, lending, governance and treasury, and reporting for the board and members.",
      ],
      problem: [
        "A cooperative's policy manual sets out who may join, how contributions work, what members may borrow and who must approve what. Those rules only protect members' money if they are applied the same way every time, and if committees, auditors and members can check afterwards that they were.",
      ],
      context: [
        "The system implements the society's Cooperative Policy & Operations Manual, 2026 edition. The manual is still a draft, so many of its limits and rates have not yet been adopted by the governing body.",
      ],
      role: [
        "Paul owns the product and its public repository. The commit history shows it was built through AI-assisted development (Claude Code) directed from his account. His formal role within the cooperative is being confirmed.",
      ],
      organisation: ["GOSA Lagos Branch Alumni Cooperative Society."],
      constraints: [
        "Because the manual is a draft, nothing is hard-coded. Every limit, rate and threshold is a versioned policy that cites its manual section and changes only with an independent approver. Settings the manual leaves open stay switched off until decided.",
        "Money rules are enforced in the database as well as the code: entries must balance, balances can never go negative, and the ledger is append-only.",
      ],
      execution: [
        "The build follows the manual's own sequence: controls first, then money, then lending, then governance, reporting and member services, with hardening last.",
      ],
      delivered: [
        "Foundation: membership, KYC, roles, maker-checker approvals and a hash-chained audit trail.",
        "Money: a double-entry ledger, bank reconciliation, withdrawals, period close and PDF statements.",
        "Credit: eligibility, scoring, guarantors, tiered approval, signed offers, repayments, arrears and provisioning.",
        "Governance and treasury: committees, resolutions, conflict declarations, and a 90-day liquidity ratio that gates disbursements and investments.",
        "Reporting: an executive dashboard, financial statements, a board pack and 19 exportable reports.",
      ],
      outcomes: [
        "According to the project's own documentation, phases 1–7 are complete for everything that can be done in-house. An October 2026 QA and security audit concluded it is ready for staging and user acceptance testing, not yet for production. The external penetration test and an assistive-technology audit are prepared but not yet performed.",
      ],
      lessons: null,
      status: ["In staging and user acceptance testing. It is not yet handling members' real money."],
    },
    evidence: [
      { label: "Public repository: pmtoje/GOSA", url: "https://github.com/pmtoje/GOSA", note: "Source, README, phase acceptance documents, audit and production-readiness verdict." },
    ],
  },
  {
    slug: "agency-banking-network-development",
    title: "Agency banking network development",
    tagline: "Taking non-interest banking beyond the branch, through agents in the communities customers already use.",
    summary:
      "Developing an agency banking network for Sterling Alternative Finance, the non-interest banking business of Sterling Bank Plc, across parts of Nigeria.",
    category: "employer",
    status: "to-confirm",
    year: 2017,
    period: "From November 2017",
    organisation: "Sterling Alternative Finance, Sterling Bank Plc (now The Alternative Bank)",
    collaborators: [],
    role: "Network development (title to be confirmed)",
    location: "Nigeria",
    tags: ["Agency banking", "Financial inclusion", "Non-interest banking", "Distribution"],
    cover: "agency",
    approval: "approved",
    sections: {
      overview: [
        "From November 2017, Paul worked on developing an agency banking network for Sterling Alternative Finance, extending the network across parts of Nigeria.",
      ],
      problem: [
        "Many Nigerians live and work far from a bank branch. Under the Central Bank of Nigeria's agent banking framework, a licensed bank can instead serve customers through third-party agents, typically local businesses, acting on its behalf. Building that network is how a bank reaches the people branches do not.",
      ],
      context: [
        "Sterling Alternative Finance began operating in January 2014 as the non-interest banking window of Sterling Bank Plc. In June 2023 it received final approval from the Central Bank of Nigeria to operate separately, and it now trades as The Alternative Bank Limited.",
      ],
      role: [
        "Paul's work focused on developing the agent network. His exact title, team and responsibilities are being confirmed before they are published here.",
      ],
      organisation: ["Sterling Bank Plc, through Sterling Alternative Finance. This was employer work, not a personal venture, and nothing confidential to the bank is published here."],
      constraints: null,
      execution: null,
      delivered: null,
      outcomes: null,
      lessons: null,
      status: null,
    },
    evidence: [
      { label: "Paul Toje on LinkedIn: project entry", url: "https://ng.linkedin.com/in/paul-toje-61a90b107", note: "First-person project listing (November 2017)." },
      { label: "Sterling Bank (Nigeria): background", url: "https://en.wikipedia.org/wiki/Sterling_Bank_(Nigeria)", note: "Context on the non-interest banking business. Does not describe this project." },
    ],
  },
  {
    slug: "bordo-village-rural-transformation",
    title: "Bordo Village rural transformation project",
    tagline: "A community project in rural Jigawa State, in the far north of Nigeria.",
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
    cover: "bordo",
    approval: "approved",
    sections: {
      overview: [
        "In August 2021 Paul took part in a rural transformation project in Bordo Village, Jigawa State, carried out in conjunction with HelpMum.",
      ],
      problem: null,
      context: [
        "Bordo is a rural community in Jigawa State, north-west Nigeria. HelpMum is a Nigerian social enterprise working on maternal and child health. This page covers Paul's involvement in one project only. HelpMum's wider work and achievements are its own.",
      ],
      role: null,
      organisation: ["HelpMum (partner organisation)."],
      constraints: null,
      execution: null,
      delivered: null,
      outcomes: null,
      lessons: null,
      status: ["Completed: a single project in August 2021."],
    },
    evidence: [
      { label: "Paul Toje on LinkedIn: project entry", url: "https://ng.linkedin.com/in/paul-toje-61a90b107", note: "First-person project listing (August 2021)." },
    ],
  },
];

export const categoryLabels: Record<Project["category"], string> = {
  employer: "Professional contribution",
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
  context: "Context",
  role: "Paul's role",
  organisation: "Organisation and collaborators",
  constraints: "Constraints and decisions",
  execution: "Approach",
  delivered: "What was delivered",
  outcomes: "Verified outcomes",
  lessons: "Lessons",
  status: "Current status",
};
