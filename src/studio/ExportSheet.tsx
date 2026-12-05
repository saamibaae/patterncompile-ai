import { useState } from 'react'
import { backCut, backSeam, bandCut, draftDetail, frontCut, frontSeam, sleeveCut, sleeveSeamline, toPath } from '../film/geometry'
import { sheetPieces } from './StudioCanvas'

/**
 * Prepared preview of the planned export: the same millimetre pattern sheet as the
 * Studio canvas, shown as a thumbnail with its layers. Nothing is generated or
 * downloadable; the layer switches only change what this drawing shows.
 */

const SHEET_W = 1700
const SHEET_H = 900
/** A4 landscape printable area used for the planned tiled PDF (mm). */
const TILE_W = 277
const TILE_H = 190
const cols = Math.ceil(SHEET_W / TILE_W)
const rows = Math.ceil(SHEET_H / TILE_H)

type Layer = 'cut' | 'sew' | 'marks' | 'labels' | 'tiles'
const layerInfo: { id: Layer; name: string; detail: string; pdfOnly?: boolean }[] = [
  { id: 'cut', name: 'Cut line', detail: '5 cuts · seam allowance included' },
  { id: 'sew', name: 'Sewing line', detail: 'Interior stitch path per piece' },
  { id: 'marks', name: 'Notches and grain', detail: 'Matching marks and grainlines' },
  { id: 'labels', name: 'Piece labels', detail: '4 pieces · cut counts' },
  { id: 'tiles', name: 'Tiles and scale check', detail: cols * rows + ' A4 pages · 100 mm square', pdfOnly: true },
]

const cut = { front: toPath(frontCut()), back: toPath(backCut()), sleeve: toPath(sleeveCut), band: toPath(bandCut) }
const sew = { front: toPath(frontSeam()), back: toPath(backSeam()), sleeve: sleeveSeamline, band: draftDetail.band.seam }

const record = `{
  "units": "mm",
  "garment": "crew-neck knit tee",
  "spec": {
    "chest_flat": 520,
    "tolerance": 5,
    "length_hps": 680,
    "sleeve": 210
  },
  "pieces": [
    { "id": "front", "cut": 1 },
    { "id": "back", "cut": 1 },
    { "id": "sleeve", "cut": 2 },
    { "id": "neckband", "cut": 1 }
  ],
  "status": "prepared"
}`

function Piece({ id, x, y, mirror, show }: { id: 'front' | 'back' | 'sleeve' | 'band'; x: number; y: number; mirror?: boolean; show: Record<Layer, boolean> }) {
  const detail = draftDetail[id]
  return <g transform={'translate(' + x + ' ' + y + ')' + (mirror ? ' scale(-1 1)' : '')}>
    <path d={cut[id]} className={show.cut ? 'ex-cut' : 'ex-cut ex-ghost'} />
    {show.sew && <path d={sew[id]} className="ex-sew" />}
    {show.marks && <path d={detail.notches + detail.grain} className="ex-mark" />}
  </g>
}

export function ExportSheet({ format }: { format: number }) {
  const [hidden, setHidden] = useState<Partial<Record<Layer, boolean>>>({})
  const pdf = format === 2
  const show = { cut: !hidden.cut, sew: !hidden.sew, marks: !hidden.marks, labels: !hidden.labels, tiles: pdf && !hidden.tiles }
  const [front, back, sleeve, band] = sheetPieces
  const tiles: string[] = []
  for (let c = 1; c < cols; c++) tiles.push('M' + c * TILE_W + ' 0V' + SHEET_H)
  for (let r = 1; r < rows; r++) tiles.push('M0 ' + r * TILE_H + 'H' + SHEET_W)
  return <div className="ex-layout">
    <figure className="ex-thumb">
      <svg viewBox={'-24 -24 ' + (SHEET_W + 48) + ' ' + (SHEET_H + 48)} role="img"
        aria-label={'Prepared preview of the planned ' + (['JSON record', 'SVG pattern sheet', 'tiled PDF'][format]) + ': front, back, a mirrored sleeve pair and a rib neckband on one millimetre sheet.'}>
        <rect width={SHEET_W} height={SHEET_H} className="ex-paper" />
        <Piece id="front" x={front.at.x} y={front.at.y} show={show} />
        <Piece id="back" x={back.at.x} y={back.at.y} show={show} />
        <Piece id="sleeve" x={sleeve.at.x} y={sleeve.at.y} show={show} />
        <Piece id="sleeve" x={sleeve.at.x} y={sleeve.at.y + 280} mirror show={show} />
        <Piece id="band" x={band.at.x} y={band.at.y} show={show} />
        {show.labels && <g className="ex-label">
          <text x={front.at.x} y="640" textAnchor="middle">01 FRONT · CUT 1</text>
          <text x={back.at.x} y="640" textAnchor="middle">02 BACK · CUT 1</text>
          <text x={sleeve.at.x} y="610" textAnchor="middle">03 SLEEVE · CUT 2</text>
          <text x={band.at.x} y={band.at.y + 96} textAnchor="middle">04 NECKBAND · RIB</text>
        </g>}
        {show.tiles && <g className="ex-tiles">
          <path d={tiles.join('')} />
          {Array.from({ length: cols * rows }, (_, i) => <text key={i} x={(i % cols) * TILE_W + 12} y={Math.floor(i / cols) * TILE_H + 36}>{String.fromCharCode(65 + Math.floor(i / cols)) + (i % cols + 1)}</text>)}
          <rect x="1540" y={SHEET_H - 110} width="100" height="100" className="ex-square" />
          <text x="1540" y={SHEET_H - 120}>100 MM</text>
        </g>}
      </svg>
      <figcaption><span className="ex-flag">Prepared, not generated</span> Thumbnail of the planned {['record', 'vector sheet', 'tiled print'][format]} · 1700 × 900 mm</figcaption>
    </figure>
    {format === 0
      ? <div className="ex-side"><h4>Record excerpt</h4><pre className="ex-code" tabIndex={0} aria-label="Illustrative JSON record">{record}</pre><p className="ex-note">Field names are illustrative. Values are the prepared example's confirmed spec.</p></div>
      : <div className="ex-side">
        <h4>Layers</h4>
        <ul className="ex-layers">
          {layerInfo.filter((layer) => pdf || !layer.pdfOnly).map(({ id, name, detail }) =>
            <li key={id}><button type="button" aria-pressed={!hidden[id]} onClick={() => setHidden((h) => ({ ...h, [id]: !h[id] }))}>
              <span className={'ex-swatch ex-swatch-' + id} aria-hidden="true" /><span><strong>{name}</strong><small>{detail}</small></span>
            </button></li>)}
        </ul>
        <p className="ex-note">Switches change this preview only. No file is produced on this site.</p>
      </div>}
  </div>
}
