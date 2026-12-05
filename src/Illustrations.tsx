import { useId } from 'react'
import { chestReview, pieceDetails } from './examples'
import { studioPieces } from './components/garmentAssets'
import type { SketchKind } from './examples'
import { st014 } from './content/prepared'

const { front, back, sleeve, band, heroFlat } = studioPieces
export const pieceNumbers = pieceDetails.map(({ id }) => id)

export function Sketch({ kind }: { kind: SketchKind }) {
  return (
    <svg className="flat-sketch" viewBox="64 18 352 342" role="img"
      aria-label={kind === 'missing' ? 'Front technical flat supplied; back view missing' : 'Illustrative front technical flat'}>
      <path className="flat-outline" d={heroFlat.body} />
      <path className="flat-detail" d={heroFlat.collarOuter + heroFlat.armholes + heroFlat.hemTwin + heroFlat.cuffs} />
      <path className="flat-center" d={heroFlat.centerAxis} />
    </svg>
  )
}

type Piece = { cut: string; seam: string; details: string; grain: string }

function Outline({ piece, active, stitch = true }: { piece: Piece; active?: boolean; stitch?: boolean }) {
  return (
    <g className={active ? 'draft-piece selected' : 'draft-piece'}>
      <path d={piece.cut} className="cut-outline" />
      {stitch && <path d={piece.seam} className="stitch-line" />}
      <path d={piece.details} className="notches" />
      <path d={piece.grain} className="grain-line" />
    </g>
  )
}

export function DraftingGrid() {
  const id = useId()
  return (
    <svg className="draft-grid" aria-hidden="true">
      <defs>
        <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" className="minor-grid" /></pattern>
        <pattern id={id + '-major'} width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill={'url(#' + id + ')'} /><path d="M80 0H0V80" className="major-grid" /></pattern>
      </defs>
      <rect width="100%" height="100%" fill={'url(#' + id + '-major)'} />
    </svg>
  )
}

export function PatternBoard({ labels, selected, stitch = true, dimensions = true, discrepancy = false }: {
  labels: readonly string[]
  selected?: number
  stitch?: boolean
  dimensions?: boolean
  discrepancy?: boolean
}) {
  return (
    <svg className="pattern-board" viewBox="0 0 700 415" role="img" aria-label="Illustrative drafting sheet with cut outlines, sewing references, notches and grainlines. Drawing is not to scale.">
      <g transform="translate(59 50)">
        <Outline piece={front} active={selected === 0} stitch={stitch} />
        <text x="97" y="250" className="drawing-code" textAnchor="middle">01</text><text x="97" y="267" className="drawing-label" textAnchor="middle">{labels[0]}</text>
      </g>
      <g transform="translate(286 50)">
        <Outline piece={back} active={selected === 1} stitch={stitch} />
        <text x="98" y="250" className="drawing-code" textAnchor="middle">02</text><text x="98" y="267" className="drawing-label" textAnchor="middle">{labels[1]}</text>
      </g>
      <g transform="translate(501 73)">
        <Outline piece={sleeve} active={selected === 2} stitch={stitch} />
        <text x="94" y="160" className="drawing-code" textAnchor="middle">03</text><text x="94" y="178" className="drawing-label" textAnchor="middle">{labels[2]}</text>
      </g>
      <g transform="translate(506 291)">
        <Outline piece={band} active={selected === 3} stitch={stitch} />
        <text x="86" y="57" className="drawing-label" textAnchor="middle">04 · {labels[3]}</text>
      </g>
      {dimensions && (
        <g>
          <path className="dimension-line" d="M59 351v32m194-32v32M59 378H131m49 0h73M59 378l6-3m-6 3 6 3m188-3-6-3m6 3-6 3M54 56H30m24 293H30M35 56v140m0 16v137m0-293-3 6m3-6 3 6m-3 287-3-6m3 6 3-6" />
          <text x="156" y="382" className="dimension-label" textAnchor="middle">{discrepancy ? chestReview.measured : chestReview.target}</text>
          <text x="35" y="207" className="dimension-label" textAnchor="middle" transform="rotate(-90 35 207)">{st014.body.revB} mm</text>
        </g>
      )}
    </svg>
  )
}

export function MobilePieceDrawing({ label, selected, stitch, dimensions, discrepancy }: {
  label: string
  selected: number
  stitch: boolean
  dimensions: boolean
  discrepancy: boolean
}) {
  const drawings = [
    { piece: front, viewBox: '-43 -17 275 365', labelY: 263, labelX: 97 },
    { piece: back, viewBox: '-43 -17 275 365', labelY: 255, labelX: 98 },
    { piece: sleeve, viewBox: '-29 -45 240 245', labelY: 157, labelX: 91 },
    { piece: band, viewBox: '-35 -58 240 175', labelY: 61, labelX: 85 },
  ]
  const drawing = drawings[selected]
  return (
    <svg className="mobile-piece-drawing" viewBox={drawing.viewBox} role="img" aria-label={label + ': illustrative pattern piece, not to scale'}>
      <Outline piece={drawing.piece} active stitch={stitch} />
      <text x={drawing.labelX} y={drawing.labelY} className="drawing-label" textAnchor="middle">{pieceNumbers[selected]} · {label}</text>
      {dimensions && selected === 0 && (
        <g>
          <path className="dimension-line" d="M-5 7h-20m20 292h-20m6-292v134m0 23v135m-3-287 3-5 3 5m-6 282 3 5 3-5M0 306v23m194-23v23M0 324h68m58 0h68m-189-3-5 3 5 3m184-6 5 3-5 3" />
          <text x="-19" y="153" className="dimension-label" textAnchor="middle" transform="rotate(-90 -19 153)">{st014.body.revB} mm</text>
          <text x="97" y="328" className="dimension-label" textAnchor="middle">{discrepancy ? chestReview.measured : chestReview.target}</text>
        </g>
      )}
    </svg>
  )
}

export function ExportDrawing({ kind, tiled }: { kind: SketchKind; tiled: boolean }) {
  if (kind === 'missing') return <p>No draft geometry in this example.</p>
  return (
    <svg viewBox="0 0 434 192" role="img" aria-label={tiled ? 'Illustrative print proof with two tiles and a calibration square' : 'Illustrative exported vector groups showing the front pattern piece'}>
      {tiled ? (
        <>
          <rect className="proof-sheet" x="22" y="9" width="188" height="172" /><rect className="proof-sheet" x="218" y="9" width="188" height="172" />
          <text className="proof-label" x="33" y="26">A1</text><text className="proof-label" x="229" y="26">A2</text>
          <g transform="translate(163 21) scale(.47)"><Outline piece={front} /></g>
          <path className="proof-seam" d="M213 38v130M219 38v130M157 15h12m-6-6v12M249 173h12m-6-6v12M346 129h32v32h-32z" />
          <text className="proof-label" x="313" y="121">Scale check</text>
        </>
      ) : (
        <>
          <rect className="proof-sheet" x="22" y="9" width="384" height="172" />
          <g transform="translate(135 19) scale(.48)"><Outline piece={front} /></g>
          <path className="proof-seam" d="M226 88h35m-41 26h41m-78 24h78" />
          <g className="proof-label"><text x="268" y="92">Cut outline</text><text x="268" y="118">Stitch line</text><text x="268" y="142">Grain / notches</text></g>
        </>
      )}
    </svg>
  )
}
