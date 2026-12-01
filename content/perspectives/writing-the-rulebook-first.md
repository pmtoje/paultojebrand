---
title: "Writing the Rulebook First"
date: "2026-12-01"
category: product-strategy
kind: essay
summary: "Why the GOSA cooperative system was built from the society's policy manual outward, and what that order of work protects."
tags: [Cooperatives, Governance, Software, Systems for the Last Mile]
state: published
featured: true
citations:
  - label: "GOSA public repository (README, ROADMAP, Phase 7 acceptance, October 2026 audit)"
    url: "https://github.com/pmtoje/GOSA"
---

> Systems for the Last Mile, No. 1. A series on building things people can depend on, in the places they are hardest to build.

Every cooperative already has software. It is the policy manual.

The manual says who may join and what they must provide. It says how contributions are made, what a member may borrow and against what, who must approve a loan of a given size, and what happens when repayments stop. It is a program written in English and run by people. Like any program, it is only as good as its execution: a rule that is applied one way on Monday and another way on Thursday does not protect anyone.

That was the starting point for the digital operating system I have been building for the GOSA Lagos Branch Alumni Cooperative Society. The goal was not to "digitise the cooperative". It was narrower and harder: make the society's own rules run the same way every time, and make it possible for committees, auditors and members to check afterwards that they did.

## Start from the manual, not the screens

The tempting way to build software for an organisation is to start with what people see: a member dashboard, a loan form, a report. The rules get filled in later, usually as hard-coded numbers scattered through the code.

We went the other way. The society's *Cooperative Policy & Operations Manual* (2026 edition) is the specification. Every limit, rate and threshold in the system is a policy record that cites the section of the manual it comes from. When someone asks "why did the system refuse this loan?", the answer points to a paragraph a member can read.

There was a complication that turned out to be the most useful constraint of the whole project: the manual is still a draft. Many of its numbers have not yet been adopted by the governing body.

So nothing is hard-coded. Each policy is versioned. Changing one needs an independent approver, so the person who proposes a new limit cannot also switch it on. Settings the manual leaves open stay switched off until they are decided. The software does not pretend the institution has made decisions it has not made.

## Build in the order the institution needs

The manual also suggested an order of work, and we followed it: controls first, then money, then lending, then governance, then reporting and member services, with hardening last.

Controls come first because everything else depends on them. Before the system held a single naira, it had membership and KYC, roles, maker-checker approvals for sensitive actions, and an audit trail in which each entry is chained to the one before it by a cryptographic hash. If someone edits history, the chain breaks and the integrity check says so.

Money came next, as a double-entry ledger. Entries must balance. Balances can never go negative. The ledger is append-only: mistakes are corrected with new entries, never by rewriting old ones. These rules are enforced in the database as well as in the application code, so a bug in one layer is caught by the other.

Only then did we build lending: eligibility, scoring, guarantors, tiered approval, signed offers, repayments, arrears and provisioning. Lending is where a cooperative can hurt its members fastest, so it sits on top of the controls and the ledger rather than beside them.

Governance and treasury followed: committees, resolutions, conflict-of-interest declarations, and a 90-day liquidity ratio that every disbursement and investment has to pass. Reporting came last because reports are only as trustworthy as the records beneath them.

## Separation of duties is the product

In a small member organisation, the same few people often hold several roles. That is normal, and it is also where most of the risk lives. The most important feature in the system is not a screen; it is the rule that the person who initiates a sensitive action cannot be the person who approves it.

The project's tests check this across 26 workflow types. It is unglamorous work. It is also the part members never see and most need.

## Honest about where it stands

According to the project's own documentation, all seven build phases are complete for everything that can be done in-house. An October 2026 QA and security audit concluded that the system is ready for staging and user acceptance testing, and not yet for production. An external penetration test and an assistive-technology audit are prepared but have not been performed. It is not yet handling members' real money.

I think that status is worth stating plainly. An institution earns trust by being clear about what it has and has not done. Its software should do the same.

## What carries over

None of this is specific to one cooperative. Any organisation that runs on written rules (a cooperative, an association, a savings group, an agent network) faces the same question: are the rules applied consistently, and can anyone check?

Three habits from this build travel well:

1. **Treat the rulebook as the specification.** If a behaviour cannot be traced to a written rule, either the rule is missing or the behaviour is wrong.
2. **Make undecided things visibly undecided.** A setting that is off until the governing body decides is safer than a sensible-looking default nobody approved.
3. **Build controls before features.** Audit trails, approvals and balanced ledgers are cheap to build first and very expensive to add later.

The last mile is not only a place. It is also the distance between a rule written in a manual and the moment it is applied to a real member's money. That is the distance this series is about.

*The system's source and documentation are public on [GitHub](https://github.com/pmtoje/GOSA). The case study is [here](/work/gosa-cooperative-operating-system).*
