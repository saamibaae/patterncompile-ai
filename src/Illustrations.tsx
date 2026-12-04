import { useId } from 'react'
import type { SketchKind } from './examples'

const flats = {
  tee: { outline: 'M70 39 111 23Q140 63 169 23L210 39 251 83 222 111 202 94 205 208Q140 211 75 208L78 94 58 111 29 83Z', details: 'M107 25Q140 70 174 25M77 94Q86 68 70 39M202 94Q194 67 210 39M76 196Q140 201 204 196M36 77 64 105M244 77 216 105' },
  long: { outline: 'M70 39 111 23 140 66 169 23 210 39 257 181 228 193 202 94 205 208Q140 211 75 208L78 94 52 193 23 181Z', details: 'M107 25 140 73 173 25M78 94Q86 68 70 39M202 94Q194 67 210 39M76 196Q140 201 204 196M27 170 55 182M253 170 225 182' },
  drape: { outline: 'M84 29 113 16Q158 56 186 73L196 101 176 107Q153 130 189 157L224 221Q176 233 121 217L63 210Q99 148 80 113L61 90Z', details: 'M82 48Q145 63 185 87M80 99Q142 113 175 131M104 150Q142 159 177 181M72 198Q163 212 217 211' },
}

export const pieceNumbers = ['01', '02', '03', '04'] as const

export function Sketch({ kind, decorative = false }: { kind: SketchKind; decorative?: boolean }) {
  const flat = flats[kind]
  return (
    <svg className="flat-sketch" viewBox="0 0 280 234" role={decorative ? undefined : 'img'} aria-hidden={decorative || undefined} aria-label={decorative ? undefined : 'Illustrative technical garment flat'}>
      <path className="flat-outline" d={flat.outline} />
      <path className="flat-detail" d={flat.details} />
      {kind !== 'drape' && <path className="flat-center" d="M140 81V196" />}
    </svg>
  )
}

const front = {
  cut: 'M31 19 65 6C77 41 114 41 127 6L161 19C150 46 158 70 185 92L194 299Q97 306 0 299L9 92C36 70 43 46 31 19Z',
  seam: 'M38 24 62 14C79 48 114 48 131 14L153 24C145 51 155 79 179 96L187 290Q97 297 7 290L15 96C38 79 48 51 38 24Z',
  details: 'M12 271Q97 278 181 271M10 104l10 2m-6 85 9 1m160-87-9 2m11 84-9 1m-81 95v9',
  grain: 'M97 79V229m-5-143 5-7 5 7m-10 136 5 7 5-7',
}
const frontV = {
  ...front,
  cut: 'M31 19 65 6 97 58 127 6 161 19C150 46 158 70 185 92L194 299Q97 306 0 299L9 92C36 70 43 46 31 19Z',
  seam: 'M38 24 62 14 97 69 131 14 153 24C145 51 155 79 179 96L187 290Q97 297 7 290L15 96C38 79 48 51 38 24Z',
}
const back = {
  cut: 'M30 19 63 6Q98 24 131 6L164 19C153 50 159 72 188 93L196 299Q98 306 0 299L8 93C37 72 42 50 30 19Z',
  seam: 'M39 24 63 14Q98 33 131 14L155 24C148 54 156 81 181 96L189 290Q98 297 7 290L15 96C40 81 48 54 39 24Z',
  details: 'M13 271Q98 278 183 271M11 103l10 2m-10 5 10 2m163-9-10 2m10 5-10 2m-77 175v9',
  grain: 'M98 64V225m-5-154 5-7 5 7m-10 147 5 7 5-7',
}
const sleeve = {
  cut: 'M0 84C30 73 53 7 88 5 124 4 147 65 182 83L166 134Q92 141 19 133Z',
  seam: 'M9 89C39 76 57 15 88 13 117 12 141 71 174 88L160 127Q92 135 25 126Z',
  details: 'M19 116Q92 125 165 117M49 47l7 6m30-46 1 9m47 27-7 6m11 0-7 6',
  grain: 'M91 39V109m-4-64 4-6 4 6m-8 58 4 6 4-6',
}
const longSleeve = {
  ...sleeve,
  cut: 'M13 85C42 68 54 9 87 5 118 3 137 66 168 84L127 276Q88 280 50 276Z',
  seam: 'M21 88C49 72 59 16 88 13 114 12 134 72 160 88L121 269Q87 273 57 269Z',
  details: 'M55 254Q88 259 122 254M49 45l7 5m30-44 1 9m46 30-7 5m10 0-7 5',
  grain: 'M91 39V220m-4-175 4-6 4 6m-8 169 4 6 4-6',
}
const band = {
  cut: 'M0 0H171V35H0Z', seam: 'M6 6H165V29H6Z',
  details: 'M45 0v6m40-6v6m42-6v6m-82 23v6m40-6v6m42-6v6',
  grain: 'M30 17H142m-106-4-6 4 6 4m100-8 6 4-6 4',
}

