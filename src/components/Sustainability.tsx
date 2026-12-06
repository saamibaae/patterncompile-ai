import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import type { CSSProperties } from 'react'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { disclosure, layers } from '../content/layers'
import { complianceDocUrl, eventUrl, repositoryUrl, sdgUrl } from '../links'
import { CutInk, cutBox } from '../film/CutInk'
import type { CutPiece } from '../film/CutInk'
import { ClosingSheet } from './ClosingSheet'
import { StitchChain } from './StitchChain'
import { ResourcePlates } from './Resource'
import type { OpenStudio } from '../types'

/**
 * Prepared marker comparison, laid out in millimetres on an illustrative 1000 mm roll.
 * Grain runs along the roll (parallel to the selvedge), so every piece is turned a quarter
 * so its grainline lies along the roll. The rib band's grain runs across its short side.
 * Schematic: rib is normally cut from its own roll; it is drawn here to keep the piece count.
 * Motion is staged so no piece ever crosses another: the sleeves and band first drop into the
 * free lane below the bodies, then slide left as one group. No saving is claimed.
 */
const S = .2 // roll units per millimetre
const OX = 16
const OY = 22
const ROLL_W = 1000
const M = 20 // clearance to the roll edge
const G = 20 // clearance between pieces
type Slot = { piece: CutPiece; mirror?: boolean; at: [number, number]; to?: [number, number] }
const bodyLen = cutBox.front[3]
const bodyW = cutBox.front[2]
const sleeveLen = cutBox.sleeve[3]
const bandLen = cutBox.band[3]
const rowStart = M + 2 * bodyLen + 2 * G
const laneY = M + bodyW + G
const markerSlots: Slot[] = [
  { piece: 'front', at: [M, M] },
  { piece: 'back', at: [M + bodyLen + G, M] },
  { piece: 'sleeve', at: [rowStart, M], to: [M, laneY] },
  { piece: 'sleeve', mirror: true, at: [rowStart + sleeveLen + G, M], to: [M + sleeveLen + G, laneY] },
  { piece: 'band', at: [rowStart + 2 * (sleeveLen + G), M], to: [M + 2 * (sleeveLen + G), laneY] },
]
/** Right edge of the occupied roll, in millimetres, for each prepared placement. */
export const markerEnds = { baseline: rowStart + 2 * (sleeveLen + G) + bandLen, compact: M + 2 * bodyLen + G }
const travel = rowStart - M
const rollLen = markerEnds.baseline + 3 * G
const u = (mm: number) => +(mm * S).toFixed(2)

/** Quarter turn so the piece's grain (its own vertical) runs along the roll. */
function place(piece: CutPiece, [x, y]: [number, number], mirror = false) {
  const [left, top, w] = cutBox[piece]
  const tx = OX + u(x) - u(top)
  const ty = OY + u(y) + (mirror ? -u(left) : u(left + w))
  return 'translate(' + tx + ' ' + ty + ') rotate(-90) scale(' + (mirror ? -S : S) + ' ' + S + ')'
}

type Arrangement = 'scroll' | 'baseline' | 'compact'

const motionQuery = '(prefers-reduced-motion: no-preference)'
function subscribeToMotion(onChange: () => void) {
  const motion = window.matchMedia(motionQuery)
  motion.addEventListener('change', onChange)
  return () => motion.removeEventListener('change', onChange)
}
function hasScrollMotion() {
  return window.matchMedia(motionQuery).matches
}
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const easeInOut = (t: number) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

/**
 * Scroll position to marker progress. On wide screens the plate is pinned inside a runway, so the
 * placement plays over a long, steady stretch of scroll: the baseline holds, the pieces lift into the
 * free lane, slide as one group, then the compact placement holds for inspection. Elsewhere the plate
 * plays while it crosses the middle of the window.
 */
function scrollProgress(figure: HTMLElement) {
  const runway = figure.closest<HTMLElement>('.marker-runway')
  const pinned = figure.closest<HTMLElement>('.marker-grid')
  const vh = window.innerHeight
  let t: number
  if (runway && pinned && getComputedStyle(pinned).position === 'sticky') {
    const top = parseFloat(getComputedStyle(pinned).top) || 0
    const travelPx = runway.offsetHeight - pinned.offsetHeight
    t = travelPx > 40 ? (top - runway.getBoundingClientRect().top) / travelPx : 1
  } else {
    const r = figure.getBoundingClientRect()
    t = (vh * .9 - (r.top + r.height / 2)) / (vh * .55)
  }
  return clamp01((clamp01(t) - .14) / .7)
}

