import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { openCookieSettings } from "./CookieBanner";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo className="h-10" />
          <p className="mt-4 max-w-sm type-small text-muted-foreground">Empowering &amp; Simplifying AI.</p>
          <a href="mailto:info@raptorlabs.co" className="mt-4 inline-block type-small text-lavender hover:text-foreground">info@raptorlabs.co</a>
        </div>
        <div>
          <p className="eyebrow mb-4">Company</p>
          <ul className="space-y-2 type-small text-muted-foreground">
            <li><Link to="/" hash="why-us" className="hover:text-foreground">Why us</Link></li>
            <li><Link to="/" hash="what-we-do" className="hover:text-foreground">What we do</Link></li>
            <li><Link to="/" hash="how-we-work" className="hover:text-foreground">How we work</Link></li>
            <li><Link to="/" hash="contact" className="hover:text-foreground">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Legal</p>
          <ul className="space-y-2 type-small text-muted-foreground">
            <li><Link to="/privacy" className="hover:text-foreground">Privacy Policy</Link></li>
            <li><Link to="/cookies" className="hover:text-foreground">Cookie Policy</Link></li>
            <li><Link to="/terms" className="hover:text-foreground">Terms of Use</Link></li>
            <li><button type="button" onClick={openCookieSettings} className="hover:text-foreground">Cookie settings</button></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-6 py-6 type-caption text-muted-foreground">© {2026} Raptor Labs. All rights reserved. Established 2026.</p>
      </div>
    </footer>
  );
}
