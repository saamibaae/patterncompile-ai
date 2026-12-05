import { sheets, stations, NODE_X } from './ascension'
import { gradingIncrements, gradingFlagIndex, st014, sleeveHold } from '../content/prepared'

/**
 * The 3.0 acts that play while the garment film is held: the paperwork behind one tee, the confirmed
 * record, and the six-station bench. Every number comes from src/content/prepared.ts. Text in here is authored,
 * not extracted: it is a prepared illustration, and the stage copy and the transcript carry the same words.
 */

const src = (n: number) => (i: number) => ({ left: `calc(var(--sx${i}) * 1%)`, top: `calc(var(--sy${i}) * 1%)`,
  transform: `translate(-50%, -50%) rotate(calc(var(--sr${i}) * 1deg)) scale(var(--ss${i}))`, opacity: `var(--so${i})`, zIndex: n + i } as const)
const place = src(2)

function Sheet({ i, title, tag, children }: { i: number; title: string; tag: string; children: React.ReactNode }) {
  return <div className="asc-sheet" style={place(i)} data-sheet={sheets[i].id}>
    <p className="asc-sheet-tag">{tag}</p>
    <p className="asc-sheet-title">{title}</p>
    {children}
  </div>
}

function Paperwork() {
  return <>
    <Sheet i={0} title="Buyer specification" tag="Rev A">
      <ul><li><span>Body length</span><b>{st014.body.revA} mm</b></li><li><span>Sleeve length</span><b>{st014.sleeve.revA} mm</b></li><li><span>Tolerance</span><b>{st014.toleranceUnits.revA}</b></li></ul>
    </Sheet>
    <Sheet i={1} title="Buyer specification" tag="Rev B">
      <ul><li><span>Body length</span><b>{st014.body.revB} mm</b></li><li><span>Sleeve length</span><b>{st014.sleeve.revB} mm</b></li><li><span>Tolerance</span><b>{st014.toleranceUnits.revB}</b></li></ul>
      <p className="asc-sheet-note">“{st014.ambiguousComment}”</p>
    </Sheet>
    <Sheet i={2} title="Measurement chart" tag="Half chest, mm">
      <p className="asc-sheet-row">{st014.grading.sizes.map((s, k) => <span key={s}>{s}<b>{st014.grading.halfChest[k]}</b></span>)}</p>
    </Sheet>
    <Sheet i={3} title="Construction notes" tag="Text">
      <ul><li><span>Hem</span><b>twin needle</b></li><li><span>Neckband</span><b>1×1 rib</b></li><li><span>Seams</span><b>see page 3</b></li></ul>
    </Sheet>
    <Sheet i={4} title="Cost sheet" tag="Typed by a person">
      <ul><li><span>Fabric</span><b>per kg</b></li><li><span>Trims</span><b>per piece</b></li><li><span>Sewing</span><b>per minute</b></li></ul>
    </Sheet>
    <Sheet i={5} title="Sample report" tag="Recorded by QC">
      <ul><li><span>Sleeve</span><b>{st014.sample.sleeve} mm</b></li><li><span>Body length</span><b>{st014.sample.body} mm</b></li></ul>
    </Sheet>
    <div className="asc-evidence" style={{ ['--ev' as string]: 'var(--ev1)' }} data-ev="1">
      <p className="asc-chip">External survey · Bangladesh</p>
      <p><b>26% often · 55% sometimes · 19% never.</b><span className="asc-rest"> How often 223 supplier factories said buyers changed order specifications after production began (2016–17).</span></p>
      <p className="asc-not">Does not show: errors in a drafted pattern, or how often a tool would catch one.</p>
    </div>
    <div className="asc-evidence" style={{ ['--ev' as string]: 'var(--ev2)' }} data-ev="2">
      <p className="asc-chip">External survey · global</p>
      <p><b>1,340 supplier ratings of 35 buyers.</b><span className="asc-rest"> Technical-pack accuracy and changing specifications are named as sources of delay and cost (Bangladesh 6.5% of suppliers).</span></p>
      <p className="asc-not">Does not show: what any one factory loses, or the effect of a tool.</p>
    </div>
    <div className="asc-evidence" style={{ ['--ev' as string]: 'var(--ev3)' }} data-ev="3">
      <p className="asc-chip">Single case</p>
      <p><b>One 73,890-piece order, one 45-day shipment extension.</b><span className="asc-rest"> Sizing was among several rework items.</span></p>
      <p className="asc-not">Does not show: a rate, or that this case is typical.</p>
    </div>
  </>
}

