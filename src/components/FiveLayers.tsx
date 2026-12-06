import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { disclosure, layers, linkedRecords, loopSteps, maturity, positioning, roles } from '../content/layers'
import { moduleNames } from '../content/evidence'
import { navigateTo } from '../nav'
import '../layers.css'

/*
 * Five-layer architecture exhibit. One pinned plate stack, driven by scroll:
 *   scene 0  the ST-014 technical flat with its confirmed values,
 *   scenes 1–5  one plate per layer rises onto the record spine, each with its own artifact,
 *   scene 6  the plates leave the stack and settle into a ring around the record: the closed loop.
 * Every in-between frame is an interpolation of the same plates, so nothing jumps. A conceptual diagram, not a pattern.
 */

const SCENES = 7
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (t: number) => t * t * (3 - 2 * t)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const ramp = (v: number, a: number, b: number) => ease(clamp((v - a) / (b - a)))
const motionQuery = '(min-width: 64rem) and (min-height: 600px) and (prefers-reduced-motion: no-preference)'

/** Scene time: each scene spends its first 40% moving and the rest at rest, so captions are readable. */
function sceneT(p: number) {
  const s = clamp(p) * (SCENES - 1)
  const i = Math.floor(s)
  const f = s - i
  return i + ease(clamp(f / 0.4))
}

const ring = { cx: 500, cy: 360, r: 238 }
const stackY = (i: number) => 610 - i * 96

function platePose(i: number, t: number) {
  const appear = ramp(t, i, i + 0.6)
  const toRing = ramp(t, 5.15, 5.9)
  const a = (-90 + i * 72) * Math.PI / 180
  const cx = lerp(470, ring.cx + Math.cos(a) * ring.r, toRing)
  const cy = lerp(stackY(i) + (1 - appear) * 46, ring.cy + Math.sin(a) * ring.r, toRing)
  const w = lerp(430, 268, toRing)
  const h = lerp(66, 70, toRing)
  const sk = lerp(34, 0, toRing)
  const pts = [[-w / 2 + sk, -h / 2], [w / 2 + sk, -h / 2], [w / 2 - sk, h / 2], [-w / 2 - sk, h / 2]]
  return { cx, cy, w, h, appear, toRing, d: 'M' + pts.map(([x, y]) => (cx + x).toFixed(1) + ' ' + (cy + y).toFixed(1)).join('L') + 'Z' }
}

const glyphs: ((x: number, y: number) => React.ReactNode)[] = [
  // L1: the HOLD: tolerance band 515–525 and the 530 export outside it.
  (x, y) => <g transform={`translate(${x} ${y})`}>
    <path d="M0 0h120" className="fl-g-line" /><path d="M40 -9h40v18H40z" className="fl-g-band" />
    <path d="M100 -16v32" className="fl-g-hold" /><text x="60" y="-16" className="fl-g-t">515–525</text><text x="100" y="30" className="fl-g-t fl-g-hot">530 · HOLD</text>
  </g>,
  // L2: two marker options on a roll; B turns a piece off grain and is rejected.
  (x, y) => <g transform={`translate(${x} ${y})`}>
    <path d="M0 -24h130v20H0zM0 4h130v20H0z" className="fl-g-line" />
    <path d="M6 -21h34v14H6zM44 -21h34v14H44zM82 -21h22v14H82zM6 7h34v14H6zM44 7h34v14H44z" className="fl-g-piece" />
    <path d="M86 7h14v14H86z" className="fl-g-hold" /><path d="M110 8l14 12m0-12-14 12" className="fl-g-hold" />
    <text x="136" y="-10" className="fl-g-t">A</text><text x="136" y="18" className="fl-g-t fl-g-hot">B ✕</text>
  </g>,
  // L3: a remnant with its grain, a candidate piece inside it, and a defect pin.
  (x, y) => <g transform={`translate(${x} ${y})`}>
    <path d="M0 -22h96l18 14v30H0z" className="fl-g-band" /><path d="M14 -12h40v26H14z" className="fl-g-piece" />
    <path d="M70 -14v28m-4-24 4-4 4 4" className="fl-g-line" /><circle cx="124" cy="-14" r="5" className="fl-g-hold" />
    <text x="0" y="40" className="fl-g-t">remnant · grain · defect event</text>
  </g>,
  // L4: a substitute fabric with properties checked and missing.
  (x, y) => <g transform={`translate(${x} ${y})`}>
    <path d="M0 -24h30v48H0z" className="fl-g-band" />
    {['composition ✓', 'weight ✓', 'shrinkage ?', 'stretch ?'].map((t, k) => <text key={t} x="40" y={-14 + k * 13} className={'fl-g-t' + (t.endsWith('?') ? ' fl-g-hot' : '')}>{t}</text>)}
  </g>,
  // L5: proposal, evaluation, approval, returning.
  (x, y) => <g transform={`translate(${x} ${y})`}>
    <path d="M10 0a28 22 0 1 0 56 0a28 22 0 1 0-56 0" className="fl-g-line" /><path d="M62 -12l6 10 8-8" className="fl-g-line" />
    <text x="86" y="-6" className="fl-g-t">propose · test</text><text x="86" y="10" className="fl-g-t">person approves</text>
  </g>,
]

