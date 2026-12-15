# Hero: stones assemble into a Pantheon-style temple

## What visitors see
- The image beside the headline opens on a loose formation of carved stone blocks, column drums and capital pieces resting on the ground, in the site's dark purple night palette.
- Over about 5 seconds the stones rise and settle into place, course by course: the base steps first, then the columns, then the triangular pediment, then the dome.
- It ends on a finished, softly lit classical temple inspired by the Pantheon (columned portico, pediment, dome), and stays there. It plays once.
- Edges keep dissolving softly into the page, as now.
- Visitors who prefer reduced motion see only the finished temple.

## Removed
- The blueprint paper and the city skyline artwork.

## Technical details
- Generate three pixel-aligned images with the media CLI from one composition: scattered stones, half-built temple, finished temple (same camera, lighting, ground and sky). Upload as Lovable assets; delete the blueprint and skyline pointers once unused.
- BlueprintHero.tsx: stack the stages and reveal each with an upward `clipPath` plus a light settle (small translateY + opacity) so blocks read as lifting into place; framer-motion, single play, reduced motion shows the final frame.
- Rename alt text to describe the temple; keep the hero-fade mask and layout.
- Update AGENTS.md hero rule and design/brand.md.
- Check sequence frames at 1280 and 390 plus reduced motion.
