import { useId, useState, useSyncExternalStore } from 'react'
import type { CSSProperties } from 'react'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { complianceDocUrl, eventUrl, repositoryUrl, sdgUrl } from '../links'
import { CutInk, cutBox } from '../film/CutInk'
import type { CutPiece } from '../film/CutInk'
import { ClosingSheet } from './ClosingSheet'
import { StitchChain } from './StitchChain'
import { ResourcePlates } from './Resource'
import type { OpenStudio } from '../types'

const S = .2
/** Prepared placements in roll units (one unit = 5 mm). Schematic: no saving is claimed. */
const markerPositions: { piece: CutPiece; mirror?: boolean; from: [number, number]; to: [number, number] }[] = [
  { piece: 'front', from: [34, 38], to: [34, 38] },
  { piece: 'back', from: [160, 38], to: [146, 38] },
  { piece: 'sleeve', from: [286, 38], to: [258, 38] },
  { piece: 'sleeve', mirror: true, from: [380, 38], to: [258, 92] },
  { piece: 'band', from: [474, 60], to: [259, 150] },
]
const baselineEnd = 558
const compactEnd = 344
const rollStart = 21

function place(piece: CutPiece, [x, y]: [number, number], mirror = false) {
  const [left, top] = cutBox[piece]
  return 'translate(' + (x - left * S) + ' ' + (y - top * S) + ') scale(' + (mirror ? -S : S) + ' ' + S + ')'
}

type Arrangement = 'scroll' | 'baseline' | 'compact'

const motionQuery = '(prefers-reduced-motion: no-preference)'
function subscribeToMotion(onChange: () => void) {
  const motion = window.matchMedia(motionQuery)
  motion.addEventListener('change', onChange)
  return () => motion.removeEventListener('change', onChange)
}
function hasScrollMotion() {
  return window.matchMedia(motionQuery).matches &&
    CSS.supports('animation-timeline: view()') &&
    CSS.supports('animation-range: contain 4% contain 75%') &&
    typeof CSS.registerProperty === 'function'
}

function MarkerFilm() {
  const id = useId()
  const [arrangement, setArrangement] = useState<Arrangement>('scroll')
  const automatic = useSyncExternalStore(subscribeToMotion, hasScrollMotion)
  const shown = !automatic && arrangement === 'scroll' ? 'baseline' : arrangement
  const options: { id: Arrangement; name: string }[] = [
    { id: 'scroll', name: 'Follow scroll' },
    { id: 'baseline', name: 'Baseline' },
    { id: 'compact', name: 'More compact' },
  ]

  return <figure className="marker-film" data-arrangement={shown} data-scroll-motion={automatic}>
    <svg className="marker-plot" viewBox="0 0 722 221" role="img" aria-label="Schematic: the same five pattern pieces placed in a row, then nested, with unchanged grain direction and roll width. No saving is claimed.">
      <defs>
        <pattern id={id + '-roll'} width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M6 0H0V6" fill="none" stroke="#b0c8b4" strokeOpacity=".2" />
        </pattern>
        <pattern id={id + '-hatch'} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <path className="marker-hatch" d="M0 0V8" />
        </pattern>
      </defs>
      <path className="marker-roll" d="M21 21H700V191H21Z" />
      <path d="M21 21H700V191H21Z" fill={'url(#' + id + '-roll)'} />
      <path className="marker-selvedge" d="M21 28h679M21 184h679M21 21v170M700 21v170" />
      <g className="marker-spaces">
        <path d="M142 30h18v152h-18zM268 30h18v152h-18zM364 30h16v152h-16zM458 30h16v152h-16zM286 89h172v93H286z" fill={'url(#' + id + '-hatch)'} />
      </g>
      <rect className="marker-free-length" x={compactEnd} y="24" width={baselineEnd - compactEnd} height="164" fill={'url(#' + id + '-hatch)'} />
      <path className="plate-guide" d="M21 105H700" />
      {markerPositions.map(({ piece, mirror, from, to }, index) =>
        <g key={index} className="marker-shift" style={{ '--travel': (to[0] - from[0]) + 'px', '--lift': (to[1] - from[1]) + 'px' } as CSSProperties}>
          <g transform={place(piece, from, mirror)}><CutInk piece={piece} /></g>
        </g>,
      )}
      <g className="marker-cut-edge" style={{ '--cut': (compactEnd - baselineEnd) + 'px' } as CSSProperties}>
        <path d={'M' + baselineEnd + ' 18v184m-4 0h8'} />
      </g>
      <path className="marker-length-reference" d={'M' + rollStart + ' 204H700'} />
      <path className="marker-occupied-length" d={'M' + rollStart + ' 204H' + baselineEnd} style={{ '--shrink': 1 - (compactEnd - rollStart) / (baselineEnd - rollStart) } as CSSProperties} />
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
        <div className="marker-grid"><span className="roll-guide" aria-hidden="true" />
          <div className="marker-copy">
            <p className="press-kicker">Optional downstream work</p>
            <h3>Same pieces.<br />Less occupied roll length.</h3>
            <p>Two prepared placements illustrate the objective. The roll width, piece count and grain direction stay fixed, and the pieces are drawn to proportion. The diagram is schematic: no fabric saving is claimed until it is measured.</p>
            <a className="press-link" href={sdgUrl}>UN Target 12.5 <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <MarkerFilm />
        </div>
        <dl className="impact-reads">
          <div><dt>Sample acceptance</dt><dd>First-pass acceptance and physical revisions.</dd></div>
          <div><dt>Expert effort</dt><dd>Active minutes and attributable corrections.</dd></div>
          <div><dt>Material</dt><dd>Discarded fabric mass per accepted sample. Track marker utilization separately.</dd></div>
        </dl>
      </div>
    </section>
    <section id="finale" className="press-closer" aria-labelledby="closing-title">
      <div className="press-wrap closing-grid">
        <div>
          <p className="prototype-flag">Round 1 / Concept prototype</p>
          <h2 id="closing-title">A garment is more than a pattern.<br /><em>It is a chain of decisions.</em></h2>
          <p className="closing-name">Make every decision accountable.</p>
          <p>PatternCompile-AI: a proposed layer that keeps one confirmed record of one garment, so a person can see who decided what, and why.</p>
          <div className="press-actions"><a className="press-button" href="#prototype" onClick={(event) => { event.preventDefault(); onOpenStudio('crew', 'pattern') }}>Open the tee in Pattern Studio <ArrowUpRight size={18} aria-hidden="true" /></a><a className="press-link" href="#research">Research evidence <ArrowUpRight size={15} aria-hidden="true" /></a></div>
        </div>
        <figure className="proof-poster">
          <ClosingSheet />
          <figcaption><strong>Before the first cut</strong><span>Prepared illustration · physical validation planned</span></figcaption>
        </figure>
      </div>
      <div className="press-wrap closing-chain">
        <StitchChain />
        <p className="honesty"><b>Level 1 today.</b> This site is a static, prepared illustration. No AI model, geometry engine, export or verification runs here, no customer or pilot exists, and every figure is a modeled scenario or a cited external source. Physical validation is planned.</p>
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