function LayerFilm() {
  const host = useRef<HTMLDivElement>(null)
  const [p, setP] = useState(0)
  useEffect(() => {
    let raf = 0
    const measure = () => {
      raf = 0
      const el = host.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const span = r.height - window.innerHeight
      setP(span > 0 ? clamp(-r.top / span) : 0)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure) }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [])

  const t = sceneT(p)
  const scene = Math.min(SCENES - 1, Math.round(clamp(p) * (SCENES - 1) - 0.1))
  const tee = 1 - ramp(t, 0.15, 0.85)
  const toRing = ramp(t, 5.15, 5.9)
  const seal = { x: lerp(470, ring.cx, toRing), y: lerp(684, ring.cy, toRing), r: lerp(22, 70, toRing) }
  const spineTop = stackY(Math.min(4, Math.max(0, Math.floor(t) - 1))) - 34
  const loopDraw = ramp(t, 5.6, 6)
  const seek = (k: number) => {
    const el = host.current
    if (!el) return
    const span = el.offsetHeight - window.innerHeight
    navigateTo(el.getBoundingClientRect().top + window.scrollY + span * (k / (SCENES - 1)) + 2)
  }
  const poses = layers.map((_, i) => platePose(i, t))
  const node = (i: number) => ({ x: ring.cx + Math.cos((-90 + i * 72) * Math.PI / 180) * ring.r, y: ring.cy + Math.sin((-90 + i * 72) * Math.PI / 180) * ring.r })

  return <div className="fl-film" ref={host} style={{ height: SCENES * 78 + 'svh' }}>
    <div className="fl-stage">
      <svg className="fl-svg" viewBox="0 0 1000 720" role="img" aria-labelledby="fl-svg-title">
        <title id="fl-svg-title">Concept diagram: five layer plates rise on the Confirmed Garment Record, then form a closed loop around it.</title>
        <defs>
          <pattern id="fl-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" className="fl-gridline" /></pattern>
        </defs>
        <rect width="1000" height="720" fill="url(#fl-grid)" className="fl-grid" />

        {/* Scene 0: ST-014 technical flat with its confirmed revision B values. */}
        <g style={{ opacity: tee }} transform={`translate(${lerp(262, 450, 1 - tee)} ${lerp(12, 656, 1 - tee)}) scale(${lerp(6.2, 0.6, 1 - tee)})`} className="fl-tee">
          <path d="m13 38 10-9 7-2q5 9 10 0l7 2 10 9-6 8-6-4v20H25V42l-6 4Z" />
          <path d="M25 47h30" className="fl-tee-dim" /><path d="M58 29v41" className="fl-tee-dim" />
        </g>
        <g style={{ opacity: tee }} className="fl-anno">
          <text x="470" y="452" textAnchor="middle">HALF CHEST 520 ± 5 MM</text>
          <text x="690" y="350">BODY 690 MM · REV B</text>
          <text x="690" y="374">SLEEVE 205 MM · REV B</text>
          <text x="690" y="398" className="fl-anno-hot">TOLERANCE UNIT CHANGED</text>
          <text x="470" y="486" textAnchor="middle" className="fl-anno-muted">ST-014 · PREPARED ILLUSTRATION</text>
        </g>

        {/* Record spine: every plate is built on the same confirmed record. */}
        <path d={`M470 ${seal.y - seal.r}V${spineTop}`} className="fl-spine" style={{ opacity: (1 - toRing) * ramp(t, 0.6, 1) }} />
        {/* Ring mode: links from the record to every layer, the loop, and the return to the record. */}
        <g style={{ opacity: toRing }}>
          {layers.map((_, i) => { const n = node(i); return <path key={i} d={`M${ring.cx} ${ring.cy}L${n.x} ${n.y}`} className="fl-link" /> })}
          {layers.map((_, i) => {
            const a0 = (-90 + i * 72 + 15) * Math.PI / 180, a1 = (-90 + (i + 1) * 72 - 15) * Math.PI / 180
            const R = ring.r + 4
            return <path key={'arc' + i} d={`M${ring.cx + Math.cos(a0) * R} ${ring.cy + Math.sin(a0) * R}A${R} ${R} 0 0 1 ${ring.cx + Math.cos(a1) * R} ${ring.cy + Math.sin(a1) * R}`} pathLength={1} className={i === 4 ? 'fl-return' : 'fl-arc'} style={{ strokeDashoffset: 1 - (i === 4 ? ramp(t, 5.8, 6) : loopDraw) }} />
          })}
          <text x="104" y="190" className="fl-return-t" style={{ opacity: ramp(t, 5.85, 6) }}>human-approved rule</text>
          <text x="104" y="208" className="fl-return-t" style={{ opacity: ramp(t, 5.85, 6) }}>→ future garment decisions</text>
        </g>

        {poses.map((pose, i) => <g key={i} className="fl-plate" data-active={scene === i + 1 || scene === 6} style={{ opacity: pose.appear }}>
          <path d={pose.d} />
          <text x={pose.cx - pose.w / 2 + lerp(56, 18, pose.toRing)} y={pose.cy - lerp(4, 6, pose.toRing)} className="fl-plate-n">{'0' + (i + 1)} · {layers[i].versions}</text>
          <text x={pose.cx - pose.w / 2 + lerp(56, 18, pose.toRing)} y={pose.cy + lerp(18, 16, pose.toRing)} className="fl-plate-name" style={{ fontSize: lerp(17, 14.5, pose.toRing) }}>{layers[i].name}</text>
          <g style={{ opacity: 1 - pose.toRing }}>{glyphs[i](pose.cx + 272, pose.cy)}</g>
        </g>)}

        <g className="fl-seal" style={{ opacity: ramp(t, 0.4, 0.9) }}>
          <circle cx={seal.x} cy={seal.y} r={seal.r} />
          <circle cx={seal.x} cy={seal.y} r={seal.r * 0.8} className="fl-seal-in" />
          <text x={seal.x} y={seal.y + (toRing > 0.5 ? -4 : 5)} textAnchor="middle" className="fl-seal-t" style={{ fontSize: lerp(13, 22, toRing) }}>CGR</text>
          <text x={seal.x} y={seal.y + 18} textAnchor="middle" className="fl-seal-sub" style={{ opacity: toRing }}>ST-014 · rev B</text>
        </g>
        <text x="30" y="700" className="fl-anno-muted">CONCEPT DIAGRAM · NOT A PATTERN · NOTHING HERE RUNS</text>
      </svg>

      <div className="fl-captions" aria-live="polite">
        {[0, 1, 2, 3, 4, 5, 6].map((k) => {
          const L = k >= 1 && k <= 5 ? layers[k - 1] : null
          return <div key={k} className="fl-cap" data-active={scene === k} aria-hidden={scene !== k}>
            {k === 0 && <><p className="fl-kicker">Start · one garment</p><h3>ST-014, revision B.</h3><p>Every layer builds on the same human-confirmed record of one garment: its values, its source pages, its revision.</p></>}
            {L && <><p className="fl-kicker">Layer {'0' + L.n} · versions {L.versions}</p><h3>{L.name}</h3><p className="fl-q">{L.question}</p>
              <dl className="fl-io"><div><dt>Consumes</dt><dd>{L.consumes}</dd></div><div><dt>Produces</dt><dd>{L.produces}</dd></div></dl>
              <p className="fl-chip" data-built={L.status === 'Static exhibit available'}>{L.status}</p></>}
            {k === 6 && <><p className="fl-kicker">Version 20.0 · the loop closes</p><h3>Verified outcomes return to the record.</h3><p>An improvement is proposed, tested, approved by a person, and only then applied to future garment decisions. The circle ends where it began: at the Confirmed Garment Record.</p></>}
          </div>
        })}
        <div className="fl-steps" role="group" aria-label="Jump to a layer">
          {['Garment', '01', '02', '03', '04', '05', 'Loop'].map((label, k) => <button key={label} type="button" aria-pressed={scene === k} onClick={() => seek(k)} aria-label={k === 0 ? 'Garment: the starting record' : k === 6 ? 'Loop: the closed loop' : 'Layer ' + label + ' ' + layers[k - 1].name}>{label}</button>)}
        </div>
      </div>
    </div>
  </div>
}

