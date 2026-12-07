const ROWS = [
  ["Billed by the hour and the headcount", "Priced on the output you receive"],
  ["Hands you a plan to carry out yourself", "The team that plans it also builds it"],
  ["Results arrive months later, if at all", "Working software from the first sprint"],
];

export function Compare() {
  return (
    <section aria-labelledby="compare-title" className="rl-compare" id="why">
      <div className="rl-wrap">
        <h2 className="rl-h2" data-reveal="" id="compare-title">
          Built differently from traditional consulting
        </h2>
        <div className="rl-compare__table" data-reveal="" role="table" aria-label="Traditional consulting compared with Raptor Labs">
          <div className="rl-compare__row rl-compare__row--head" role="row">
            <span role="columnheader">Traditional consulting</span>
            <span role="columnheader">Raptor Labs</span>
          </div>
          {ROWS.map(([them, us]) => (
            <div className="rl-compare__row" key={us} role="row">
              <span className="rl-compare__them" role="cell">
                <span aria-hidden="true" className="rl-compare__x">&times;</span>
                {them}
              </span>
              <span className="rl-compare__us" role="cell">
                <span aria-hidden="true" className="rl-compare__check">&#10003;</span>
                {us}
              </span>
            </div>
          ))}
        </div>
        <div className="rl-compare__close" data-reveal="">
          <p>
            We call it <span className="rl-accent">productivity as a service.</span>
          </p>
          <a className="rl-textlink" href="/why-ai-stalls">
            Why most AI projects stall <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
