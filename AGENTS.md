# AGENTS.md — working rules for web1

Next.js + Tailwind marketing site. One page. Rules exist to keep diffs small
and token use low.

## 1. Scope discipline

- Work only on the part of `app/page.jsx` the user names. Never re-read or
  refactor unrelated sections.
- Do not open `node_modules/`, `out/`, `.next/`, `package-lock.json`, or git
  history unless explicitly asked. `out/` is build output — never edit it.
- Never rebuild, reinstall or run the QA browser pass unless the user asks or
  the change cannot be verified by reading the diff.
- No dependency installs, no version bumps, no "while I'm here" cleanups.

## 2. Smallest possible diff

- Use targeted edits. Never rewrite a whole file above ~50 lines unless it is
  the file the user asked to rebuild.
- No reformatting, no reordering, no renaming of existing classes/ids.
- New copy/markup belongs in `app/page.jsx`; new styling in the matching
  section file; new behaviour in `src/js/modules/`.
- Keep `className`, self-closed voids, `style={{}}` (JSX — not `class`/`style="…"`).

## 3. Where things live

```
app/page.jsx              all markup, in section order
app/layout.jsx            metadata, fonts, JSON-LD, js flag
src/styles/app.css        tailwind entry (no preflight) + @theme tokens
src/styles/main.css       cascade order — do not reorder
src/styles/tokens.css     colours, fonts, radii
src/styles/base.css       reset, .w .lead .pill .big .btn .rv, section themes
src/styles/sections/*.css one file per section (#home → hero.css, etc.)
src/styles/components/*   cards, marquee, accordion, live-video
src/styles/refinements.css  LATE override pass — beats everything above
src/js/modules/*.js       one behaviour per section
src/js/lib/api.js         form submit seam
components/Boot.jsx       loads the modules after hydration
```

If a style "doesn't apply", check `refinements.css` first.

## 4. Content that is not in page.jsx

Card/plan/chat/stat text is rendered by JS for these sections:

```
pricing      -> src/js/modules/pricing.js  (PL, MODS)
industries   -> industry-bars.js, industry-tabs.js (IND, IB)
features     -> feature-tabs.js (CAP)
dashboard    -> dashboard.js (KP, CN)
testimonials -> testimonials.js (TQ)
assistant    -> assistant.js (Q)
```

Edit there, not in the markup, when the user asks to change those words/numbers.

## 5. Tailwind usage

Utilities are live in `page.jsx` (`pt-10`, `mt-7`, `mt-[34px]`, `items-start`,
`aspect-[864/496]`). Preflight is off on purpose — do not enable it.
Use utilities for one-off spacing/layout; use a component class for anything
repeated.

## 6. Output style

- One or two lines: which file(s) changed and what changed. No essays, no
  summaries of untouched work, no "next steps" unless asked.
- If something is ambiguous, pick the obvious option, do it, and say which
  assumption you made in one line.

## 7. Exception clause

Rules 1–2 may be relaxed only for the specific part needed to deliver the UI
the user asked for — e.g. a section genuinely needs restructuring, or a visual
requires a new stylesheet file or a new JS module. Relax as narrowly as
possible, and state in one line what was relaxed and why.
