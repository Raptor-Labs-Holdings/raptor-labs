import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/Legal";
import { PrivacyContent } from "@/components/site/legal-content";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy: Raptor Labs" },
      { name: "description", content: "How Raptor Labs collects, uses and protects personal information." },
      { property: "og:title", content: "Privacy Policy: Raptor Labs" },
      { property: "og:description", content: "How Raptor Labs collects, uses and protects personal information." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <LegalPage title="Privacy Policy" updated="December 13, 2026">
      <PrivacyContent />
    </LegalPage>
  ),
});
