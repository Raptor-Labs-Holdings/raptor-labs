// Writes dist/sitemap.xml from site-pages.json. Runs after `vite build`.
import { readFileSync, writeFileSync } from "node:fs";

const { origin, pages } = JSON.parse(readFileSync(new URL("../site-pages.json", import.meta.url), "utf8"));
const today = new Date().toISOString().slice(0, 10);

const urls = pages
  .map(
    (page) => `  <url>
    <loc>${origin}${page.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority.toFixed(1)}</priority>
  </url>`,
  )
  .join("\n");

writeFileSync(
  new URL("../dist/sitemap.xml", import.meta.url),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
console.log(`sitemap.xml: ${pages.length} URLs`);
