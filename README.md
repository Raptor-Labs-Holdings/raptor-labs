# raptor-labs

Company site for Raptor Labs (raptorlabs.co). Vite + React, deployed on Vercel.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

- `site-pages.json` every page's path, title and description: drives routing, meta tags and `sitemap.xml` (generated into `dist/` by `scripts/sitemap.mjs` on build). New pages also need adding to the rewrite in `vercel.json`
- `src/App.tsx` routing (`/`, `/why-ai-stalls`, `/privacy`, `/terms`, everything else → 404) and scroll reveal
- `404.html` second build entry; Vercel serves it with a real 404 status for unknown paths
- `src/consent.ts` + `cookie-consent.tsx` cookie banner; load any analytics in `applyConsent()` only
- `src/contact-rules.ts` form validation (mirrored in `api/contact.ts`)
- `vercel.json` HTTPS (HSTS), CSP and other security headers, redirects
- `src/pages/` the three pages
- `src/site-config.ts` contact email, LinkedIn URL, nav links
- `api/contact.ts` Vercel function that emails form submissions (needs `RESEND_API_KEY`, `CONTACT_FROM`; falls back to mailto without them)
- `src/scroll-scrub-scenes.ts` scroll film chapters (copy + clip paths)
- `src/components/site/` page sections and `site.css` (brand tokens and styles)
- `src/components/scroll-scrub/` scroll-driven video engine
- `public/assets/` film clips, icons, images
- `design-brief.md` design decisions