type Piece = typeof front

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

export function PatternBoard({ kind = 'tee', labels, selected, stitch = true, dimensions = true, compact = false, discrepancy = false }: {
  kind?: SketchKind
  labels: readonly string[]
  selected?: number
  stitch?: boolean
  dimensions?: boolean
  compact?: boolean
  discrepancy?: boolean
}) {
  const isLong = kind === 'long'
  return (
    <svg className={'pattern-board' + (compact ? ' plate-board' : '')} viewBox="0 0 700 415" role="img" aria-label="Illustrative drafting sheet with cut outlines, sewing references, notches and grainlines. Drawing is not to scale.">
      <g transform="translate(59 50)">
        <Outline piece={isLong ? frontV : front} active={selected === 0} stitch={stitch} />
        <text x="97" y="250" className="drawing-code" textAnchor="middle">01</text><text x="97" y="267" className="drawing-label" textAnchor="middle">{labels[0]}</text>
      </g>
      <g transform="translate(286 50)">
        <Outline piece={back} active={selected === 1} stitch={stitch} />
        <text x="98" y="250" className="drawing-code" textAnchor="middle">02</text><text x="98" y="267" className="drawing-label" textAnchor="middle">{labels[1]}</text>
      </g>
      {isLong ? (
        <g transform="translate(510 48)">
          <Outline piece={longSleeve} active={selected === 2} stitch={stitch} />
          <text x="92" y="237" className="drawing-code" textAnchor="middle">03</text><text x="92" y="253" className="drawing-label" textAnchor="middle">{labels[2]}</text>
        </g>
      ) : (
        <g transform="translate(501 73)">
          <Outline piece={sleeve} active={selected === 2} stitch={stitch} />
          <text x="94" y="160" className="drawing-code" textAnchor="middle">03</text><text x="94" y="178" className="drawing-label" textAnchor="middle">{labels[2]}</text>
        </g>
      )}
      <g transform={isLong ? 'translate(506 346)' : 'translate(506 291)'}>
        <Outline piece={band} active={selected === 3} stitch={stitch} />
        <text x="86" y="57" className="drawing-label" textAnchor="middle">04 · {labels[3]}</text>
      </g>
      {dimensions && (
        <g>
          <path className="dimension-line" d="M59 351v32m194-32v32M59 378H131m49 0h73M59 378l6-3m-6 3 6 3m188-3-6-3m6 3-6 3M54 56H30m24 293H30M35 56v140m0 16v137m0-293-3 6m3-6 3 6m-3 287-3-6m3 6 3-6" />
          <text x="156" y="382" className="dimension-label" textAnchor="middle">{isLong ? '540 mm' : discrepancy ? '530 mm' : '520 mm'}</text>
          <text x="35" y="207" className="dimension-label" textAnchor="middle" transform="rotate(-90 35 207)">{isLong ? '700 mm' : '680 mm'}</text>
        </g>
      )}
    </svg>
  )
}

