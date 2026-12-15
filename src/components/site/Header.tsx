import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const nav = [
  { label: "Why us", hash: "why-us" },
  { label: "What we do", hash: "what-we-do" },
  { label: "How we work", hash: "how-we-work" },
  { label: "Industries", hash: "industries" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${scrolled ? "border-b border-border/60 bg-background/75 backdrop-blur-xl" : ""}`}>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" aria-label="Raptor Labs home"><Logo className="h-9" /></Link>
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <Link key={n.hash} to="/" hash={n.hash} className="rounded-full px-4 py-2 type-small text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
              {n.label}
            </Link>
          ))}
          <Link to="/" hash="contact" className="group ml-3 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 type-small font-medium text-primary-foreground shadow-[0_0_30px_-6px_var(--primary)] transition hover:bg-primary-glow">
            Get in touch <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </nav>
        <button className="md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-border bg-background/95 px-6 py-4 backdrop-blur-xl md:hidden">
          {[...nav, { label: "Get in touch", hash: "contact" }].map((n) => (
            <Link key={n.hash} to="/" hash={n.hash} onClick={() => setOpen(false)} className="block py-3 type-body text-foreground">{n.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
