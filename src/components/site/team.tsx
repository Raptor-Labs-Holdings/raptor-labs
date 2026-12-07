import { delay } from "@/delay";
/**
 * Partner cards, no headshots.
 * TODO before launch: replace these placeholders with each partner's name,
 * title, one-line bio and LinkedIn URL.
 */
const PARTNERS = [
  { bio: "[One-line bio]", linkedin: "", name: "[Partner name]", title: "[Title]" },
  { bio: "[One-line bio]", linkedin: "", name: "[Partner name]", title: "[Title]" },
  { bio: "[One-line bio]", linkedin: "", name: "[Partner name]", title: "[Title]" },
];

function initials(name: string) {
  const letters = name
    .replace(/[^A-Za-z ]/g, "")
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0]);
  return letters.length ? `${letters[0]}${letters.at(-1) ?? ""}`.toUpperCase() : "RL";
}

export function Team() {
  return (
    <section aria-labelledby="team-title" className="rl-team" id="team">
      <div className="rl-wrap">
        <header className="rl-team__head" data-reveal="">
          <p className="rl-eyebrow">The partners of Raptor Labs</p>
          <h2 className="rl-h2" id="team-title">
            Small firm. Senior partners.
          </h2>
          <p className="rl-lede">
            Our founding partners have built for Fortune 500 companies, government agencies and
            startups. We take on a small number of clients at a time, so the people you meet are the
            people who build.
          </p>
        </header>
        <ul className="rl-team__grid">
          {PARTNERS.map((partner, index) => (
            <li
              className="rl-partner"
              data-reveal=""
              key={index}
              style={delay(index * 80)}
            >
              <span aria-hidden="true" className="rl-partner__mono">
                {initials(partner.name)}
              </span>
              <h3 className="rl-h3">{partner.name}</h3>
              <p className="rl-partner__title">{partner.title}</p>
              <p className="rl-body">{partner.bio}</p>
              {partner.linkedin ? (
                <a
                  className="rl-partner__link"
                  href={partner.linkedin}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
