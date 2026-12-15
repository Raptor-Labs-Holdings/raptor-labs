import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/Legal";
import { TermsContent } from "@/components/site/legal-content";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use: Raptor Labs" },
      { name: "description", content: "The terms that apply when you use the Raptor Labs website." },
      { property: "og:title", content: "Terms of Use: Raptor Labs" },
      { property: "og:description", content: "The terms that apply when you use the Raptor Labs website." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <LegalPage title="Terms of Use" updated="December 13, 2026">
      <TermsContent />
    </LegalPage>
  ),
});
