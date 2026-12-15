# Contact section: remove background boxes, crisp fields

## What changes
- Remove the purple gradient card behind "Get in touch with us" and the dark card behind the form. Both sit directly on the flat section background, matching the rest of the site.
- Remove the glow orb behind the section.
- Left column: eyebrow, heading, intro and email link stay, as plain text with no box.
- Form fields become crisp, simple boxes: square-ish corners (small radius), 1px border, transparent fill, no inner shading. On focus, the border turns purple with no glow ring.
- Message box uses the same style.
- Send button keeps its purple fill but loses the glow shadow.
- A thin 1px divider between the two columns on desktop keeps the layout structured.

## Unchanged
- All wording, fields, validation, consent checkbox, success message and how enquiries are saved and emailed.

## Technical details
- Only `src/components/site/Contact.tsx`: drop card classes on both `Reveal` wrappers and the `glow-orb` div; update the shared `field` class to `rounded-md border border-border bg-transparent ... focus:border-primary-glow` without `ring`; remove the button `shadow-[...]`.
- Check at 1280 and 390 in the browser.