function Record() {
  return <>
    <div className="asc-plate" data-plate>
      <header><p className="asc-plate-kicker">Confirmed Garment Record</p><p className="asc-plate-id">CGR · {st014.id} · rev B</p></header>
      <p className="asc-plate-sub">{st014.label}</p>
      <ol className="asc-rows" style={{ ['--n' as string]: 6 }}>
        <li style={{ ['--i' as string]: 0 }}><span>Half chest</span><b>{st014.chest.target} ± {st014.chest.tol} mm</b><i>Pack B · p.2 · table 1</i></li>
        <li style={{ ['--i' as string]: 1 }}><span>Body length</span><b><s>{st014.body.revA}</s> → {st014.body.revB} mm</b><i>changed · rev A → rev B</i></li>
        <li style={{ ['--i' as string]: 2 }}><span>Sleeve length</span><b><s>{st014.sleeve.revA}</s> → {st014.sleeve.revB} mm</b><i>changed · rev A → rev B</i></li>
        <li style={{ ['--i' as string]: 3 }}><span>Size table</span><b>{st014.grading.halfChest.join(' · ')} mm</b><i>Chart · p.3</i></li>
      </ol>
      <div className="asc-flags">
        <p data-flag="unit"><em aria-hidden="true">!</em><span><b>Unit conflict</b> Tolerance was {st014.toleranceUnits.revA}, rev B says {st014.toleranceUnits.revB}. Held for a person.</span></p>
        <p data-flag="abstain"><em aria-hidden="true">?</em><span><b>Abstained: person decides</b> “{st014.ambiguousComment}”: half chest or circumference is not stated.<u>decision slot</u></span></p>
      </div>
      <footer>
        <p className="asc-confirm"><b>Confirmed by</b> technical lead <i>(prepared example)</i></p>
        <p className="asc-hash">hash 9f3a…c1 <i>(illustrative)</i></p>
      </footer>
    </div>
    <ul className="asc-nodes" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map((k) => <li key={k} style={{ left: NODE_X(k) + '%' }}>{String(k + 1).padStart(2, '0')}</li>)}</ul>
  </>
}

