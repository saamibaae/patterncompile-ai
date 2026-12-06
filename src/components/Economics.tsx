import { buyers, expansion } from '../content/layers'
import { pricing, published, results, scenarios } from '../content/commercial'

const bdt = (n: number) => (n < 0 ? '−' : n > 0 ? '+' : '') + Math.abs(n).toLocaleString('en-US')
const plain = (n: number) => n.toLocaleString('en-US')

const LO = -40000, HI = 60000, X0 = 40, X1 = 960
const x = (v: number) => X0 + (v - LO) / (HI - LO) * (X1 - X0)

/** Modeled net value per site-month as a measuring tape. Negative stretches are hatched, with a glyph, so colour is never the only cue. */
function Tape() {
  const marks: { id: string; label: string; v: number; y: number; neg: boolean }[] = [
    { id: 'adverse', label: 'Adverse', v: results.adverse.netFull, y: 34, neg: true },
    { id: 'conservative', label: 'Conservative', v: results.conservative.netFull, y: 78, neg: true },
    { id: 'base', label: 'Base', v: results.base.netFull, y: 34, neg: false },
  ]
  const ticks = [-40000, -20000, 0, 20000, 40000, 60000]
  return <figure className="eco-tape">
    <svg viewBox="0 0 1000 250" role="img" aria-label={`Modeled net value per site-month for the Full platform at BDT ${plain(pricing.full)}: adverse ${bdt(results.adverse.netFull)}, conservative ${bdt(results.conservative.netFull)}, base ${bdt(results.base.netFull)}, optimistic ${bdt(results.optimistic.netFull)} (off the scale). Modeled scenarios, not measured.`}>
      <defs>
        <pattern id="eco-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V9" stroke="#8c3f19" strokeWidth="2.2" opacity=".6" /></pattern>
      </defs>
      <rect x={X0} y="116" width={x(0) - X0} height="38" fill="url(#eco-hatch)" />
      <rect x={X0} y="116" width={X1 - X0} height="38" className="eco-ruler" />
      {ticks.map((t) => <g key={t}>
        <path d={`M${x(t)} 116v${t === 0 ? 46 : 14}`} className={t === 0 ? 'eco-zero' : 'eco-tick'} />
        <text x={x(t)} y="182" textAnchor="middle" className="eco-axis">{t === 0 ? '0' : bdt(t)}</text>
      </g>)}
      {Array.from({ length: 41 }, (_, i) => LO + i * 2500).filter((v) => v % 20000 !== 0).map((v) => <path key={v} d={`M${x(v)} 116v6`} className="eco-tick" />)}
      <text x={x(0) + 8} y="212" className="eco-zero-label">zero: the monthly fee and other costs are covered</text>
      <text x={X0} y="212" className="eco-loss">▨ loss</text>
      {marks.map((m) => <g key={m.id}>
        <path d={`M${x(m.v)} ${m.y + 20}V116`} className="eco-leader" />
        <circle cx={x(m.v)} cy="135" r="6" className={m.neg ? 'eco-dot eco-dot-neg' : 'eco-dot'} />
        <text x={x(m.v)} y={m.y} textAnchor="middle" className="eco-mark-name">{m.label}</text>
        <text x={x(m.v)} y={m.y + 17} textAnchor="middle" className="eco-mark-value">{bdt(m.v)}</text>
      </g>)}
      <path d={`M${X1 - 22} 126l14 9-14 9`} className="eco-break" />
      <text x={X1} y="100" textAnchor="end" className="eco-mark-name">Optimistic, off the scale</text>
      <text x={X1} y="117" textAnchor="end" className="eco-mark-value" dy="-1">{bdt(results.optimistic.netFull)} →</text>
    </svg>
    <figcaption><b>Modeled, illustrative scenarios. Not measured. No customer, quote or pilot exists.</b> Net value per site-month for the Full platform at BDT {plain(pricing.full)}, after the fee and other costs. Break-even at base is about {results.base.breakEvenFull} styles a month for Full and {results.base.breakEvenReview} for Review.</figcaption>
  </figure>
}

