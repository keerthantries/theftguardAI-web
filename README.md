# VSAAS Surveillance

Marketing site on Next.js (App Router) + Tailwind CSS, exported as static HTML.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export -> out/
npm run preview  # serve out/ locally
```

- Markup: `app/page.jsx` (one page, plain JSX — no client state)
- Head/metadata: `app/layout.jsx`
- Client behaviour: `src/js/modules/*`, loaded after hydration by `components/Boot.jsx`
- Styles: `src/styles/` — `main.css` controls cascade order
- Plan and backend roadmap: `docs/PLAN.md`

Deploy: Firebase Hosting with `public: "out"` (`next build` runs first).
Set `NEXT_PUBLIC_LEADS_ENDPOINT` (see `.env.example`) once the lead API exists.
