/** Hero CTA pair: the solid diagnostic block first, then a quieter text link. */
export function HeroActions() {
  return (
    <>
      <a className="rl-hero-talk" href="#contact">
        <span>Get a free AI diagnostic</span>
        <span aria-hidden="true" className="rl-hero-talk__arrow">
          &rarr;
        </span>
      </a>
      <a className="rl-hero-services" href="#build">
        See what we build
      </a>
    </>
  );
}
