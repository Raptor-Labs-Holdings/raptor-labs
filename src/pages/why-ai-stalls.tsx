import { delay } from "@/delay";

const STATS = [
  {
    bars: [
      { label: "Use AI", value: 76 },
      { label: "Built into core operations", value: 14 },
    ],
    text: (
      <>
        <strong>76%</strong> of small businesses use AI, but only <strong>14%</strong> have it built
        into core operations.
      </>
    ),
  },
  {
    bars: [
      { label: "2024", value: 17 },
      { label: "2025", value: 42 },
    ],
    text: (
      <>
        <strong>42%</strong> of companies abandoned most of their AI projects in 2025, up from{" "}
        <strong>17%</strong> the year before.
      </>
    ),
  },
];

const REASONS = [
  { body: "Software got bought before the problem was defined.", fix: "The diagnostic defines the problem first.", title: "Tool first" },
  { body: "The data and systems were not ready to support it.", fix: "Our engineers get the foundation ready.", title: "Weak foundation" },
  { body: "Nobody was responsible for it after launch.", fix: "Your AI Success Manager owns the results after launch.", title: "No owner" },
];

export function WhyAiStallsPage() {
  return (
    <div className="rl-stalls">
      <header className="rl-stalls__hero">
        <div className="rl-wrap">
          <p className="rl-eyebrow" data-reveal="">Why most AI projects stall</p>
          <h1 className="rl-stalls__title" data-reveal="">
            Starting with AI is easy. <span className="rl-muted">Getting value from it is hard.</span>
          </h1>
        </div>
      </header>

      <section aria-label="The numbers" className="rl-wrap rl-stats">
        {STATS.map((stat, index) => (
          <figure className="rl-stat" data-reveal="" key={index} style={delay(index * 100)}>
            <div aria-hidden="true" className="rl-stat__bars">
              {stat.bars.map((bar) => (
                <div className="rl-stat__bar" key={bar.label}>
                  <span className="rl-stat__value">{bar.value}%</span>
                  <span className="rl-stat__track">
                    <span className="rl-stat__fill" style={{ width: `${bar.value}%` }} />
                  </span>
                  <span className="rl-stat__label">{bar.label}</span>
                </div>
              ))}
            </div>
            <figcaption className="rl-stat__text">{stat.text}</figcaption>
          </figure>
        ))}
        <p className="rl-stats__source" data-reveal="">
          Sources: Goldman Sachs 10,000 Small Businesses Voices, 2026 · S&amp;P Global Market
          Intelligence, 2025
        </p>
      </section>

      <section aria-labelledby="reasons-title" className="rl-reasons">
        <div className="rl-wrap">
          <h2 className="rl-h2" data-reveal="" id="reasons-title">
            Three reasons it happens
          </h2>
          <ol className="rl-reasons__list">
            {REASONS.map((reason, index) => (
              <li className="rl-reasons__item" data-reveal="" key={reason.title} style={delay(index * 90)}>
                <span aria-hidden="true" className="rl-steps__num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="rl-h3">{reason.title}</h3>
                <p className="rl-body">{reason.body}</p>
                <p className="rl-reasons__fix">
                  <span aria-hidden="true">&#10003;</span> {reason.fix}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-label="How we fix it" className="rl-mission rl-stalls__close">
        <div className="rl-wrap rl-mission__inner" data-reveal="">
          <p className="rl-mission__quote">
            <span className="rl-accent">We fix all three.</span> The diagnostic defines the problem
            first, our engineers get the foundation ready, and your AI Success Manager owns the
            results after launch.
          </p>
          <a className="rl-hero-talk" href="/#contact">
            <span>Get a free AI diagnostic</span>
            <span aria-hidden="true" className="rl-hero-talk__arrow">
              &rarr;
            </span>
          </a>
        </div>
      </section>
    </div>
  );
}