function Drawing({ n }: { n: number }) {
  const common = { viewBox: '0 0 400 240', role: 'presentation' as const, focusable: false as const }
  if (n === 0) return <svg {...common}>
    <text x="14" y="22" className="d-lbl">REV A</text><text x="222" y="22" className="d-lbl">REV B</text>
    {[['Body length', st014.body.revA + ' mm', st014.body.revB + ' mm', false], ['Sleeve length', st014.sleeve.revA + ' mm', st014.sleeve.revB + ' mm', false],
      ['Tolerance', st014.toleranceUnits.revA, st014.toleranceUnits.revB, true]].map(([name, a, b, flag], k) => <g key={String(name)} transform={`translate(0 ${42 + k * 42})`}>
      <text x="14" y="0" className="d-txt">{name}</text><text x="14" y="18" className="d-num">{a}</text>
      <path d="M118 12H206" className="d-thread" /><path d="M200 7l7 5-7 5" className="d-thread" />
      <text x="222" y="0" className="d-txt">{name}</text><text x="222" y="18" className="d-num">{b}</text>
      {flag && <><circle cx="384" cy="8" r="11" className="d-hatch" /><text x="384" y="13" className="d-flag" textAnchor="middle">!</text></>}
    </g>)}
    <g transform="translate(0 172)"><text x="14" y="0" className="d-txt">Comment</text><text x="14" y="18" className="d-num">—</text>
      <path d="M118 12H206" className="d-thread d-dash" /><text x="222" y="0" className="d-txt">Comment</text><text x="222" y="18" className="d-num">“{st014.ambiguousComment}”</text>
      <circle cx="384" cy="8" r="11" className="d-abst" /><text x="384" y="13" className="d-flag" textAnchor="middle">?</text></g>
    <text x="14" y="228" className="d-txt">! unit conflict held for a person · ? abstains, a person decides</text>
  </svg>
  if (n === 1) {
    const x = (mm: number) => 20 + (mm - 195) * (360 / 23)
    const bx = (mm: number) => 20 + (mm - 673) * (360 / 32)
    const lo = st014.body.revB - st014.body.sampleTol, hi = st014.body.revB + st014.body.sampleTol
    return <svg {...common}>
      <text x="14" y="16" className="d-lbl">SLEEVE LENGTH · MM</text>
      <rect x={x(st014.sleeve.revB - st014.sleeve.tol)} y="26" width={x(st014.sleeve.revB + st014.sleeve.tol) - x(st014.sleeve.revB - st014.sleeve.tol)} height="30" className="d-band" />
      <path d={`M${x(st014.sleeve.revB)} 22V60`} className="d-target" />
      <rect x={x(st014.sleeve.revB) - 66} y="64" width="132" height="24" className="d-plate" /><text x={x(st014.sleeve.revB)} y="80" className="d-txt" textAnchor="middle">Pattern export {st014.sleeve.revB}</text>
      <path d={`M${x(st014.sample.sleeve)} 22V60`} className="d-over" />
      <rect x={x(st014.sample.sleeve) - 82} y="94" width="164" height="24" rx="12" className="d-tag" /><text x={x(st014.sample.sleeve)} y="110" className="d-txt" textAnchor="middle">Physical sample {st014.sample.sleeve}</text>
      <text x="14" y="140" className="d-num">+{sleeveHold.fromTarget} mm from target · {sleeveHold.aboveUpperLimit} mm over the limit · HOLD</text>
      <text x="14" y="168" className="d-lbl">BODY LENGTH · MM</text>
      <rect x={bx(lo)} y="176" width={bx(hi) - bx(lo)} height="14" className="d-band" />
      <path d={`M${bx(st014.sample.body)} 172V194`} className="d-target" />
      <text x="14" y="214" className="d-txt">Sample {st014.sample.body} vs {st014.body.revB} ± {st014.body.sampleTol}: within.</text>
      <text x="14" y="232" className="d-txt">Export and sample are never merged.</text>
    </svg>
  }
  if (n === 2) return <svg {...common}>
    {['Actual', 'Estimated', 'Potential exposure', 'Avoided', 'Freed capacity', 'Hypothetical saving'].map((name, k) => {
      const empty = k === 0 || k === 3
      return <g key={name} transform={`translate(0 ${14 + k * 36})`}>
        <rect x="10" y="0" width="380" height="28" className={empty ? 'd-empty' : 'd-row'} />
        <text x="22" y="18" className="d-txt">{name}</text>
        <text x="380" y="18" className="d-num" textAnchor="end">{empty ? 'empty until a real event is recorded' : k === 1 ? 'from typed inputs' : k === 2 ? 'not realized' : k === 4 ? 'time, not cash' : 'scenario, labelled'}</text>
      </g>
    })}
  </svg>
  if (n === 3) {
    // An honest progression chart: a millimetre axis with labelled ticks, the +20 mm rule drawn from S
    // (dashed) and the prepared table (solid). L to XL steps +25, so XL and XXL sit 5 mm off the rule.
    const sizes = st014.grading.sizes, hc = st014.grading.halfChest, rule = st014.grading.rule
    const x = (i: number) => 84 + i * 70
    const y = (mm: number) => 186 - (mm - 492) * 1.6
    const expected = hc.map((_, i) => hc[0] + i * rule)
    const line = (vals: readonly number[]) => vals.map((v, i) => (i ? 'L' : 'M') + x(i) + ' ' + y(v)).join('')
    return <svg {...common}>
      <text x="14" y="14" className="d-lbl">HALF CHEST · MM</text>
      {[500, 520, 540, 560, 580].map((t) => <g key={t}><path d={`M52 ${y(t)}H392`} className="d-grid" /><text x="46" y={y(t) + 4} className="d-tick" textAnchor="end">{t}</text></g>)}
      <path d={line(expected)} className="d-rule" />
      <path d={line(hc)} className="d-thread" />
      {hc.map((v, i) => {
        const off = v !== expected[i]
        return <g key={sizes[i]}>
          {off && <><circle cx={x(i)} cy={y(expected[i])} r="3.5" className="d-ghost" /><path d={`M${x(i) + 9} ${y(expected[i])}V${y(v)}M${x(i) + 6} ${y(expected[i])}h6M${x(i) + 6} ${y(v)}h6`} className="d-gap" /><text x={x(i) + 15} y={(y(expected[i]) + y(v)) / 2 + 4} className="d-gap-txt">+{v - expected[i]}</text></>}
          <circle cx={x(i)} cy={y(v)} r={off ? 5 : 4} className={off ? 'd-dot d-dot-flag' : 'd-dot'} />
          <text x={x(i)} y="206" className="d-txt" textAnchor="middle">{sizes[i]}</text>
          <text x={x(i)} y="220" className="d-num" textAnchor="middle">{v}</text>
        </g>
      })}
      {gradingIncrements.map((inc, i) => {
        const flag = i === gradingFlagIndex
        const cx = (x(i) + x(i + 1)) / 2, cy = Math.min(y(hc[i]), y(hc[i + 1])) - 14
        return <g key={i}>{flag && <rect x={cx - 24} y={cy - 12} width="48" height="17" rx="8.5" className="d-tag" />}
          <text x={cx} y={cy} className={flag ? 'd-flag' : 'd-step'} textAnchor="middle">{flag ? '+' + inc + ' !' : '+' + inc}</text></g>
      })}
      <text x="14" y="236" className="d-txt">Dashed: the +{rule} mm rule from S. L → XL is +{gradingIncrements[gradingFlagIndex]}, so XL and XXL sit 5 mm off it.</text>
    </svg>
  }
  if (n === 4) return <svg {...common}>
    {[['Placement A', 324, 26], ['Placement B', 252, 132]].map(([label, len, y]) => <g key={String(label)} transform={`translate(18 ${y})`}>
      <text x="0" y="-8" className="d-lbl">{label}</text>
      <rect x="0" y="0" width="360" height="66" className="d-fabric" />
      <rect x="2" y="2" width="90" height="62" className="d-piece" /><rect x="96" y="2" width="90" height="62" className="d-piece" />
      <rect x="190" y="2" width="46" height="30" className="d-piece" /><rect x="190" y="34" width="46" height="30" className="d-piece" />
      {label === 'Placement A' ? <rect x="240" y="2" width="80" height="10" className="d-piece" /> : <rect x="240" y="2" width="10" height="62" className="d-piece" />}
      <path d={`M2 78H${len}M2 74v8M${len} 74v8`} className="d-thread" />
    </g>)}
    <text x="18" y="232" className="d-txt">Occupied length drawn. Not a computed optimization.</text>
  </svg>
  return <svg {...common}>
    {[['Front', 28, 30, 74, 96], ['Back', 118, 30, 74, 96], ['Sleeve', 208, 40, 52, 56], ['Sleeve', 270, 40, 52, 56], ['Neckband', 340, 40, 18, 96]].map(([n2, x, y, w, h], i) => <g key={i}>
      <rect x={x as number} y={y as number} width={w as number} height={h as number} className="d-piece" rx="6" />
      <text x={(x as number) + (w as number) / 2} y={(y as number) + (h as number) + 20} className="d-txt" textAnchor="middle">{n2}</text>
    </g>)}
    <text x="14" y="178" className="d-txt">Initial scope: one adult tee. Checks proposed:</text>
    <text x="14" y="198" className="d-num">closure · seam pairs · notches · scale</text>
  </svg>
}

