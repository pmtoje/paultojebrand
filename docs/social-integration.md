# Connecting the Site to Paul's Verified Profiles

The aim is for this site to be the canonical home of Paul's professional identity, and for every verified profile to point back to it.

## Already in place

- **`rel="me"` links** to the three confirmed profiles (LinkedIn, Medium, GitHub) in the header menu, footer, About page and Contact page.
- **Person structured data** (`sameAs`) lists the same three URLs, so search engines can connect the profiles to the site.
- **Share images:** each page, case study and essay has its own 1200×630 Open Graph image.
- **Canonical URLs:** Medium essays canonicalise to Medium, because that's where they were first published. Future essays written here should canonicalise *here*, with Medium as the copy.

## For Paul to do (about 20 minutes)

1. **LinkedIn:** add the site under *Contact info → Website* and in the *Featured* section. Add the URL to the About text.
2. **Medium:** add the site to the profile bio. When cross-posting a new essay, use Medium's "Import a story" so it records the original URL as canonical.
3. **GitHub:** set *Name* to "Paul Toje" and add the site URL to the profile. This also strengthens the identity link between `pmtoje` and Paul.
4. **Facebook, X, Instagram** (if you use them): send the exact profile URLs. They'll be added to `socialProfiles` in `content/site.ts` only once each is confirmed in `research/social-accounts.md`. Put the site URL in each bio.
5. **Google Search Console:** verify the domain and submit `/sitemap.xml`.
6. Use **one consistent photo and headline** across all profiles once a portrait is chosen.

## Rules

- Never add a profile that isn't marked *Confirmed* in `research/social-accounts.md`.
- No follower counts, embedded feeds or third-party tracking widgets: they add trackers and break the CSP.
