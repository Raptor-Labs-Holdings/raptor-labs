import { delay } from "@/delay";
const STEPS = [
  {
    body: "Start with a free AI diagnostic. We study how the business runs, hold focus groups with the people doing the work, and hand you the use cases worth pursuing.",
    title: "Strategize",
  },
  {
    body: "We prototype first so you see it working before you commit, then ship to production alongside your team.",
    title: "Build",
  },
  {
    body: "We keep it running, train your people to use it with confidence, and find the next opportunity to speed things up.",
    title: "Operate",
  },
];

export function Process() {
  return (
    <section aria-labelledby="process-title" className="rl-process" id="how">
      <div className="rl-wrap">
        <h2 className="rl-h2" data-reveal="" id="process-title">
          From first conversation to production
        </h2>
        <ol className="rl-steps">
          {STEPS.map((step, index) => (
            <li
              className="rl-steps__item"
              data-reveal=""
              key={step.title}
              style={delay(index * 90)}
            >
              <span aria-hidden="true" className="rl-steps__num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="rl-h3">{step.title}</h3>
              <p className="rl-body">{step.body}</p>
            </li>
          ))}
        </ol>

        <aside aria-labelledby="diagnostic-title" className="rl-diagnostic" data-reveal="">
          <div className="rl-diagnostic__main">
            <p className="rl-diagnostic__badge">Free · No obligation</p>
            <h3 className="rl-diagnostic__title" id="diagnostic-title">
              The free AI diagnostic
            </h3>
            <p className="rl-diagnostic__body">
              We spend time inside your business, run focus groups with the people doing the work,
              and hand you a short list of high-value use cases with a recommended starting point.
              It&apos;s free because the best way to earn your trust is to show you something useful
              first. There&apos;s no obligation to keep working with us.
            </p>
          </div>
          <div className="rl-diagnostic__side">
            <p className="rl-diagnostic__label">Best for</p>
            <p className="rl-diagnostic__fit">
              Founder-led companies and SMBs that know AI should be helping but don&apos;t know where
              to start.
            </p>
            <a className="rl-hero-talk" href="#contact">
              <span>Get a free AI diagnostic</span>
              <span aria-hidden="true" className="rl-hero-talk__arrow">
                &rarr;
              </span>
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