function Inputs() {
  const rows: [string, (k: keyof typeof scenarios) => string][] = [
    ['Styles per month', (k) => String(scenarios[k].styles)],
    ['Eligible tee styles', (k) => String(scenarios[k].tees)],
    ['Revisions per style', (k) => String(scenarios[k].revisions)],
    ['Sample rounds per style', (k) => String(scenarios[k].samples)],
    ['Share of styles graded', (k) => Math.round(scenarios[k].gradedShare * 100) + '%'],
    ['Minutes saved per intake event (each style and each revision)', (k) => String(scenarios[k].minutes.intake)],
    ['Minutes saved per sample round', (k) => String(scenarios[k].minutes.sample)],
    ['Minutes saved per graded style', (k) => String(scenarios[k].minutes.grading)],
    ['Minutes saved per costed revision', (k) => String(scenarios[k].minutes.cost)],
    ['Minutes saved per eligible tee drafted (Full only)', (k) => String(scenarios[k].minutes.draft)],
    ['Loaded rate, BDT per hour', (k) => String(scenarios[k].rate)],
    ['Avoided-material pool, BDT per style', (k) => String(scenarios[k].poolPerStyle)],
    ['Failure cost, BDT per style', (k) => String(scenarios[k].failurePerStyle)],
    ['Other cost K, BDT per month', (k) => plain(scenarios[k].otherCost)],
  ]
  const ids = ['conservative', 'base', 'optimistic', 'adverse'] as const
  return <details className="press-details eco-inputs">
    <summary>Show the inputs and the arithmetic</summary>
    <p>Every input below is an assumption we chose. Time value for each event type = events × minutes saved ÷ 60 × loaded rate. Events: intake = styles × (1 + revisions); sample = styles × sample rounds; grading = styles × graded share; cost = styles × revisions; drafting = eligible tees. <b>Review</b> = intake, sample, grading and cost time + 70% × (avoided-material pool − failure cost) × styles. <b>Full</b> = Review + drafting time + 30% × (pool − failure cost) × eligible tees, so no style counts more than 100% of its pool. Net = value − fee − K. Break-even styles assume every event scales with style volume.</p>
    <div className="eco-table" role="region" aria-label="Scenario inputs" tabIndex={0}>
      <table>
        <thead><tr><th scope="col">Input</th>{ids.map((id) => <th key={id} scope="col">{id[0].toUpperCase() + id.slice(1)}</th>)}</tr></thead>
        <tbody>{rows.map(([name, f]) => <tr key={name}><th scope="row">{name}</th>{ids.map((id) => <td key={id}>{f(id)}</td>)}</tr>)}
          <tr><th scope="row">Review value, BDT per month</th>{ids.map((id) => <td key={id}>{bdt(results[id].review)}</td>)}</tr>
          <tr><th scope="row">Full value, BDT per month</th>{ids.map((id) => <td key={id}>{bdt(results[id].full)}</td>)}</tr>
          <tr><th scope="row">Net, Review at BDT {plain(pricing.review)}</th>{ids.map((id) => <td key={id}>{bdt(results[id].netReview)}</td>)}</tr>
          <tr><th scope="row">Net, Full at BDT {plain(pricing.full)}</th>{ids.map((id) => <td key={id}>{bdt(results[id].netFull)}</td>)}</tr>
          <tr><th scope="row">of which recovered expert time, Full</th>{ids.map((id) => <td key={id}>{bdt(results[id].timeFull)}</td>)}</tr>
          <tr><th scope="row">of which cash-like material and rework, Full</th>{ids.map((id) => <td key={id}>{bdt(results[id].cashOnlyFull)}</td>)}</tr>
          <tr><th scope="row">Cash-only net, Full (time valued at zero)</th>{ids.map((id) => <td key={id}>{bdt(results[id].cashNetFull)}</td>)}</tr>
        </tbody>
      </table>
    </div>
    <p className="eco-split"><b>Cash and capacity are different.</b> At base, Full is worth about BDT {plain(results.base.full)} a month, of which only about BDT {plain(results.base.cashOnlyFull)} is cash-like (material and rework). The rest is freed expert time, which becomes cash only if the capacity is used. Against the BDT {plain(pricing.full)} fee plus BDT {plain(scenarios.base.otherCost)} other cost, cash-only break-even is not reached at base (cash-only net {bdt(results.base.cashNetFull)}). Full working, per event type: <a className="press-link" href="https://github.com/saamibaae/patterncompile-ai/blob/main/docs/ECONOMIC_MODEL.md">economic model appendix</a>.</p>
  </details>
}

