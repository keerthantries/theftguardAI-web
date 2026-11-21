# VSAAS Surveillance — site plan

Single marketing page, static, no framework. The goal is a codebase a
professional team can hand over: predictable file layout, one owner per file,
no inline styles or scripts, and a clear seam for the backend.

## Current state (phase 1 — done)

```
web1/
├─ app/
│  ├─ layout.jsx           metadata, fonts, JSON-LD, JS flag
│  ├─ page.jsx             the whole page (static markup)
├─ components/Boot.jsx     loads the behaviour modules after hydration
├─ next.config.mjs         output: "export" -> out/
├─ postcss.config.mjs      @tailwindcss/postcss
├─ .env.example            leads endpoint + firebase keys
├─ public/                 favicon.svg, robots.txt
├─ src/
│  ├─ styles/
│  │  ├─ app.css           entry: tailwind theme, then main.css, then utilities
│  │  ├─ main.css          import order = cascade order
│  │  ├─ tokens.css        design tokens (:root custom properties)
│  │  ├─ base.css          reset, typography, section themes, a11y helpers
│  │  ├─ a11y.css          prefers-reduced-motion
│  │  ├─ refinements.css   later override pass (see phase 2)
│  │  ├─ components/       marquee, cards, accordion, live-video
│  │  └─ sections/         one file per page section
│  └─ js/
│     ├─ main.js           imports every module, in DOM order
│     ├─ lib/dom.js        $, $$, reducedMotion, createTabs
│     ├─ lib/api.js        submitLead() — the backend seam
│     └─ modules/          one behaviour per file
└─ docs/PLAN.md
```

React owns structure only: `page.jsx` is a server component with no state, and
`Boot.jsx` runs the 22 DOM modules once after hydration. That keeps the canvas
simulations, scroll spy and pricing state out of React until they are rewritten
one section at a time.

Rules of the house:

- `app/page.jsx` holds structure only. Any new styling goes in a section file or
  a Tailwind utility; any new behaviour goes in a module.
- New interactive UI should be a React client component (`"use client"`) rather
  than another entry in the boot bundle.
- A module must early-return when its markup is absent, so sections can be
  deleted without breaking the bundle.
- Files in `src/styles/main.css` are imported in cascade order. New files go at
  the position that matches the page order, never at the top.
- Tailwind is used for one-off layout/spacing (e.g. `pt-10`, `mt-[34px]`,
  `items-start`). Repeated patterns get a component class instead.
- Preflight is deliberately not imported — the legacy design system already
  normalises the document and preflight would shift the current visuals.

### Tailwind setup

`src/styles/app.css`:

```css
@import "tailwindcss/theme.css" layer(theme);
@import "./main.css";
@import "tailwindcss/utilities.css";   /* last, so utilities win */
```

Brand tokens live in `@theme` (`bg-brand-500`, `text-ink`, `font-mono`, …).
Utilities are unlayered on purpose: the legacy CSS is unlayered too, so equal
specificity resolves by source order — utilities last.

### Forms

`index.html` ships a real `<form method="post" action="/api/leads">` with
names, ids, autocomplete hints, `novalidate`, a honeypot field and an
`aria-live` status line. Without JS it posts to the endpoint; with JS,
`modules/lead-form.js` validates inline and calls `lib/api.js`.

`submitLead()` currently runs in demo mode: it logs the payload and resolves
after 600 ms. Point `NEXT_PUBLIC_LEADS_ENDPOINT` at a real endpoint and it POSTs JSON:

```json
{
  "firstName": "…", "email": "…", "phone": "…", "businessType": "…",
  "location": "…", "message": "…", "consent": true,
  "page": "/", "referrer": null, "submittedAt": "2026-11-21T…Z"
}
```

## Phase 2 — backend (Firebase + SMTP)

1. **Firebase project**: Firestore (region `asia-south1`), App Check
   (reCAPTCHA Enterprise), Hosting (`web1/out`), Functions (Node).
2. **`POST /api/leads` Cloud Function** (HTTPS callable or plain HTTPS):
   - verify App Check token, validate schema (zod), trim/reject unknown keys
   - rate limit per IP (Firestore counter or Cloud Armor)
   - write `leads/{id}` to Firestore with `status: "new"`, `source: "website"`
   - send two emails over SMTP (Nodemailer, creds in Secret Manager):
     notification to sales, acknowledgement to the lead
   - return `{ ok: true, id }`; failures return 4xx/5xx so the UI shows an error
3. **Secrets**: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`,
   `LEADS_TO`, `LEADS_FROM` — Secret Manager only, never in the repo.
4. **Frontend**: set `NEXT_PUBLIC_LEADS_ENDPOINT` at build time; add App Check token
   header inside `lib/api.js` only.
5. **Anti-spam**: honeypot (already in markup), time-to-submit check, App Check,
   server-side rate limit. No CAPTCHA unless abuse shows up.
6. **Optional**: Firestore Security Rules deny all client writes; only the
   Function (admin SDK) writes leads. Admin dashboard reads via a separate
   authenticated app.

## Phase 3 — consolidation and polish

- **CSS**: merge `refinements.css` back into its owning section files, delete
  duplicated declarations and unused selectors (`#wat`, `.spark`, `.bounce`,
  `.sq` overrides). Do this with screenshots at 1440 / 1024 / 390 px before and
  after each merge.
- Rename the short legacy class names (`.w`, `.rv`, `.ac`, `.mc`, `.hg`) to
  BEM-ish names section by section; one commit per section.
- Move remaining inline SVG presentation styles (leak diagram labels) to
  classes.
- **Performance**: self-host Inter + IBM Plex Mono (woff2, `font-display: swap`,
  preload two weights); convert the two CJK-free fonts only. Lazy-load the
  hero video poster and the three `<canvas>` simulations with
  `IntersectionObserver` + `requestIdleCallback`.
- **SEO**: `sitemap.xml`, real canonical domain, `og:image` 1200×630, per-page
  `BreadcrumbList` if more pages are added.
- **Deploy**: Firebase Hosting with `cleanUrls`, immutable cache for
  `/_next/static/**`, `no-cache` for `index.html`, CSP + `X-Content-Type-Options`
  headers in `firebase.json`. `next build` must run before deploy (`public: "out"`).
- **Quality gates**: Lighthouse (perf ≥ 90 mobile), axe-core clean, keyboard
  pass over nav, form, FAQ, pricing, calculator.

## Content to replace before launch

- `hello@your-domain.com`, `+91 00000 00000`, office address
- all "sample"/"placeholder" figures (hero stats, proof chart, testimonials)
- pricing values and the "Most chosen" tag
- partner section, legal pages (`#` links in the footer)