function MarkerFilm() {
  const id = useId()
  const [arrangement, setArrangement] = useState<Arrangement>('scroll')
  const automatic = useSyncExternalStore(subscribeToMotion, hasScrollMotion)
  const shown = !automatic && arrangement === 'scroll' ? 'baseline' : arrangement
  const figure = useRef<HTMLElement>(null)
  const current = useRef(0)

  // One progress value drives the drawing. Follow scroll tracks the page; the two fixed placements
  // ease from whatever is on screen now, and returning to Follow scroll eases back to the page.
  useEffect(() => {
    const el = figure.current
    if (!el) return
    const write = (v: number) => { current.current = v; el.style.setProperty('--marker-progress', v.toFixed(4)) }
    const targetOf = () => shown === 'compact' ? 1 : shown === 'baseline' ? 0 : scrollProgress(el)
    let raf = 0
    if (!automatic) { write(targetOf()); return }
    const from = current.current
    const start = performance.now()
    const duration = Math.max(280, Math.abs(targetOf() - from) * (shown === 'scroll' ? 700 : 1300))
    let tweening = true
    const frame = (now: number) => {
      raf = 0
      const k = tweening ? easeInOut(clamp01((now - start) / duration)) : 1
      if (k >= 1) tweening = false
      write(from + (targetOf() - from) * k)
      if (tweening) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    const onScroll = () => { if (shown === 'scroll' && !tweening && !raf) raf = requestAnimationFrame(frame) }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [shown, automatic])
  const options: { id: Arrangement; name: string }[] = [
    { id: 'scroll', name: 'Follow scroll' },
    { id: 'baseline', name: 'Baseline' },
    { id: 'compact', name: 'More compact' },
  ]

  return <figure className="marker-film" ref={figure} data-arrangement={shown} data-scroll-motion={automatic}>
    <svg className="marker-plot" viewBox={'0 0 ' + (2 * OX + u(rollLen)) + ' ' + (OY + u(ROLL_W) + 34)} role="img" aria-label="Schematic on an illustrative 1000 millimetre roll: the same five pattern pieces, grain along the roll, first placed in a row, then the sleeves and rib band move into the free lane below the front and back. Occupied roll length shortens. No saving is claimed." style={{
      '--travel': -u(travel) + 'px', '--lift': u(laneY - M) + 'px',
      '--end-hi': u(markerEnds.baseline), '--end-lo': u(markerEnds.compact), '--end-run': u(travel),
    } as CSSProperties}>
      <defs>
        <pattern id={id + '-hatch'} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <path className="marker-hatch" d="M0 0V7" />
        </pattern>
        <clipPath id={id + '-roll'}><rect x={OX} y={OY} width={u(rollLen)} height={u(ROLL_W)} /></clipPath>
      </defs>
      <rect className="marker-roll" x={OX} y={OY} width={u(rollLen)} height={u(ROLL_W)} />
      <rect x={OX} y={OY} width={u(rollLen)} height={u(ROLL_W)} fill={'url(#' + id + '-hatch)'} />
      <path className="marker-selvedge" d={'M' + OX + ' ' + (OY + 2) + 'h' + u(rollLen) + 'M' + OX + ' ' + (OY + u(ROLL_W) - 2) + 'h' + u(rollLen)} />
      <text className="marker-axis" x={OX + 4} y={OY - 7}>SELVEDGE · GRAIN ALONG THE ROLL →</text>
      <text className="marker-axis" x={OX + u(rollLen) - 4} y={OY - 7} textAnchor="end">ROLL WIDTH 1000 MM (ILLUSTRATIVE)</text>
      <g clipPath={'url(#' + id + '-roll)'}>
        <g className="marker-freed">
          <rect x={OX + u(markerEnds.baseline) + 2} y={OY} width={u(rollLen)} height={u(ROLL_W)} />
          <text x={OX + u(markerEnds.baseline) + 10} y={OY + u(ROLL_W) / 2 + 4}>NOT NEEDED</text>
        </g>
      </g>
      {markerSlots.map(({ piece, mirror, at, to }, index) =>
        <g key={index} className={to ? 'marker-shift' : undefined} data-piece={piece}>
          <g transform={place(piece, at, mirror)}><CutInk piece={piece} /></g>
        </g>,
      )}
      <g className="marker-cut-edge">
        <path d={'M' + (OX + u(markerEnds.baseline) + 2) + ' ' + (OY - 4) + 'v' + (u(ROLL_W) + 8)} />
      </g>
      <path className="marker-length-reference" d={'M' + OX + ' ' + (OY + u(ROLL_W) + 14) + 'h' + u(rollLen)} />
      <path className="marker-occupied-length" d={'M' + OX + ' ' + (OY + u(ROLL_W) + 14) + 'h' + u(markerEnds.baseline)} />
    </svg>
    <figcaption>
      <div className="marker-key">
        <span><ArrowRight size={15} aria-hidden="true" /> Occupied roll length</span>
        <span><i aria-hidden="true" /> Unoccupied fabric</span>
      </div>
      <div className="marker-controls press-switch" role="group" aria-label="Choose a prepared cutting layout">
        {options.filter(option => automatic || option.id !== 'scroll').map(option => <button type="button" key={option.id} aria-pressed={shown === option.id} onClick={() => setArrangement(option.id)}>{option.name}</button>)}
      </div>
    </figcaption>
  </figure>
}

export function Sustainability({ onOpenStudio }: { onOpenStudio: OpenStudio }) {
  return <>
    <section className="press-section sustainability-section" id="impact" aria-labelledby="impact-title">
      <span id="sustainability" className="press-anchor" aria-hidden="true" />
      <div className="press-wrap">
        <header className="chapter-heading">
          <p className="press-kicker">Resource intelligence · UN SDG 12.5 primary</p>
          <h2 id="impact-title">Prevent avoidable waste<br /><em>before the first cut.</em></h2>
          <p>Catch specification and drafting errors before sampling. Measure sample-room waste in a matched pilot and examine bulk-cutting layouts in a separate future study.</p>
        </header>
        <ResourcePlates />
        <div className="marker-runway"><div className="marker-grid"><span className="roll-guide" aria-hidden="true" />
          <div className="marker-copy">
            <p className="press-kicker">Optional downstream work</p>
            <h3>Same pieces.<br />Less occupied roll length.</h3>
            <p>Two prepared placements of the same five pieces on the same illustrative 1000 mm roll. Every grainline runs along the roll, and no piece crosses another while they move. The diagram is schematic: rib is normally cut from its own roll, and no fabric saving is claimed until it is measured.</p>
            <a className="press-link" href={sdgUrl}>UN Target 12.5 <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <MarkerFilm />
        </div></div>
        <dl className="impact-reads">
          <div><dt>Sample acceptance</dt><dd>First-pass acceptance and physical revisions.</dd></div>
          <div><dt>Expert effort</dt><dd>Active minutes and attributable corrections.</dd></div>
          <div><dt>Material</dt><dd>Discarded fabric mass per accepted sample. Track marker utilization separately.</dd></div>
        </dl>
        <div className="sdg-layers">
          <p className="press-kicker">SDG hierarchy · 12.5 primary · 12.2 supporting, conditional · 9.4 secondary</p>
          <h3>One mechanism per layer. Each one has to be measured.</h3>
          <p>These are proposed causal mechanisms, not achieved impact. A pilot would set a baseline and denominator per eligible style, count review and false-HOLD costs against any benefit, and never count the same kilogram as both avoided and recovered. Project metrics are not the official UN indicators, and no movement in those indicators is claimed.</p>
          <ol>{layers.map((L) => <li key={L.n}><b>{'0' + L.n} · {L.name}</b><span>{L.sdg}</span><i>{L.metrics[0]}</i></li>)}</ol>
        </div>
      </div>
    </section>
    <section id="finale" className="press-closer" aria-labelledby="closing-title">
      <div className="press-wrap closing-grid">
        <div>
          <p className="prototype-flag">Round 1 / Concept prototype</p>
          <h2 id="closing-title">A garment is more than a pattern.<br /><em>It is a chain of decisions.</em></h2>
          <p className="closing-name">Make every decision accountable.</p>
          <p>PatternCompile-AI: a proposed layer that keeps one confirmed record of one garment, so a person can see who decided what, and why. Five layers grow from it, and verified improvement returns to it.</p>
          <div className="press-actions"><a className="press-button" href="#prototype" onClick={(event) => { event.preventDefault(); onOpenStudio('crew', 'pattern') }}>Open the tee in Pattern Studio <ArrowUpRight size={18} aria-hidden="true" /></a><a className="press-link" href="#research">Research evidence <ArrowUpRight size={15} aria-hidden="true" /></a></div>
        </div>
        <figure className="proof-poster">
          <ClosingSheet />
          <figcaption><strong>Before the first cut</strong><span>Prepared illustration · physical validation planned</span></figcaption>
        </figure>
      </div>
      <div className="press-wrap closing-chain">
        <StitchChain />
        <p className="honesty"><b>{disclosure}</b>  This site is a static, prepared illustration. No AI model, geometry engine, export or verification runs here, no customer or pilot exists, and every figure is a modeled scenario or a cited external source. Physical validation is planned.</p>
      </div>
    </section>
    <footer className="press-footer">
      <div className="press-wrap">
        <p><img src="/mark.svg" width="28" height="28" alt="" /> PatternCompile-AI Team · <a href={eventUrl}>AetherMIND 2026</a></p>
        <nav aria-label="Project resources"><a href={repositoryUrl}>GitHub source</a><a href={complianceDocUrl}>Scope and credits</a><a href={sdgUrl}>UN SDG 12</a><a href="#overview">Back to top ↑</a></nav>
      </div>
    </footer>
  </>
}
