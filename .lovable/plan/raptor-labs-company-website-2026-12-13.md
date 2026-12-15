# Raptor Labs — Company Website

A single, long-scroll website for Raptor Labs (AI Transformation Consultancy, est. 2026), built from your Figma wireframe and wording, styled like your capabilities deck: near-black background, purple glow, faint dot grid, pixel-square accents and your pixel raptor logo. Motion inspired by King Company Consulting: smooth fade/slide-ins on scroll, sticky glass navigation, refined hover states.  
  
Raptor Labs is an AI deployment firm that helps small and mid-sized businesses and founder-led companies put AI to work. Its model is productivity as a service, which means clients pay for shipped output, not hours or headcount. Most companies are ready to use AI long before their systems and teams are ready to support it, and Raptor Labs closes that gap so the technology pays off and people trust it. The tagline is "Empowering & Simplifying AI."

## Page flow

```text
[Logo]            Why us | What we do | How we work | Industries | [Get in touch ↗]
1. Opening screen   – blueprint → working system animation + intro copy + CTA
2. How we work      – Raptor Labs Success Model (4 animated steps)
3. Industries       – who we serve, with animated dropdowns
4. What we do       – 6 expandable service buckets + "What this means for your business"
5. Why us           – Productivity as a service vs. traditional consulting
6. Our mission      – large quote
7. Get in touch     – contact form + info@raptorlabs.co
   Footer           – links, Privacy Policy, Cookie Policy, Terms, cookie settings, © 2026
```

## Sections

1. **Opening screen** — Your Part 1 text and the "Get in touch for a free AI Diagnostic" button. On the right, the signature animation: white-on-purple blueprint line drawings (boxes, connectors, a disconnected/broken flow) draw themselves in, then the lines fill with color, gaps connect, data pulses travel along the paths and it becomes a glowing, working dashboard/system. Plays once on load, then idles with gentle pulses.
2. **How we work** — "Raptor Labs Success Model": AI Diagnostic → Strategy → AI Transformation → Operate & Scale, with your exact descriptions. Cards reveal in sequence with an animated connecting line; hovering or tapping a step highlights it. Your note about transparency, no lock-in, no platform fee and data staying in your environment sits beneath.
3. **Industries** — Left: Health-Tech, Financial Management, Professional Services, each with a short line I'll write. Right: two cards, "Small → Medium Businesses" and "Emerging Founder-led Companies", that open with a springy expanding animation to show your dropdown text.
4. **What we do** — Header with "AI enablement runs through all of this…". Six cards (AI workflows, AI Skill Creation, Custom software, Systems integration, Workflow automation, Embedded AI talent) that expand to reveal a small animated illustration explaining each one. Then "What this means for your business" with the 5 result cards from your deck.
5. **Why us** — "Productivity as a service" comparison, the Raptor Labs side glowing purple and its checkmarks animating in.
6. **Our mission** — The quote, with "productivity as a service" highlighted, signed "The Partners of Raptor Labs".
7. **Get in touch** — Left panel with your copy and [info@raptorlabs.co](mailto:info@raptorlabs.co); form with Name, Phone, Email, Business, Description, a privacy consent checkbox, and "A member from Raptor Labs will be in touch within 24 hours."

## Compliance pieces

- Privacy Policy, Cookie Policy and Terms of Use pages, written for Raptor Labs.
- Cookie banner with Accept all / Reject all / Cookie settings, and a footer link to change the choice later.
- Contact form consent checkbox linking to the Privacy Policy.
- Accessibility: keyboard-usable dropdowns, readable contrast, and reduced motion for visitors who turn animations off.
- Page titles and descriptions for search and link previews.

I can't give legal advice: please have the policy text reviewed by someone who knows the rules in your clients' regions.

## Contact form delivery

Submissions are saved securely, and an email notification goes to [info@raptorlabs.co](mailto:info@raptorlabs.co) for each new enquiry, so none are missed. You can also see all enquiries in your Cloud dashboard.

## Technical details

- TanStack Start web app; single home route with anchor sections, plus `/privacy`, `/cookies`, `/terms`.
- Lovable Cloud: `contact_submissions` table (insert-only for visitors, no public reads), server-side validation with zod, owner notification email via the owner-notification skill.
- Logo: recreate the pixel raptor + "RAPTOR LABS" wordmark as a clean SVG traced from the deck image so it stays sharp; upload the original via lovable-assets as fallback.
- Animations: framer-motion for scroll reveals and dropdowns; hero animation as an SVG with stroke-dash drawing + staged fills and moving pulse dots.
- Fonts: Space Grotesk (headings), Inter (body), JetBrains Mono (small labels like "THE MODEL"), matching the deck.
- Design tokens: background #07060B, surface #121019, purple #7C3AED / #A855F7, magenta accent #C026D3, lavender text #C4B5FD.
- Cookie banner via the lovable-cookie-consent-banner skill (Google Consent Mode ready).

## Optional ideas

- Separate pages per service later.
- A booking calendar for the free AI Diagnostic.