/** Static form: the final loop and the five layers as a readable list. Used on phones, short windows and reduced motion. */
function LayerStatic() {
  return <div className="fl-static">
    <svg viewBox="0 0 400 400" className="fl-static-svg" role="img" aria-labelledby="fl-static-title">
      <title id="fl-static-title">Closed loop: five layers around the Confirmed Garment Record.</title>
      <circle cx="200" cy="200" r="138" className="fl-arc fl-arc-static" />
      {layers.map((L, i) => {
        const a = (-90 + i * 72) * Math.PI / 180, x = 200 + Math.cos(a) * 138, y = 200 + Math.sin(a) * 138
        return <g key={L.n}><path d={`M200 200L${x} ${y}`} className="fl-link" /><circle cx={x} cy={y} r="30" className="fl-node" /><text x={x} y={y + 5} textAnchor="middle" className="fl-node-t">{'0' + L.n}</text></g>
      })}
      <path d="M83 127A138 138 0 0 1 166.6 66" pathLength={1} className="fl-return" />
      <circle cx="200" cy="200" r="46" className="fl-seal-static" /><text x="200" y="206" textAnchor="middle" className="fl-seal-t">CGR</text>
    </svg>
    <ol className="fl-static-list">{layers.map((L) => <li key={L.n}><span>{'0' + L.n} · {L.versions}</span><b>{L.name}</b><i>{L.question}</i></li>)}</ol>
  </div>
}