const strategy = [
  ['Begin', 'Specification-to-sample intelligence: revisions, units, sample checks.'],
  ['Pilot', 'A bounded 60-day pilot at BDT ' + plain(pricing.pilot) + ' per site (hypothesis).'],
  ['Measure', 'Net operational value, from time and material records a person kept.'],
  ['Expand', 'Cost, grading, material and pattern engineering, where the pilot justifies it.'],
  ['Scale', 'Repeatable onboarding, one site at a time.'],
]
const advantages = [
  'One shared data model for every module.',
  'Local-first processing where practical.',
  'Deterministic tools where they are enough.',
  'AI inference only where it adds value.',
  'No mandatory external AI service.',
]

export function EconomicsChapter() {
  return <section id="economics" className="press-section eco-section" aria-labelledby="economics-title">
    <span id="business" className="press-anchor" aria-hidden="true" />
    <div className="press-wrap">
      <header className="chapter-heading">
        <p className="press-kicker">From engineering to economics</p>
        <h2 id="economics-title">One confirmed revision.<br /><em>A modeled value, not a promise.</em></h2>
        <p>When rev B is confirmed, the same record could feed a cost view, a grading check and a layout check. What that is worth is unknown until it is measured. These are scenarios, built from inputs we chose.</p>
      </header>
      <Tape />
      <Inputs />
      <div className="eco-steps" role="group" aria-label="From the earlier tee-only concept to the 3.0 platform, modeled, base scenario">
        <div><p className="press-kicker">Earlier tee-only concept</p><strong>{plain(published.base.v2wedge)}</strong><span>BDT per site-month, modeled gross</span></div>
        <div><p className="press-kicker">3.0 Review, BDT {plain(pricing.review)} a month</p><strong>{plain(published.base.review)}</strong><span>modeled gross · net {bdt(published.base.netReview)}</span></div>
        <div><p className="press-kicker">3.0 Full, BDT {plain(pricing.full)} a month</p><strong>{plain(published.base.full)}</strong><span>modeled gross · net {bdt(published.base.netFull)}</span></div>
      </div>
      <p className="eco-note">Prices are hypotheses to test with sample rooms: a 60-day pilot at BDT {plain(pricing.pilot)} per site for the whole pilot, then Review at BDT {plain(pricing.review)} or Full at BDT {plain(pricing.full)} per site-month. Full is the six V3 modules (Layer 1), not the five-layer vision. They are not quotes, and no one has agreed to them.</p>
      <div className="eco-strategy">
        <div>
          <p className="press-kicker">Strategy, in five knots</p>
          <ol>{strategy.map(([name, text]) => <li key={name}><b>{name}</b><span>{text}</span></li>)}</ol>
        </div>
        <div>
          <p className="press-kicker">Design advantages · hypothesis, unmeasured</p>
          <ul>{advantages.map((a) => <li key={a}>{a}</li>)}</ul>
          <p className="eco-note">No deployment cost, and no cost reduction, is stated or implied.</p>
        </div>
      </div>
      <div className="expand" id="expansion">
        <p className="press-kicker">Commercial entry and expansion</p>
        <h3>Start with one paid problem. Earn the next layer.</h3>
        <p>The five layers are an expansion strategy, not a timetable. Only the first stage has hypothesis prices. Nothing in Layers 2 to 5 is included in the Full tier, and no price is set for them until willingness to pay, qualification requirements and delivery cost are researched.</p>
        <ol className="expand-path">{expansion.map((e, i) => <li key={e.stage}><b>{String(i + 1).padStart(2, '0')} · {e.stage}</b><span>{e.what}</span><i>{e.price}</i></li>)}</ol>
        <dl className="expand-buyers">{buyers.map(([role, who]) => <div key={role}><dt>{role}</dt><dd>{who}</dd></div>)}</dl>
      </div>
    </div>
  </section>
}
