import type { ReactNode } from "react";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <main className="dot-grid min-h-screen pt-32 pb-24">
      <article className="mx-auto max-w-3xl px-6">
        <p className="eyebrow">Legal</p>
        <h1 className="mt-3 type-page-title">{title}</h1>
        <p className="mt-3 type-small text-muted-foreground">Last updated: {updated}</p>
        <div className="mt-10 type-body space-y-6 text-muted-foreground [&_a]:text-lavender [&_a]:underline [&_h2]:mt-10 [&_h2]:type-card-title [&_h2]:text-foreground [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
          {children}
        </div>
      </article>
    </main>
  );
}
