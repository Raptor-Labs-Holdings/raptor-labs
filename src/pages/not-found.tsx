const LINKS = [
  { body: "Start from the top.", href: "/", label: "Homepage" },
  { body: "Strategy, engineering and support.", href: "/#build", label: "What we build" },
  { body: "Three reasons, and the fix.", href: "/why-ai-stalls", label: "Why AI stalls" },
  { body: "Tell us about your business.", href: "/#contact", label: "Let's talk" },
];

export function NotFoundPage() {
  return (
    <section className="rl-404">
      <div className="rl-wrap">
        <p aria-hidden="true" className="rl-404__code">
          404
        </p>
        <h1 className="rl-stalls__title">
          This page doesn&apos;t exist. <span className="rl-muted">The rest of the site does.</span>
        </h1>
        <p className="rl-lede">
          The link may be old or mistyped. Try one of these, or email{" "}
          <a className="rl-inline-link" href="mailto:info@raptorlabs.co">
            info@raptorlabs.co
          </a>
          .
        </p>
        <ul className="rl-404__links">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href}>
                <span className="rl-404__label">
                  {link.label} <span aria-hidden="true">&rarr;</span>
                </span>
                <span className="rl-404__body">{link.body}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
