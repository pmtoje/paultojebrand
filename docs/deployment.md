# Deployment

**Do not deploy publicly until Paul has reviewed a preview build and answered the blocking items in `PROJECT_STATUS.md`.**

## Requirements

- Node.js 20.9 or later, npm
- A host that runs Next.js 16 (Vercel is the simplest; any Node host that supports `next start` also works)
- For the contact form: a [Resend](https://resend.com) account with a verified sending domain

## Environment variables

| Variable | Preview | Production |
|---|---|---|
| `SITE_MODE` | unset (preview: drafts visible, `noindex`) | `production` |
| `NEXT_PUBLIC_SITE_URL` | preview URL | `https://<confirmed domain>`. `paultoje.com` is a **placeholder** until confirmed. |
| `RESEND_API_KEY` | optional | required for delivery |
| `CONTACT_TO_EMAIL` | optional | the inbox Paul chooses |
| `CONTACT_FROM_EMAIL` | optional | an address on the Resend-verified domain |
| `CONTACT_DRY_RUN` | `true` for testing | ignored |

If any contact variable is missing, the form validates input but tells visitors it can't accept messages yet, and points them to LinkedIn. It never shows a false success message.

`SITE_MODE` applies at **build time**, because pages are prerendered. Rebuild after changing it.

## Vercel

1. Import the GitHub repository. The framework is detected automatically.
2. Set the variables above for the **Production** and **Preview** environments separately. Leave `SITE_MODE` unset in Preview.
3. Deploy. Every push to a branch creates a preview deployment that can't be indexed.
4. Add the domain under Settings → Domains. Then set `NEXT_PUBLIC_SITE_URL` and redeploy.
5. Recommended: add a Vercel Firewall rate-limit rule for `POST /api/contact`. The built-in limiter keeps its counts in memory, so they reset whenever an instance restarts and aren't shared between instances.

## Other Node hosts

```bash
npm ci
SITE_MODE=production NEXT_PUBLIC_SITE_URL=https://example.com npm run build
SITE_MODE=production npm start   # port 3000; put HTTPS and a reverse proxy in front
```

## Checklist before launch

- [ ] `npm run check` passes (typecheck, lint, unit tests, build)
- [ ] `npm run test:e2e` passes (preview and production builds)
- [ ] `npm run qa:screenshots -- http://localhost:3200 qa/screenshots/after` reviewed by eye
- [ ] Paul has approved or edited every `pending` item he wants live (`PROJECT_STATUS.md` → Approvals)
- [ ] Domain set, `NEXT_PUBLIC_SITE_URL` updated, and a real test message sent and received
- [ ] Sitemap submitted to Google Search Console and Bing Webmaster Tools
- [ ] The site URL added to LinkedIn, Medium and GitHub profiles (`docs/social-integration.md`)

## Security headers

Set in `next.config.ts` for every route: Content-Security-Policy, HSTS (2 years, preload), `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` and `Cross-Origin-Opener-Policy`. The CSP allows `'unsafe-inline'` scripts, which Next.js needs for statically rendered pages. The theme script is inline for the same reason. See `docs/qa-report.md`.
