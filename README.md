# VSAAS Surveillance

Static marketing site built with Vite + Tailwind CSS. One page, no framework.

```bash
npm install
npm run dev      # local dev server
npm run build    # production bundle in dist/
npm run preview  # serve dist/ locally
```

- Markup: `index.html` (structure only)
- Styles: `src/styles/` — `main.css` controls cascade order
- Behaviour: `src/js/modules/` — one module per section; entry is `src/js/main.js`
- Plan and backend roadmap: `docs/PLAN.md`

Set `VITE_LEADS_ENDPOINT` (see `.env.example`) once the lead API exists.
