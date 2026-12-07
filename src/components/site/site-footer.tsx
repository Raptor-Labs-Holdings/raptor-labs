import { openConsentSettings } from "@/consent";
import { EMAIL, LINKEDIN_URL, NAV_LINKS } from "@/site-config";

export function SiteFooter() {
  return (
    <footer className="rl-footer">
      <div className="rl-wrap">
        <div className="rl-footer__top">
          <div className="rl-footer__brand">
            <a aria-label="Raptor Labs home" href="/">
              <img alt="Raptor Labs" height={40} loading="lazy" src="/assets/brand/logo.png" width={131} />
            </a>
            <p className="rl-footer__tag">Empowering &amp; Simplifying AI</p>
          </div>
          <nav aria-label="Footer" className="rl-footer__links">
            {NAV_LINKS.map((link) => (
              <a href={link.href} key={link.href}>
                {link.label}
              </a>
            ))}
            <a href="/why-ai-stalls">Why AI stalls</a>
          </nav>
          <div className="rl-footer__contact">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            {LINKEDIN_URL ? (
              <a href={LINKEDIN_URL} rel="noopener noreferrer" target="_blank">
                LinkedIn ↗
              </a>
            ) : null}
          </div>
        </div>
        <div className="rl-footer__bottom">
          <nav aria-label="Legal" className="rl-footer__legal">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <button onClick={openConsentSettings} type="button">
              Cookie settings
            </button>
          </nav>
          <p>&copy; 2026 Raptor Labs Holdings LLC</p>
        </div>
      </div>
    </footer>
  );
}
