import { useEffect, useState, type MouseEvent } from "react";

import { NAV_LINKS } from "@/site-config";

export function SiteNav() {
  const [hopping, setHopping] = useState(false);
  const [open, setOpen] = useState(false);
  const onHome = window.location.pathname === "/";

  useEffect(() => {
    document.body.classList.toggle("rl-menu-open", open);
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // On the homepage, smooth-scroll back to the top and play a short "hop" on the logo.
  const goTop = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!onHome) return;
    event.preventDefault();
    setOpen(false);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", window.location.pathname);
    setHopping(false);
    requestAnimationFrame(() => setHopping(true));
  };

  return (
    <header className={open ? "rl-nav is-open" : "rl-nav"}>
      <a
        aria-label={onHome ? "Raptor Labs, back to top" : "Raptor Labs home"}
        className={hopping ? "rl-nav__brand is-hopping" : "rl-nav__brand"}
        href="/"
        onAnimationEnd={() => setHopping(false)}
        onClick={goTop}
      >
        <img alt="Raptor Labs" height={275} src="/assets/brand/logo.png" width={900} />
      </a>
      <nav aria-label="Primary" className="rl-nav__links" id="rl-menu">
        {NAV_LINKS.map((link) => (
          <a href={link.href} key={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a className="rl-nav__menu-cta" href="/#contact" onClick={() => setOpen(false)}>
          Let&apos;s talk &rarr;
        </a>
      </nav>
      <a className="rl-nav-talk" href="/#contact">
        <span aria-hidden="true">[</span>
        Let&apos;s talk
        <span aria-hidden="true">]</span>
      </a>
      <button
        aria-controls="rl-menu"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        className="rl-nav__toggle"
        onClick={() => setOpen((v) => !v)}
        type="button"
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>
    </header>
  );
}
