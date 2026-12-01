import type { Project, ProjectImage } from "@/lib/types";

/**
 * Work: case studies and candidate ventures, in one editorial framework.
 * A section set to `null` has not been documented yet. The page lists it under
 * "Still being documented" rather than filling it with guesses. Candidates from
 * Paul's brief stay `pending` (hidden in production) until he confirms the role,
 * stage and what may be disclosed. Evidence: research/project-inventory.md.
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
    status: "in-development",
    stage: "In staging and user acceptance testing",
    industry: "Cooperative finance",
    year: 2026,
    period: "October 2026 – present",
    organisation: "GOSA Lagos Branch Alumni Cooperative Society",
    credits: ["GOSA Lagos Branch Alumni Cooperative Society (client and policy owner)", "Built with AI-assisted development (Claude Code)"],
    role: "Product owner · AI-assisted build",
    location: "Lagos",
    tags: ["Cooperatives", "Ledger", "Governance", "Credit", "TypeScript"],
    cover: "gosa",
    featured: true,
    related: ["writing-the-rulebook-first"],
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
      context: [
        "A member cooperative in Lagos runs on a Cooperative Policy & Operations Manual (2026 edition). The manual sets out who may join, how contributions work, what members may borrow and who must approve what. It is still a draft, so many of its limits and rates have not yet been adopted by the governing body.",
      ],
      challenge: [
        "Rules only protect members' money if they are applied the same way every time, and if committees, auditors and members can check afterwards that they were. Spreadsheets and goodwill do not give that guarantee.",
      ],
      insight: [
        "Treat the policy manual as the specification. If a behaviour cannot be traced to a written rule, either the rule is missing or the behaviour is wrong. Because the manual is a draft, undecided settings must stay visibly undecided rather than receive sensible-looking defaults nobody approved.",
      ],
      contribution: [
        "Paul owns the product and its public repository. The commit history shows it was built through AI-assisted development (Claude Code) directed from his account. His formal role within the cooperative is being confirmed.",
      ],
      approach: [
        "The build follows the manual's own sequence: controls first, then money, then lending, then governance, reporting and member services, with hardening last.",
        "Nothing is hard-coded. Every limit, rate and threshold is a versioned policy that cites its manual section and changes only with an independent approver. Money rules are enforced in the database as well as the code: entries must balance, balances can never go negative, and the ledger is append-only.",
      ],
      delivered: [
        "Foundation: membership, KYC, roles, maker-checker approvals and a hash-chained audit trail.",
        "Money: a double-entry ledger, bank reconciliation, withdrawals, period close and PDF statements.",
        "Credit: eligibility, scoring, guarantors, tiered approval, signed offers, repayments, arrears and provisioning.",
        "Governance and treasury: committees, resolutions, conflict declarations, and a 90-day liquidity ratio that gates disbursements and investments.",
        "Reporting: an executive dashboard, financial statements, a board pack and 19 exportable reports.",
      ],
      outcome: [
        "According to the project's own documentation, phases 1–7 are complete for everything that can be done in-house. An October 2026 QA and security audit concluded it is ready for staging and user acceptance testing, not yet for production. The external penetration test and an assistive-technology audit are prepared but not yet performed.",
        "It is not yet handling members' real money.",
      ],
      lessons: null,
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
    status: "historical",
    stage: "Professional contribution, from November 2017",
    industry: "Banking & distribution",
    year: 2017,
    period: "From November 2017",
    organisation: "Sterling Alternative Finance, Sterling Bank Plc (now The Alternative Bank)",
    credits: ["Sterling Alternative Finance, Sterling Bank Plc. Employer work delivered by a wider team."],
    role: "Network development (title to be confirmed)",
    location: "Nigeria",
    tags: ["Agency banking", "Financial inclusion", "Non-interest banking", "Distribution"],
    cover: "agency",
    featured: true,
    approval: "approved",
    sections: {
      context: [
        "Sterling Alternative Finance began operating in January 2014 as the non-interest banking window of Sterling Bank Plc. In June 2023 it received final approval from the Central Bank of Nigeria to operate separately, and it now trades as The Alternative Bank Limited.",
      ],
      challenge: [
        "Many Nigerians live and work far from a bank branch. Under the Central Bank of Nigeria's agent banking framework, a licensed bank can instead serve customers through third-party agents, typically local businesses, acting on its behalf. Building that network is how a bank reaches the people branches do not.",
      ],
      insight: null,
      contribution: [
        "From November 2017, Paul worked on developing the agent network. His exact title, team and responsibilities are being confirmed before they are published here. This was employer work, not a personal venture, and nothing confidential to the bank is published.",
      ],
      approach: null,
      delivered: null,
      outcome: null,
      lessons: null,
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
    status: "historical",
    stage: "Completed, August 2021",
    industry: "Community",
    year: 2021,
    period: "August 2021",
    organisation: "In conjunction with HelpMum",
    credits: ["HelpMum (partner organisation)"],
    role: "Participant (role to be confirmed)",
    location: "Bordo Village, Jigawa State",
    tags: ["Community", "Rural development", "Northern Nigeria"],
    cover: "bordo",
    approval: "approved",
    sections: {
      context: [
        "Bordo is a rural community in Jigawa State, north-west Nigeria. HelpMum is a Nigerian social enterprise working on maternal and child health. This page covers Paul's involvement in one project only. HelpMum's wider work and achievements are its own.",
      ],
      challenge: null,
      insight: null,
      contribution: ["In August 2021 Paul took part in a rural transformation project in Bordo Village, carried out in conjunction with HelpMum. His specific role is being confirmed."],
      approach: null,
      delivered: null,
      outcome: null,
      lessons: null,
    },
    evidence: [
      { label: "Paul Toje on LinkedIn: project entry", url: "https://ng.linkedin.com/in/paul-toje-61a90b107", note: "First-person project listing (August 2021)." },
    ],
  },
  ...[
    candidate("wakeel", "Wakeel", "Agency banking distribution: agent activation, field operations and reporting.", "Banking & distribution", "historical", "To be confirmed", "A public repository named Wakeelboost exists on Paul's GitHub account; its relationship to this work is unconfirmed."),
    candidate("altbox-altphones", "ALTBOX and Altphones", "A financial-inclusion distribution concept: physical service points for financial services, combined with mobile phone distribution.", "Financial inclusion", "proposed", "Concept"),
    candidate("credit360", "Credit360", "A retail credit innovation candidate named in Paul's brief. Scope, stage and ownership to be confirmed.", "Fintech", "in-development", "To be confirmed"),
    candidate("araf", "ARAF", "A product candidate named in Paul's brief. Scope, stage and ownership to be confirmed.", "Fintech", "prototype", "To be confirmed", "A public TypeScript repository named ARAF exists on Paul's GitHub account."),
    candidate("dkta", "DKTA", "A technology consultancy and enterprise-building company focused on practical technology development and business problem-solving.", "Technology", "in-development", "To be confirmed"),
    candidate("stitchworks-collective", "StitchWorks Collective", "A proposed garment-production Common Facility Centre in Jos, giving tailors shared equipment and coordinated production contracts.", "Enterprise", "proposed", "Proposed", "A public repository named Stitch-works exists on Paul's GitHub account."),
  ],
];

function candidate(slug: string, title: string, summary: string, industry: Project["industry"], status: Project["status"], stage: string, lead?: string): Project {
  return {
    slug,
    title,
    tagline: summary,
    summary,
    status,
    stage,
    industry,
    year: 2026,
    period: "To be confirmed",
    organisation: "To be confirmed",
    credits: [],
    role: "To be confirmed",
    tags: [industry],
    cover: "type",
    approval: "pending",
    sections: { context: null, challenge: null, insight: null, contribution: null, approach: null, delivered: null, outcome: null, lessons: null },
    evidence: [{ label: "Paul's redesign brief (1 December 2026)", note: `Named as a candidate for verification, not an approved case study.${lead ? ` ${lead}` : ""}` }],
  };
}

export const statusLabels: Record<Project["status"], string> = {
  live: "Live product",
  initiative: "Approved initiative",
  prototype: "Prototype",
  "in-development": "In development",
  proposed: "Proposed venture",
  historical: "Past contribution",
};

export const sectionHeadings: Record<keyof Project["sections"], string> = {
  context: "Context",
  challenge: "Challenge",
  insight: "Insight",
  contribution: "Contribution",
  approach: "Approach",
  delivered: "What was built",
  outcome: "Verified outcome",
  lessons: "Lessons learned",
};
