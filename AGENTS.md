# Agent rules

- Single landing page at `/` with anchor sections (src/components/site/Sections.tsx); legal pages are their own routes (/privacy, /cookies, /terms) — crawlable and linked from the cookie banner.
- Contact form posts through `submitContact` (src/lib/contact.functions.ts): emailed to the owner via Resend (RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL) and, when SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY are set, also stored in `contact_submissions` via the admin client; the table has RLS on with no public policies.
- Hosted on Vercel (nitro preset `vercel` in vite.config.ts); pushes to `main` deploy raptorlabs.co. Images live in src/assets and are imported directly.
- Cookie consent goes only through src/lib/consent.ts; defaults script is the first head script in __root.tsx.
- Animations use framer-motion and must respect reduced motion.
- The hero uses two aligned assets in BlueprintHero.tsx: authentic cobalt blueprint drafting paper and the finished night skyline; reveal the finished scene upward once, and show only the finished frame when reduced motion is requested.
- Service illustrations live in src/components/site/ServiceGraphics.tsx; each capability opens into a complete animated working scene, with movement explaining the service rather than merely pulsing shapes.
- Integration and embedded-talent illustrations reuse the symbol-only logo asset; rotate each orbit separately with `transformBox: "view-box"` and an explicit SVG center so the mark stays readable and the arrow stays centered.
- Large service diagrams reserve a readable minimum width inside their own scroll regions, with `min-w-0` on the services column so phone scrolling never widens the page; analytics are explicitly illustrative.
- Typography uses the shared `type-*` utilities in src/styles.css (display, quote, page/section/card titles, body, small, caption) instead of one-off font-size classes, so hierarchy stays consistent across pages.
- Business results are shown only as the ring in src/components/site/ResultsCycle.tsx: one orbiting arrow drives the active result, paused on hover/focus, static under reduced motion.
- The comparison uses one parent-controlled motion sequence for both columns, with reduced-motion delays disabled, so the conventional approach appears before Raptor Labs on every screen size.
