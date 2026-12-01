# Open Questions for Paul

These are only the questions whose answers change what the site can say. Answer them inline or by editing `content/`. Each answer unlocks something specific.

## Identity and career

1. ~~**Current role.**~~ **Answered (1 Dec 2026):** Technical Product Manager, Strategy & Innovation, The Alternative Bank (new business). Original question: Are you still at Sterling, or now at The Alternative Bank Ltd, or elsewhere? What is your exact current title? *(Unlocks: homepage intro and the "Now" line.)*
2. ~~**Agency banking title.**~~ **Answered (1 Dec 2026):** team member and officer. A project summary video is linked. Original question: Is "Product Manager, Agency Banking, Sterling Alternative Finance" accurate, and for which dates? *(ZoomInfo only.)*
3. **Education.** Please confirm Plateau State University (degree and subject?), the Nexford University MBA (year?) and Boys' Secondary School Gindiri. *(Unlocks: the education section of the About page.)*
4. **Earlier work.** Should news reporting, tutoring or fashion design (Golden Hands Designs) appear in your story? If yes, give dates.
5. **Location.** Is "Lagos, Nigeria" the right public base to show?

## Projects

6. **Agency banking network (Nov 2017).** What was your role, which regions did it cover, and which outcomes may be published (agents onboarded, states, activation rates)? Is anything confidential?
7. **Bordo Village (Aug 2021).** What was delivered, what did you personally do, and was it personal volunteering or employer CSR? Are there approved photos or reports?
8. **GOSA.** The site features the cooperative system as a case study, because the repository is public on your account. Confirm that's acceptable. May the live deployment be linked? What is your relationship to the cooperative? What does GOSA stand for? *(To remove it, set `approval: "pending"` in `content/projects.ts` and `content/ventures.ts`.)*
9. **DKTA, ALTBOX/Altphones, StitchWorks Collective, Wakeel.** For each: may it be public, what is your role, what stage is it at, and is it registered? *(These sit as drafts in `content/ventures.ts` and only appear in preview mode.)*

## Voice and values

10. ~~**Principles.**~~ **Approved (1 Dec 2026).** Original question: The Principles page is a draft drawn from your documented work. Approve, edit or replace each one. *(They show as "Awaiting confirmation" until approved.)*
11. **Faith and values.** Do you want faith or other personal values mentioned? Nothing is stated now.
12. **Medium bio.** Is the "part-time digital marketer, content writer and blogger" bio (brainastro.com) yours?

## Redesign (round 2)

18. **How should your GOSA role be described?** The commit history shows the system was built with AI assistance (Claude Code) under your account. The site currently says "Product owner. AI-assisted build." Would you prefer different wording, for example naming the people you worked with at the cooperative?
19. **Photographs.** No photograph of you could be accessed: social platforms are blocked from the build environment and your GitHub avatar is a default pattern. Please send **one landscape and one portrait-orientation professional photo** you own the rights to (2400px or larger), plus any approved photos from the Bordo project or agency banking fieldwork. A photo of people other than you also needs their consent. Drop them in `public/images/paul/` and set `portrait` in `content/site.ts`.
20. **GOSA logo.** The cooperative's logo is in the repository (`public/images/gosa-logo.jpeg`) but is **not used** without the cooperative's permission. Do you have it?

## Round 3 (media kit and writing)

21. **Photo terms.** The media kit at `/media` drafts terms for using your photographs (editorial use, crop but don't alter, credit "Courtesy of Paul Toje", no advertising). Approve or edit them in `content/media-kit.ts`, then set `approval: "approved"`.
22. ~~**First essay.**~~ **Approved and published (1 Dec 2026).** Original question: "Writing the Rulebook First" (`content/writing/writing-the-rulebook-first.md`) is a draft in your voice, built only from the GOSA project's documentation. Check especially the first-person framing ("I have been building", "we") against how you describe your role (question 18). Edit it freely, set the publication date, then set `approval: "approved"`.

## Round 4 (redesign v3)

23. ~~**Draft copy in your voice.**~~ **Approved and published (1 Dec 2026).** Original question: Approve or rewrite "How I think", "What comes next", the Becoming Paul reflection and the Beyond the Work introduction (`content/site.ts` → `draftCopy`).
24. **Photo consent.** Can the school (children), the institutional visit, the group selfie and the shared meal be published? Whose consent do you have? Can you name the school or programme, the institution and the occasion?
25. ~~**Proposed photos.**~~ **Answered (1 Dec 2026):** all nine approved, with the green kaftan as the hero. Original question: Nine photos of you alone were proposed from the Drive folder (see `research/missing-assets.md`). Approve or reject each. Should the green-kaftan portrait replace the office portrait in the homepage hero?
26. **Confirmed work (round 5).** Now published from your confirmation and the repositories. Still needed:
   - **Answered 1 Dec 2026:** Credit360 (the "Oyinda" repository, now published), roles (co-founder of DKTA and StitchWorks, founding product manager of Wakeel; DKTA built the AltShop/AltBox hub), bank clearance (granted), team credits (co-product managers, engineers and DevOps), LendTrack (lendtrack.ng, a recovery company), and Blindside (may be named).
   - **Blindside**: the website URL and the four screening cities, when you'd like them listed.
   - **Wakeel** (now published as live since 2023): any figures you can share, such as agents, states or customers served.
   - **Mission to Mangu** (photos and video published 1 Dec 2026, with the community leaders' permission). Any figures you'd like stated, such as families reached or items delivered? Should any team members or partner organisations be credited by name? The site describes the Bassa drive (December 2021) only as context. Would you like it as its own entry?
27. **Instagram `its_paultoje`.** Is it yours, and should it be linked? Do you want X or Facebook listed (exact URLs)?
28. **Beach photo T-shirt.** It shows a church name. Is that fine to publish (see question 11)?
29. **Résumé.** Should the site offer a downloadable résumé? If so, please supply an approved PDF.
30. **Newsletter.** Do you want one? If so, which provider (double opt-in)?

## Practical

13. **Portrait.** Please send a professional portrait you own the rights to. The layout works without one.
14. **Contact.** Which inbox should form submissions go to? (Set `CONTACT_TO_EMAIL` and `RESEND_API_KEY`.) Do you want a public email address shown?
15. **Domain.** What is the production domain? (Set `NEXT_PUBLIC_SITE_URL`. It currently defaults to `https://paultoje.com`, which is a placeholder.)
16. **Other social accounts.** Do you have X, Instagram or Facebook accounts you want listed? Send the exact URLs.
17. **Article text.** May the site republish your Medium essays in full, or should it only link to them? *(The site currently links only.)*
