import { useId } from 'react'
import type { CSSProperties } from 'react'
import { ArrowUpRight, ArrowDownRight, ArrowRight } from 'lucide-react'
import { complianceDocUrl, eventUrl, repositoryUrl, sdgUrl } from '../links'
import { PieceInk } from './PressDrawings'
import { ProofArtwork } from './TextileArtwork'
import type { Piece } from './PressDrawings'

const markerPositions: { piece: Piece; from: number; to: number; y: number }[] = [
  { piece: 'front', from: 38, to: 38, y: 35 },
  { piece: 'back', from: 214, to: 136, y: 35 },
  { piece: 'sleeve', from: 382, to: 238, y: 35 },
  { piece: 'sleeve', from: 489, to: 238, y: 115 },
  { piece: 'band', from: 610, to: 331, y: 92 },
]

function Marker({ compact }: { compact?: boolean }) {
  const hatch = useId()
  return <figure className={compact ? 'fabric-marker compact-marker' : 'fabric-marker'}>
    <figcaption>{compact ? 'B / More compact arrangement' : 'A / Baseline arrangement'}</figcaption>
    <svg className="marker-plot" viewBox="0 11 722 190" role="img" aria-label={(compact ? 'The same five pieces grouped closer along the roll.' : 'Five pieces spread along the fabric roll.') + ' Fixed grain direction and visible gaps between pieces.'}>
      <defs>
        <pattern id={hatch} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <path className="marker-hatch" d="M0 0V8" />
        </pattern>
      </defs>
      <path className="marker-roll" d="M21 21H700V191H21Z" />
      {compact && <rect className="marker-remainder" x="428" y="21" width="271" height="170" fill={'url(#' + hatch + ')'} />}
      <path className="plate-guide" d="M21 185H700m-678-160h676M21 105H700" />
      {markerPositions.map(({ piece, from, to, y }, index) =>
        <g key={index} transform={'translate(' + (compact ? to : from) + ' ' + y + ')'}>
          <g className="marker-piece" style={{ '--entry-x': (from - to) + 'px' } as CSSProperties}><g transform="scale(.45)"><PieceInk piece={piece} /></g></g>
        </g>,
      )}
      <path className={compact ? "marker-end marker-piece" : "marker-end"} style={{ '--entry-x': '271px' } as CSSProperties} d={compact ? 'M428 21v170' : 'M699 21v170'} />
    </svg>
    <div className="marker-key">
      <span><ArrowRight size={15} aria-hidden="true" /> Roll length</span>
      {compact ? <span><i aria-hidden="true" /> Unoccupied roll</span> : <span>Same width and grain</span>}
    </div>
  </figure>
}

export function Sustainability() {
  return <>
    <section className="press-section sustainability-section" id="impact" aria-labelledby="impact-title">
      <span id="sustainability" className="press-anchor" aria-hidden="true" />
      <div className="press-wrap">
        <header className="chapter-heading">
          <p className="press-kicker">07 / 07 <span>UN SDG 12.5</span></p>
          <h2 id="impact-title">Prevent avoidable waste<br /><em>before the first cut.</em></h2>
          <p>Catch specification and drafting errors before sampling. Measure sample-room waste in a matched pilot and examine bulk-cutting layouts in a separate future study.</p>
        </header>
        <div className="marker-grid"><span className="roll-guide" aria-hidden="true" />
          <div className="marker-copy">
            <p className="press-kicker">Optional downstream work</p>
            <h3>Same pieces.<br />Less occupied roll length.</h3>
            <p>Two prepared placements illustrate the objective. The width, piece count and grain direction are fixed, and spaces between pieces are visible. The diagrams are schematic.</p>
            <a className="press-link" href={sdgUrl}>UN Target 12.5 <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <div className="markers"><Marker /><Marker compact /></div>
        </div>
        <dl className="impact-reads">
          <div><dt>Sample acceptance</dt><dd>First-pass acceptance and physical revisions.</dd></div>
          <div><dt>Expert effort</dt><dd>Active minutes and attributable corrections.</dd></div>
          <div><dt>Material</dt><dd>Discarded fabric mass per accepted sample. Track marker utilization separately.</dd></div>
        </dl>
      </div>
    </section>
    <section className="press-closer" aria-labelledby="closing-title">
      <div className="press-wrap closing-grid">
        <div>
          <p className="prototype-flag">Round 1 / Concept prototype</p>
          <h2 id="closing-title">Cut smarter.<br />Waste less.<br /><em>Prove it.</em></h2>
          <p className="closing-name">PatternCompile-AI</p>
          <p>From design to independent review, with physical validation still ahead.</p>
          <div className="press-actions"><a className="press-button" href="#studio-reveal">Explore the concept <ArrowDownRight size={18} aria-hidden="true" /></a><a className="press-link" href="#research">Research evidence <ArrowUpRight size={15} aria-hidden="true" /></a></div>
        </div>
        <figure className="proof-poster">
          <ProofArtwork />
          <figcaption><strong>Before the first cut</strong><span>Illustrative inspection · physical validation planned</span></figcaption>
        </figure>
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
