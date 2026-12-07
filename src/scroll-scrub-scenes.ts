/**
 * Scene data for the Raptor Labs scroll journey.
 *
 * One continuous 15s film, cut into four back-to-back segments so each chapter
 * of copy owns a stretch of the same take. Cuts are frame-adjacent, so the
 * journey reads as one unbroken move. Every poster is the first frame of the
 * encoded clip beside it. Keep this array a module constant.
 */
import { createElement } from "react";

import type {
  ScrollScrubScene,
  ScrollScrubTheme,
} from "@/components/scroll-scrub/scroll-scrub";
import { HeroActions } from "@/components/site/hero-actions";

export const scrollScrubTheme: ScrollScrubTheme = {
  accent: "#a855f7",
  background: "#050506",
  ink: "#f2f3f5",
  muted: "#a3a8b0",
};

const world = (n: string) => ({
  clip: `/assets/world/scene-${n}.mp4`,
  mobileClip: `/assets/world/scene-${n}-mobile.mp4`,
  mobilePoster: `/assets/world/scene-${n}-mobile-poster.png`,
  poster: `/assets/world/scene-${n}-poster.png`,
});

export const scrollScrubScenes: ScrollScrubScene[] = [
  {
    ...world("01"),
    actions: createElement(HeroActions),
    body: "Raptor Labs finds where AI pays off in your business, builds it into the tools you already use, and keeps it running.",
    id: "top",
    label: "Intro",
    scroll: 1.3,
    title: "Your team is ready for AI. Your systems are not. We close that gap.",
  },
  {
    ...world("02"),
    align: "right",
    body: "Every engagement pairs an AI Success Manager with a Forward Deployed Engineer. One is accountable for the outcome and the other writes the code, and both work inside your tools next to your people.",
    id: "team-model",
    label: "The team",
    scroll: 1.2,
    tags: ["Senior from day one", "Inside your stack", "No handoffs"],
    title: "The team that plans it, builds it.",
  },
  {
    ...world("03"),
    body: "We connect your CRM, spreadsheets and inboxes, then let AI handle the routine work while your people approve the steps that matter.",
    id: "systems",
    label: "Systems",
    scroll: 1.2,
    title: "Scattered tools, one working system.",
  },
  {
    ...world("04"),
    align: "right",
    body: "We call it productivity as a service. Pricing follows what gets delivered, so the work stays focused on results and your investment pays back early.",
    id: "pricing",
    label: "Pricing",
    scroll: 1.3,
    title: "You pay for output, not hours.",
  },
];