function useMotion() {
  const [ok, setOk] = useState(() => typeof window !== 'undefined' && window.matchMedia(motionQuery).matches)
  useEffect(() => {
    const m = window.matchMedia(motionQuery)
    const on = () => setOk(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return ok
}

const reveal = (id: string) => window.dispatchEvent(new CustomEvent('ev-reveal', { detail: id }))

export function FiveLayers() {
  const motion = useMotion()
  return <section id="layers" className="press-section layers-section" aria-labelledby="layers-title">
    <div className="press-wrap">
      <header className="chapter-heading">
        <p className="press-kicker">Product vision · five layers</p>
        <h2 id="layers-title">From garment intelligence<br /><em>to factory intelligence.</em></h2>
        <p>{positioning.explain} It starts in the sample room, where a wrong value is cheapest to stop, and each later layer reuses what the earlier ones confirmed.</p>
        <p className="fl-disclosure">{disclosure}</p>
      </header>
    </div>
    {motion ? <LayerFilm /> : <div className="press-wrap"><LayerStatic /></div>}
    <div className="press-wrap">
      <Dimensions />
      <LinkedRecords />
      <LayerDetails />
    </div>
  </section>
}

function Dimensions() {
  return <div className="fl-dims">
    <header><p className="press-kicker">Three different things</p><h3>Layers are the scope. Modules are the tools. Roles are the rules.</h3></header>
    <div className="fl-dims-grid">
      <div className="fl-dim"><p className="fl-dim-k">5 strategic layers</p><p className="fl-dim-what">What the product grows into, version families 3.0 to 20.0. Capability evolution, not releases.</p>
        <ol>{layers.map((L) => <li key={L.n}><span>{'0' + L.n}</span>{L.name}</li>)}</ol></div>
      <div className="fl-dim"><p className="fl-dim-k">6 V3 modules</p><p className="fl-dim-what">Reusable capabilities on the Confirmed Garment Record. Every layer calls on them.</p>
        <ol>{moduleNames.slice(1).map((m, i) => <li key={m}><span>{'0' + (i + 1)}</span>{m}</li>)}</ol></div>
      <div className="fl-dim"><p className="fl-dim-k">5 execution roles</p><p className="fl-dim-what">The trust model inside every layer. Authority never moves to the software.</p>
        <ol>{roles.map((r, i) => <li key={r.name}><span>{i + 1}</span><b>{r.name}</b><i>{r.line}</i></li>)}</ol></div>
    </div>
    <table className="fl-matrix">
      <caption>Which V3 modules each layer reuses</caption>
      <thead><tr><th scope="col">Layer</th>{moduleNames.slice(1).map((m, i) => <th key={m} scope="col" title={m}>{'0' + (i + 1)}</th>)}</tr></thead>
      <tbody>{layers.map((L) => <tr key={L.n}><th scope="row">{'0' + L.n} {L.name}</th>{[1, 2, 3, 4, 5, 6].map((m) => <td key={m}>{L.modules.includes(m) ? <span className="fl-dot" aria-label="reused">●</span> : <span className="sr-only">not used</span>}</td>)}</tr>)}</tbody>
    </table>
    <ol className="fl-levels" aria-label="Maturity levels">{maturity.map(([l, name, what], i) => <li key={l} data-current={i === 0 ? 'true' : undefined}><b>{l}</b><span>{name}</span><p>{what}</p></li>)}</ol>
    <p className="fl-note">Only L1 is claimed. The five layers are product scope, not maturity levels: a Version 20.0 vision is not L4. Nor are they the order an order moves through: fabric qualification and feasibility checks happen before release, completed-order knowledge arrives after it, and the loop carries later knowledge back into earlier decisions.</p>
  </div>
}

function LinkedRecords() {
  return <div className="fl-records">
    <header><p className="press-kicker">One record, linked records</p><h3>The garment record stays the source of truth.</h3>
      <p>Later layers add their own records and link them to the confirmed garment revision. Each keeps its identity and provenance. A changed approval subject sends the decision back for re-evaluation. The CGR is not a replacement for the factory’s ERP database.</p></header>
    <ol className="fl-chain">{linkedRecords.map((r) => <li key={r.name} data-layer={r.layer}><b>{r.name}</b><span>{r.sub}</span></li>)}</ol>
    <ol className="fl-loop-text" aria-label="The closed loop, step by step">{loopSteps.map((s, i) => <li key={s}><span>{String(i + 1).padStart(2, '0')}</span>{s}</li>)}</ol>
  </div>
}

function LayerDetails() {
  // Bodies render on first open: the closed list stays light, and an opened entry keeps its content.
  const [seen, setSeen] = useState<Set<number>>(() => new Set())
  useEffect(() => {
    const open = (id: string) => { const L = layers.find((x) => 'layer-' + x.slug === id); if (L) setSeen((s) => new Set(s).add(L.n)) }
    if (typeof window !== 'undefined') open(window.location.hash.slice(1))
    const onHash = () => open(window.location.hash.slice(1))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return <div className="fl-details">
    <header><p className="press-kicker">For technical evaluators</p><h3>Each layer: its question, its boundaries, its evidence.</h3></header>
    {layers.map((L) => <details key={L.n} className="fl-detail" id={'layer-' + L.slug} onToggle={(e) => { if ((e.currentTarget as HTMLDetailsElement).open) setSeen((s) => s.has(L.n) ? s : new Set(s).add(L.n)) }}>
      <summary><span className="fl-detail-n">{'0' + L.n}</span><span className="fl-detail-h"><b>{L.name}</b><small>Versions {L.versions} · {L.status}</small></span><span className="fl-detail-q">{L.question}</span></summary>
      {seen.has(L.n) && <div className="fl-detail-body">
        <p>{L.role}</p>
        <ul className="fl-caps">{L.capabilities.map((c) => <li key={c}>{c}</li>)}</ul>
        <dl className="fl-roles">
          <div><dt>AI proposes</dt><dd>{L.ai}</dd></div>
          <div><dt>Software calculates</dt><dd>{L.deterministic}</dd></div>
          <div><dt>Independent check</dt><dd>{L.verify}</dd></div>
          <div><dt>People approve</dt><dd>{L.human}</dd></div>
          <div><dt>Physical validation</dt><dd>{L.physical}</dd></div>
        </dl>
        <dl className="fl-truth">
          <div><dt>Already done by others</dt><dd>{L.precedent}</dd></div>
          <div><dt>Not yet validated</dt><dd>{L.unvalidated}</dd></div>
          <div><dt>What would qualify it</dt><dd>{L.qualify}</dd></div>
          <div><dt>SDG mechanism (proposed)</dt><dd>{L.sdg}</dd></div>
        </dl>
        <p className="fl-metrics"><b>Proposed metrics:</b> {L.metrics.join(' · ')}</p>
        <p className="fl-ev">Evidence: {L.evidence.map((id) => <button key={id} type="button" onClick={() => reveal(id)}>{id}</button>)}
          <a className="press-link" href="#research" onClick={() => window.dispatchEvent(new CustomEvent('ev-layer', { detail: L.n }))}>All layer {L.n} evidence <ArrowUpRight size={14} aria-hidden="true" /></a></p>
      </div>}
    </details>)}
  </div>
}