export function MobilePieceDrawing({ kind, label, selected, stitch, dimensions, discrepancy }: {
  kind: SketchKind
  label: string
  selected: number
  stitch: boolean
  dimensions: boolean
  discrepancy: boolean
}) {
  const isLong = kind === 'long'
  const drawings = [
    { piece: isLong ? frontV : front, viewBox: '-43 -17 275 365', labelY: 263, labelX: 97 },
    { piece: back, viewBox: '-43 -17 275 365', labelY: 255, labelX: 98 },
    { piece: isLong ? longSleeve : sleeve, viewBox: isLong ? '-43 -17 275 365' : '-29 -45 240 245', labelY: isLong ? 245 : 157, labelX: 91 },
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
          <text x="-19" y="153" className="dimension-label" textAnchor="middle" transform="rotate(-90 -19 153)">{isLong ? '700 mm' : '680 mm'}</text>
          <text x="97" y="328" className="dimension-label" textAnchor="middle">{isLong ? '540 mm' : discrepancy ? '530 mm' : '520 mm'}</text>
        </g>
      )}
    </svg>
  )
}

export function ExportDrawing({ kind, tiled }: { kind: SketchKind; tiled: boolean }) {
  if (kind === 'drape') return <p>No draft geometry in this example.</p>
  const piece = kind === 'long' ? frontV : front
  return (
    <svg viewBox="0 0 434 192" role="img" aria-label={tiled ? 'Illustrative print proof with two tiles and a calibration square' : 'Illustrative exported vector groups showing the front pattern piece'}>
      {tiled ? (
        <>
          <rect className="proof-sheet" x="22" y="9" width="188" height="172" /><rect className="proof-sheet" x="218" y="9" width="188" height="172" />
          <text className="proof-label" x="33" y="26">A1</text><text className="proof-label" x="229" y="26">A2</text>
          <g transform="translate(163 21) scale(.47)"><Outline piece={piece} /></g>
          <path className="proof-seam" d="M213 38v130M219 38v130M157 15h12m-6-6v12M249 173h12m-6-6v12M346 129h32v32h-32z" />
          <text className="proof-label" x="313" y="121">Scale check</text>
        </>
      ) : (
        <>
          <rect className="proof-sheet" x="22" y="9" width="384" height="172" />
          <g transform="translate(135 19) scale(.48)"><Outline piece={piece} /></g>
          <path className="proof-seam" d="M226 88h35m-41 26h41m-78 24h78" />
          <g className="proof-label"><text x="268" y="92">Cut outline</text><text x="268" y="118">Stitch line</text><text x="268" y="142">Grain / notches</text></g>
        </>
      )}
    </svg>
  )
}

export function MarkerDrawing({ kind, width }: { kind: SketchKind; width: string }) {
  const isLong = kind === 'long'
  return (
    <svg className="marker-drawing" viewBox="0 0 700 342" role="img" aria-label="Illustrative fabric marker with fixed piece placements, including two sleeves and a band. Drawing is not to scale.">
      <rect className="fabric-boundary" x="28" y="26" width="645" height="285" />
      <path className="dimension-line" d="M28 16H256m188 0h229M28 12v10m645-10v10M28 326h645m-645-5v10m645-10v10" />
      <text x="350" y="19" className="dimension-label" textAnchor="middle">USABLE WIDTH · {width}</text>
      <text x="350" y="340" className="dimension-label" textAnchor="middle">LENGTHWISE GRAIN ↑</text>
      <g transform="translate(49 48) scale(.76)"><Outline piece={isLong ? frontV : front} stitch={false} /><text x="98" y="255" className="drawing-label" textAnchor="middle">01 · FRONT</text></g>
      <g transform="translate(215 48) scale(.76)"><Outline piece={back} stitch={false} /><text x="98" y="255" className="drawing-label" textAnchor="middle">02 · BACK</text></g>
      <g transform="translate(386 51) scale(.69)"><Outline piece={isLong ? longSleeve : sleeve} stitch={false} /><text x="92" y={isLong ? 249 : 154} className="drawing-label" textAnchor="middle">03L</text></g>
      <g transform="translate(526 51) scale(.69)"><Outline piece={isLong ? longSleeve : sleeve} stitch={false} /><text x="92" y={isLong ? 249 : 154} className="drawing-label" textAnchor="middle">03R</text></g>
      <g transform={isLong ? 'translate(451 254)' : 'translate(451 206)'}><Outline piece={band} stitch={false} /><text x="86" y="50" className="drawing-label" textAnchor="middle">04 · BINDING</text></g>
    </svg>
  )
}
