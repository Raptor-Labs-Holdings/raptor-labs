import { delay } from "@/delay";
const OUTCOMES = [
  { body: "Working software in weeks, so the investment pays back early.", title: "Faster ROI" },
  { body: "Systems that let you take on more without hiring to keep up.", title: "Growth without headcount" },
  { body: "Your services and your pitch reach customers sooner.", title: "Faster to market" },
  { body: "Simpler operations free your team for higher-value work.", title: "Time back" },
  { body: "Your people trust the technology and use it every day.", title: "A confident team" },
];

/** Photo band plus the outcomes grid. */
export function Outcomes() {
  return (
    <section aria-labelledby="outcomes-title" className="rl-outcomes">
      <figure className="rl-band">
        <img
          alt="Overhead view of a work table covered in process diagrams, spreadsheets and notes"
          height={576}
          loading="lazy"
          src="/assets/content/desk.jpg"
          width={1344}
        />
        <figcaption data-reveal="">
          Less time on busywork. <span>More time on the work that grows the business.</span>
        </figcaption>
      </figure>
      <div className="rl-wrap">
        <h2 className="rl-h2" data-reveal="" id="outcomes-title">
          What changes for your business
        </h2>
        <ul className="rl-outcomes__grid">
          {OUTCOMES.map((outcome, index) => (
            <li
              className="rl-outcomes__item"
              data-reveal=""
              key={outcome.title}
              style={delay(index * 60)}
            >
              <span aria-hidden="true" className="rl-outcomes__num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="rl-h3">{outcome.title}</h3>
              <p className="rl-body">{outcome.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
