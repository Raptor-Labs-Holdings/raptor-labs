import { createFileRoute } from "@tanstack/react-router";
import { Hero, SuccessModel, Industries, WhatWeDo, WhyUs, Mission } from "@/components/site/Sections";
import { Contact } from "@/components/site/Contact";

const title = "Raptor Labs: AI Transformation Consultancy";
const description = "Raptor Labs helps SMBs and founder-led companies put AI to work with productivity as a service: diagnostic, strategy, AI transformation and scale.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <Hero />
      <SuccessModel />
      <Industries />
      <WhatWeDo />
      <WhyUs />
      <Mission />
      <Contact />
    </main>
  );
}