function Bench() {
  return <div className="asc-bench" data-bench>
    <aside className="asc-ghost" aria-hidden="true">
      <p className="asc-ghost-title">CGR<br />{st014.id}<br />rev B</p>
      <ul>{['revision diff', 'sample HOLD', 'cost view', 'grading flag', 'layout check', 'pattern file'].map((t, i) => <li key={t} style={{ opacity: `var(--ret${i})` }}>{t}</li>)}</ul>
    </aside>
    <div className="asc-window"><div className="asc-track" style={{ transform: 'translateX(calc(var(--bx) * -90cqw))' }}>
      {stations.map((s, i) => <section key={s.code} className="asc-station" style={{ left: `calc(${i} * 90cqw)`, opacity: `var(--st${i})` }} data-station={s.code}>
        <header><span className="asc-code">{s.code}</span><h3>{s.name}</h3><span className="asc-chip">L1 · prepared illustration</span></header>
        <div className="asc-drawing"><Drawing n={i} /></div>
        <dl className="asc-lines">
          <div><dt>IN</dt><dd>{s.inLine}</dd></div>
          <div className="asc-hide-tall"><dt>DOES</dt><dd>{s.doesLine}</dd></div>
          <div><dt>OUT</dt><dd>{s.outLine}</dd></div>
          <div><dt>HUMAN</dt><dd>{s.humanLine}</dd></div>
        </dl>
      </section>)}
    </div></div>
  </div>
}

export function AscensionOverlay() {
  return <div className="asc-art" data-asc aria-hidden="true" data-act="-1">
    <svg width="0" height="0" style={{ position: 'absolute' }} focusable="false"><defs>
      <pattern id="asc-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8" stroke="#efab7b" strokeWidth="2" opacity=".55" /></pattern>
    </defs></svg>
    <svg className="asc-threads" focusable="false">
      <g className="asc-fray">{[0, 1, 2, 3, 4].map((k) => <path key={k} data-fray={k} />)}</g>
      <g className="asc-draw">{sheets.map((s, i) => <path key={s.id} data-thread={i} pathLength={1} strokeDasharray="1" />)}</g>
      <g className="asc-out">{[0, 1, 2, 3, 4, 5].map((k) => <path key={k} data-out={k} pathLength={1} strokeDasharray="1" />)}</g>
    </svg>
    <Paperwork />
    <Record />
    <Bench />
  </div>
}
