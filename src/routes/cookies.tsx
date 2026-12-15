import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/Legal";
import { CookieContent } from "@/components/site/legal-content";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Cookie Policy: Raptor Labs" },
      { name: "description", content: "The cookies and similar technologies used on the Raptor Labs website." },
      { property: "og:title", content: "Cookie Policy: Raptor Labs" },
      { property: "og:description", content: "The cookies and similar technologies used on the Raptor Labs website." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <LegalPage title="Cookie Policy" updated="December 13, 2026">
      <CookieContent />
    </LegalPage>
  ),
});
