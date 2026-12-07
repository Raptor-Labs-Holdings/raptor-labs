import { useEffect } from "react";

import siteConfig from "../site-pages.json";
import { CookieConsent } from "@/components/site/cookie-consent";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { HomePage } from "@/pages/home";
import { NotFoundPage } from "@/pages/not-found";
import { PrivacyPage } from "@/pages/privacy";
import { TermsPage } from "@/pages/terms";
import { WhyAiStallsPage } from "@/pages/why-ai-stalls";

const COMPONENTS: Record<string, () => React.JSX.Element> = {
  "/": HomePage,
  "/privacy": PrivacyPage,
  "/terms": TermsPage,
  "/why-ai-stalls": WhyAiStallsPage,
};

function setMeta(selector: string, attr: "content" | "href", value: string) {
  document.querySelector(selector)?.setAttribute(attr, value);
}

/** Fade sections in as they enter the viewport. */
function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    items.forEach((el) => observer.observe(el));
    document.documentElement.classList.add("rl-js");
    return () => observer.disconnect();
  }, []);
}

/** React renders after load, so the browser misses #hash targets; scroll to them ourselves. */
function useHashOnLoad() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, []);
}

export function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const page = siteConfig.pages.find((p) => p.path === path);
  const Page = (page && COMPONENTS[path]) || NotFoundPage;

  useEffect(() => {
    if (!page) {
      document.title = "Page not found | Raptor Labs";
      return;
    }
    const url = `${siteConfig.origin}${page.path}`;
    document.title = page.title;
    setMeta('meta[name="description"]', "content", page.description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:title"]', "content", page.title);
    setMeta('meta[property="og:description"]', "content", page.description);
    setMeta('meta[name="twitter:title"]', "content", page.title);
    setMeta('meta[name="twitter:description"]', "content", page.description);
  }, [page]);
  useReveal();
  useHashOnLoad();

  return (
    <>
      <a className="rl-skip" href="#main">
        Skip to content
      </a>
      <SiteNav />
      <main className={path === "/" ? "rl-page" : "rl-page rl-page--sub"} id="main" tabIndex={-1}>
        <Page />
      </main>
      <SiteFooter />
      <CookieConsent />
    </>
  );
}
