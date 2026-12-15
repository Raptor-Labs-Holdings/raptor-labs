import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { needsAnswer, readChoice, saveChoices, onConsentChange } from "@/lib/consent";

const OPEN_EVENT = "raptor:open-cookie-settings";
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [gpc, setGpc] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const onPolicy = pathname === "/cookies" || pathname === "/privacy";
  const modal = visible && !onPolicy;

  useEffect(() => {
    setGpc((navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
    void needsAnswer(["analytics"]).then((n) => n && setVisible(true));
    const open = () => {
      setAnalytics(readChoice("analytics") === "granted");
      setSettings(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_EVENT, open);
    const off = onConsentChange(() => setAnalytics(readChoice("analytics") === "granted"));
    return () => { window.removeEventListener(OPEN_EVENT, open); off(); };
  }, []);

  useEffect(() => {
    const main = document.getElementById("site-content");
    if (!main) return;
    if (modal) {
      main.setAttribute("inert", "");
      document.body.style.overflow = "hidden";
      panelRef.current?.querySelector<HTMLElement>("button")?.focus();
    } else {
      main.removeAttribute("inert");
      document.body.style.overflow = "";
    }
    document.body.style.paddingBottom = visible && onPolicy ? `${panelRef.current?.offsetHeight ?? 0}px` : "";
    return () => { main.removeAttribute("inert"); document.body.style.overflow = ""; document.body.style.paddingBottom = ""; };
  }, [modal, visible, onPolicy, settings]);

  if (!visible) return null;
  const close = () => { setVisible(false); setSettings(false); };
  const all = (c: "granted" | "denied") => { saveChoices({ analytics: c }); close(); };
  const btn = "flex-1 rounded-full border border-primary bg-primary px-5 py-2.5 type-small font-medium text-primary-foreground transition hover:bg-primary-glow";

  return (
    <div className={modal ? "fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm" : "fixed inset-x-0 bottom-0 z-50 p-4"}>
      <div
        ref={panelRef}
        role="dialog"
        aria-modal={modal ? "true" : undefined}
        aria-labelledby="cookie-title"
        onKeyDown={(e) => {
          if (!modal || e.key !== "Tab") return;
          const f = panelRef.current?.querySelectorAll<HTMLElement>("button, a, input");
          if (!f || f.length === 0) return;
          const first = f[0]; const last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
        }}
        className="mx-auto w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl"
      >
        <h2 id="cookie-title" className="type-card-title">Your privacy choices</h2>
        <p className="mt-2 type-small text-muted-foreground">
          We count visits without identifying you. If you accept, we also measure clicks. This helps us improve the site.{" "}
          <Link to="/cookies" className="text-lavender underline underline-offset-2">Cookie Policy</Link>
        </p>
        {settings && (
          <div className="mt-5 space-y-3">
            <div className="flex items-center justify-between rounded-xl border border-border p-3">
              <div><p className="type-small font-medium">Necessary</p><p className="type-caption text-muted-foreground">Needed for the site to work.</p></div>
              <span className="type-caption text-muted-foreground">Always on</span>
            </div>
            <label className="flex items-center justify-between gap-4 rounded-xl border border-border p-3">
              <div><p className="type-small font-medium">Analytics, provided by Lovable</p><p className="type-caption text-muted-foreground">We count visits without identifying you.{gpc ? " Your browser's privacy signal applies, so this stays off." : ""}</p></div>
              <input type="checkbox" role="switch" className="size-5 accent-primary" checked={gpc ? false : analytics} disabled={gpc} onChange={(e) => setAnalytics(e.target.checked)} />
            </label>
            <button type="button" className={`${btn} w-full`} onClick={() => { saveChoices({ analytics: analytics ? "granted" : "denied" }); close(); }}>Save choices</button>
          </div>
        )}
        <div className="mt-5 flex gap-3">
          <button type="button" className={btn} onClick={() => all("denied")}>Reject all</button>
          <button type="button" className={btn} onClick={() => all("granted")}>Accept all</button>
        </div>
        {!settings && (
          <button type="button" onClick={() => { setAnalytics(readChoice("analytics") === "granted"); setSettings(true); }} className="mt-3 w-full text-center type-small text-muted-foreground underline-offset-2 hover:underline">Cookie settings</button>
        )}
      </div>
    </div>
  );
}
