const links = [
  ['Better information', 'One confirmed record instead of re-keyed files.', 'mechanism, by design'],
  ['Earlier detection', 'A conflict or a drift is flagged before a sample is cut.', 'mechanism, by design'],
  ['A better-informed decision', 'A person decides with the evidence in view.', 'mechanism, by design'],
  ['Fewer avoidable recuts', 'Only the recuts that a flag could have prevented.', 'hypothesis, to be measured'],
  ['Less discarded material', 'Measured as fabric mass per accepted sample.', 'hypothesis, to be measured'],
] as const

const metrics = [
  ['Discarded fabric mass, kg', 'per enrolled eligible style, against a matched baseline period at the same site'],
  ['Attributable recuts', 'per 100 styles, cause-coded: drafting, specification, buyer change, sewing, fabric'],
  ['Material per accepted garment', 'kg per accepted sample, same fabric lot class'],
  ['Marker utilization', 'piece area over marker area, same pieces, same fabric width'],
  ['Detected specification conflicts', 'per pack version, with confirmed and false flags counted'],
  ['Rework cycles', 'per style, from the first pack to the approved sample'],
  ['Net processing time', 'median minutes per pack version after confirmation and triage'],
] as const

export function ResourcePlates() {
  return <div className="rp">
    <ol className="rp-chain" aria-label="Five links from information to material">
      {links.map(([name, text, cls], k) => <li key={name} data-kind={k < 3 ? 'design' : 'hypothesis'}>
        <span className="rp-n" aria-hidden="true">{k + 1}</span>
        <b>{name}</b><span>{text}</span><i>{cls}</i>
      </li>)}
    </ol>
    <div className="rp-sdg" role="group" aria-label="Sustainable Development Goal alignment, in order of strength">
      <div className="rp-sdg-1"><p className="press-kicker">Primary</p><strong>12.5</strong><span>Substantially reduce waste generation through prevention. Here: avoidable sample-room and pre-cut waste, prevented at the source.</span></div>
      <div className="rp-sdg-2"><p className="press-kicker">Supporting, conditional</p><strong>12.2</strong><span>Efficient use of natural resources. Only through Module 05 consumption checks, and only if a pilot measures them.</span></div>
      <div className="rp-sdg-3"><p className="press-kicker">Secondary, a relation only</p><strong>9.4</strong><span>Resource-use efficiency of industry. No mechanism is measured here.</span></div>
    </div>
    <p className="rp-caution">Indicators 12.5.1, 12.2.1 and 9.4.1 are national or global measures. This project does not move or measure them.</p>
    <div className="rp-metrics">
      <p className="press-kicker">Seven proposed project metrics · not measured yet</p>
      <ul>{metrics.map(([name, denom]) => <li key={name}>
        <b>{name}</b><span>{denom}</span>
        <svg viewBox="0 0 120 14" aria-hidden="true"><path d="M2 10H118M2 5v10M30 8v6M60 5v10M90 8v6M118 5v10" /><circle cx="60" cy="10" r="3.2" /></svg>
        <i>needle empty</i>
      </li>)}</ul>
      <p className="eco-note">None is an environmental outcome. Nothing here is converted to emissions or to a national indicator.</p>
    </div>
  </div>
}
