/**
 * Cookie consent state. Stored in localStorage (strictly necessary, so it
 * needs no consent itself). Non-essential scripts load only after opt-in.
 */
export type Consent = { analytics: boolean; decidedAt: string; version: number };

const KEY = "rl-consent";
const VERSION = 1;
const EVENT = "rl-consent-change";
export const OPEN_SETTINGS_EVENT = "rl-consent-open";

export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Consent;
    return value.version === VERSION ? value : null;
  } catch {
    return null;
  }
}

export function saveConsent(analytics: boolean) {
  const value: Consent = { analytics, decidedAt: new Date().toISOString(), version: VERSION };
  try {
    localStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    /* private mode: choice lasts for this page view only */
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: value }));
  applyConsent(value);
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}

/**
 * Vercel Web Analytics, loaded only after the visitor opts in. It sets no
 * cookies and is served from this site's own domain (/_vercel/insights/),
 * so the Content-Security-Policy's 'self' already covers it. Turn it on in
 * the Vercel dashboard: Project → Analytics → Enable.
 */
declare global {
  interface Window {
    va?: (...args: unknown[]) => void;
    vaq?: unknown[][];
  }
}

let analyticsLoaded = false;

export function applyConsent(consent: Consent | null) {
  if (!consent?.analytics) {
    // Consent withdrawn after the script loaded: reload so it is gone.
    if (analyticsLoaded) window.location.reload();
    return;
  }
  if (analyticsLoaded) return;
  analyticsLoaded = true;

  // Only on the deployed site; the script does not exist locally.
  if (!import.meta.env.PROD || location.hostname === "localhost") return;

  window.va = (...args: unknown[]) => {
    (window.vaq = window.vaq || []).push(args);
  };
  const script = document.createElement("script");
  script.defer = true;
  script.src = "/_vercel/insights/script.js";
  script.dataset.sdkn = "raptor-labs";
  document.head.appendChild(script);
}
