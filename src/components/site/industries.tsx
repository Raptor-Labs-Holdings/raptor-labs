const INDUSTRIES = [
  {
    items: [
      "Product strategy and roadmap",
      "Prototypes that become fundraising demos",
      "Senior technical leadership without a full-time hire",
      "Production builds with a senior engineer",
    ],
    name: "Founder-led companies",
    scope: "Seed to growth stage, with or without a CTO",
  },
  {
    items: [
      "AI search visibility that brings in new clients",
      "Client reporting on a schedule",
      "Document intake connected to your CRM",
      "Automations built with compliance in mind",
    ],
    name: "Wealth management and advisory",
    scope: "RIAs, wealth managers, fiduciaries",
  },
  {
    items: [
      "AI rollouts across the portfolio",
      "Engineers embedded in portfolio companies",
      "Playbooks reused company to company",
      "Results reported to the operating partner every month",
    ],
    name: "Private equity",
    scope: "Funds and their portfolio companies",
  },
  {
    items: [
      "HIPAA-aware builds and data handling",
      "Clinical and research workflows automated",
      "AI products from prototype to production",
      "Technical architecture and data strategy",
    ],
    name: "Health tech and life sciences",
    scope: "Digital health, med-tech, R&D",
  },
];

const ALSO = ["Logistics", "Federal and state government", "Telecom", "Fintech", "Defense", "AI safety"];

export function Industries() {
  return (
    <section aria-labelledby="industries-title" className="rl-industries" id="serve">
      <div className="rl-wrap">
        <h2 className="rl-h2" data-reveal="" id="industries-title">
          Who we serve
        </h2>
        <div className="rl-index">
          {INDUSTRIES.map((industry, index) => (
            <article className="rl-index__row" data-reveal="" key={industry.name}>
              <header className="rl-index__head">
                <span aria-hidden="true" className="rl-index__num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="rl-h3">{industry.name}</h3>
                  <p className="rl-index__scope">{industry.scope}</p>
                </div>
              </header>
              <ul className="rl-index__list">
                {industry.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="rl-also" data-reveal="">
          <p>Our partners have also worked across</p>
          <ul>
            {ALSO.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
