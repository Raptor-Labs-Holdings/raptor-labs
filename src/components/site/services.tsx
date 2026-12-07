import { delay } from "@/delay";

import type { PointerEvent } from "react";

const SERVICES = [
  {
    body: "AI that handles research, documents and routine decisions, with a person signing off where it counts.",
    examples: "Document intake · research briefs · client follow-ups · reporting",
    icon: "agents",
    title: "Agents and automations",
  },
  {
    body: "Web apps and internal tools with AI at the core, from prototype to production.",
    icon: "software",
    title: "AI products",
  },
  {
    body: "Your CRM, data and workflows on one source of truth, with older systems modernized along the way.",
    icon: "integration",
    title: "Connected systems",
  },
  {
    body: "Fractional CTO, CPO and go-to-market leadership for the stage you are in.",
    icon: "embedded",
    title: "Senior leadership on demand",
  },
];

/** Move a soft spotlight with the pointer. Writes CSS vars, never React state. */
function trackPointer(event: PointerEvent<HTMLLIElement>) {
  const cell = event.currentTarget;
  const rect = cell.getBoundingClientRect();
  cell.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  cell.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export function Services() {
  return (
    <section aria-labelledby="services-title" className="rl-services" id="build">
      <div className="rl-wrap">
        <header className="rl-head" data-reveal="">
          <h2 className="rl-h2" id="services-title">
            What we <span className="rl-accent">build</span>
          </h2>
          <p className="rl-lede">
            Strategy, engineering and the support to keep it running. Your team learns the system
            while we build it.
          </p>
        </header>
        <ul className="rl-bento">
          {SERVICES.map((service, index) => (
            <li
              className={`rl-bento__cell rl-bento__cell--${index + 1}`}
              data-reveal=""
              key={service.title}
              onPointerMove={trackPointer}
              style={delay(index * 70)}
            >
              <span aria-hidden="true" className="rl-bento__num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="rl-bento__tile">
                <img
                  alt=""
                  className="rl-bento__icon"
                  height={96}
                  src={`/assets/icons/${service.icon}.png`}
                  width={96}
                />
              </span>
              <div className="rl-bento__text">
                <h3 className="rl-h3">{service.title}</h3>
                <p className="rl-body">{service.body}</p>
                {service.examples ? <p className="rl-bento__examples">{service.examples}</p> : null}
              </div>
            </li>
          ))}
        </ul>
        <p className="rl-compliance" data-reveal="">
          <span aria-hidden="true" className="rl-compliance__mark" />
          Built with access control, audit trails and compliance in mind, for regulated industries
          from day one.
        </p>
      </div>
    </section>
  );
}
