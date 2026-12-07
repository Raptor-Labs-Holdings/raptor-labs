import { useEffect, useState } from "react";

import { OPEN_SETTINGS_EVENT, applyConsent, readConsent, saveConsent } from "@/consent";

/** Bottom banner asking for analytics consent. Reopened from the footer's "Cookie settings". */
export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const existing = readConsent();
    applyConsent(existing);
    if (!existing) setOpen(true);
    const reopen = () => {
      setAnalytics(readConsent()?.analytics ?? false);
      setDetails(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, reopen);
  }, []);

  if (!open) return null;

  const decide = (value: boolean) => {
    saveConsent(value);
    setOpen(false);
  };

  return (
    <section aria-label="Cookie preferences" aria-live="polite" className="rl-consent" role="region">
      <div className="rl-consent__text">
        <p className="rl-consent__title">Cookies</p>
        <p>
          We use only what&apos;s essential to run this site. With your permission, we&apos;d also
          use Vercel Web Analytics, which sets no cookies, to count page visits and improve the
          site. See our <a href="/privacy">Privacy Policy</a>.
        </p>
        {details ? (
          <div className="rl-consent__options">
            <label className="rl-check rl-check--disabled">
              <input checked disabled type="checkbox" />
              <span aria-hidden="true" className="rl-check__box" />
              <span>
                Essential <em>Always on</em>
              </span>
            </label>
            <label className="rl-check">
              <input
                checked={analytics}
                onChange={(event) => setAnalytics(event.target.checked)}
                type="checkbox"
              />
              <span aria-hidden="true" className="rl-check__box" />
              <span>
                Analytics <em>Vercel, no cookies</em>
              </span>
            </label>
          </div>
        ) : null}
      </div>
      <div className="rl-consent__actions">
        {details ? (
          <button className="rl-consent__btn rl-consent__btn--primary" onClick={() => decide(analytics)} type="button">
            Save choices
          </button>
        ) : (
          <>
            <button className="rl-consent__btn rl-consent__btn--primary" onClick={() => decide(true)} type="button">
              Accept all
            </button>
            <button className="rl-consent__btn" onClick={() => decide(false)} type="button">
              Essential only
            </button>
            <button className="rl-consent__link" onClick={() => setDetails(true)} type="button">
              Customize
            </button>
          </>
        )}
      </div>
    </section>
  );
}
