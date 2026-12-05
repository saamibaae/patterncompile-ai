import { useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import {
  backCut, backSeam, bandCut, draftDetail, frontCut, frontSeam, sleeveCut, sleeveSeamline, toPath,
} from '../film/geometry'

/**
 * Prepared pattern sheet for Pattern Studio, drawn to proportion in millimetres
 * from the same geometry as the landing-page film. Selecting a piece highlights
 * the seams it joins. Nothing here drafts or measures: it is a fixed drawing.
 */

const EXAGGERATE = 4
const DEVIATION = 5 * EXAGGERATE

type Place = { x: number; y: number; mirror?: boolean }
export const sheetPieces = [
  { id: 'front', label: '01 FRONT', cut: 'Cut 1', at: { x: 330, y: 40 } as Place },
  { id: 'back', label: '02 BACK', cut: 'Cut 1', at: { x: 930, y: 40 } as Place },
  { id: 'sleeve', label: '03 SLEEVE', cut: 'Cut 2 · mirrored pair', at: { x: 1470, y: 62 } as Place },
  { id: 'band', label: '04 NECKBAND', cut: 'Cut 1 · rib', at: { x: 1470, y: 660 } as Place },
] as const

const edges = {
  bodyShoulders: 'M-100 6-230 40M100 6 230 40',
  bodySides: 'M-260 280V680M260 280V680',
  bodyArmholes: 'M-230 40C-218 120-228 250-260 280M230 40C218 120 228 250 260 280',
  frontNeck: 'M-100 6C-96 145 96 145 100 6',
  backNeck: 'M-100 6C-96 30 96 30 100 6',
  sleeveCap: 'M-185 117C-132 106-58 10 0 10C58 10 132 106 185 117',
  sleeveUnder: 'M-185 117-174 216M185 117 174 216',
  bandLong: 'M-183-19H183',
  bandEnds: 'M-183-19V19M183-19V19',
}

/** Which edges join when each piece is selected. */
const joins: Record<number, Partial<Record<'front' | 'back' | 'sleeve' | 'band', string>>> = {
  0: { front: edges.bodyShoulders + edges.bodySides + edges.bodyArmholes + edges.frontNeck, back: edges.bodyShoulders + edges.bodySides, sleeve: edges.sleeveCap, band: edges.bandLong },
  1: { back: edges.bodyShoulders + edges.bodySides + edges.bodyArmholes + edges.backNeck, front: edges.bodyShoulders + edges.bodySides, sleeve: edges.sleeveCap, band: edges.bandLong },
  2: { sleeve: edges.sleeveCap + edges.sleeveUnder, front: edges.bodyArmholes, back: edges.bodyArmholes },
  3: { band: edges.bandLong + edges.bandEnds, front: edges.frontNeck, back: edges.backNeck },
}

export const joinNotes = [
  ['Shoulders and side seams to the back', 'Armholes to the sleeve caps', 'Neckline to the rib band'],
  ['Shoulders and side seams to the front', 'Armholes to the sleeve caps', 'Back neckline to the rib band'],
  ['Cap to the front and back armholes', 'Underarm seam closed on itself', 'Cut as a mirrored pair'],
  ['Long edge to the front and back necklines', 'Short ends joined, then folded', 'Stretched to fit the neckline'],
] as const

/** Bounding boxes in sheet millimetres, used to frame one piece on small screens. */
const frames = [
  [0, 10, 640, 760], [620, 10, 620, 760], [1254, 40, 440, 560], [1254, 600, 440, 120],
] as const

const SHEET = '-70 -46 1840 960'

function Ruler() {
  const ticks: string[] = []
  for (let x = 0; x <= 1700; x += 10) ticks.push('M' + x + ' -' + (x % 100 === 0 ? 16 : x % 50 === 0 ? 10 : 6) + 'V0')
  const vticks: string[] = []
  for (let y = 0; y <= 900; y += 10) vticks.push('M-' + (y % 100 === 0 ? 16 : y % 50 === 0 ? 10 : 6) + ' ' + y + 'H0')
  return <g className="sc-ruler" aria-hidden="true">
    <rect x="0" y="-40" width="1700" height="40" className="sc-ruler-band" />
    <rect x="-64" y="0" width="64" height="900" className="sc-ruler-band" />
    <path d={ticks.join('') + vticks.join('')} className="sc-ticks" />
    {Array.from({ length: 18 }, (_, i) => <text key={'x' + i} x={i * 100 + 4} y="-22" className="sc-ruler-num">{i * 100}</text>)}
    {Array.from({ length: 10 }, (_, i) => <text key={'y' + i} x="-22" y={i * 100 + 4} className="sc-ruler-num" textAnchor="end">{i * 100}</text>)}
    <text x="-60" y="-26" className="sc-ruler-num sc-unit">MM</text>
  </g>
}

export function StudioCanvas({ selected, onSelect, stitch, dimensions, discrepancy, compact }: {
  selected: number
  onSelect: (index: number) => void
  stitch: boolean
  dimensions: boolean
  discrepancy: boolean
  compact: boolean
}) {
  const svg = useRef<SVGSVGElement>(null)
  const readout = useRef<HTMLSpanElement>(null)
  const crossX = useRef<SVGPathElement>(null)
  const crossY = useRef<SVGPathElement>(null)
  const [hover, setHover] = useState<number | null>(null)
  const e = discrepancy ? DEVIATION : 0
  const paths = useMemo(() => ({
    front: { cut: toPath(frontCut(e)), seam: toPath(frontSeam(e)) },
    back: { cut: toPath(backCut(e)), seam: toPath(backSeam(e)) },
  }), [e])
  const viewBox = compact ? frames[selected].join(' ') : SHEET

  useEffect(() => {
    if (readout.current) readout.current.textContent = 'X — · Y — mm'
  }, [compact])

  function track(event: React.PointerEvent<SVGSVGElement>) {
    const el = svg.current
    const ctm = el?.getScreenCTM()
    if (!el || !ctm) return
    const pt = new DOMPoint(event.clientX, event.clientY).matrixTransform(ctm.inverse())
    const x = Math.round(pt.x)
    const y = Math.round(pt.y)
    if (readout.current) readout.current.textContent = 'X ' + x + ' · Y ' + y + ' mm'
    crossX.current?.setAttribute('d', 'M' + x + ' -46V914')
    crossY.current?.setAttribute('d', 'M-70 ' + y + 'H1730')
  }

  function keySelect(event: KeyboardEvent, index: number) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect(index)
    }
  }

  const related = joins[selected]
  const pieceClass = (index: number) => 'sc-piece' + (index === selected ? ' is-selected' : '') + (index === hover ? ' is-hover' : '')

  return <div className="sc-wrap" data-compact={compact}>
    <svg
      ref={svg}
      className="sc-sheet"
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid meet"
      role="group"
      aria-label={'Prepared pattern sheet, drawn to proportion in millimetres. Selected: ' + sheetPieces[selected].label.slice(3).toLowerCase() + '.'}
      onPointerMove={track}
      onPointerLeave={() => { crossX.current?.setAttribute('d', ''); crossY.current?.setAttribute('d', '') }}
    >
      <defs>
        <pattern id="sc-minor" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" className="sc-grid-minor" /></pattern>
        <pattern id="sc-major" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M100 0H0V100" fill="none" className="sc-grid-major" /></pattern>
      </defs>
      <rect x="0" y="0" width="1700" height="900" className="sc-paper" />
      <rect x="0" y="0" width="1700" height="900" fill="url(#sc-minor)" />
      <rect x="0" y="0" width="1700" height="900" fill="url(#sc-major)" />
      {!compact && <Ruler />}

      {/* Front and back */}
      {(['front', 'back'] as const).map((id, index) => {
        const { x, y } = sheetPieces[index].at
        const detail = draftDetail[id]
        return <g key={id} transform={'translate(' + x + ' ' + y + ')'}>
          <g className={pieceClass(index)} role="button" tabIndex={0} aria-pressed={index === selected}
            onClick={() => onSelect(index)} onKeyDown={(event) => keySelect(event, index)}
            onPointerEnter={() => setHover(index)} onPointerLeave={() => setHover(null)}>
            <path d={paths[id].cut} className="sc-cut" />
            {stitch && <path d={paths[id].seam} className="sc-seam" />}
            <path d={detail.notches + detail.grain} className="sc-mark" />
            <text x="0" y="590" textAnchor="middle" className="sc-label">{sheetPieces[index].label}</text>
            <text x="0" y="616" textAnchor="middle" className="sc-sub">{sheetPieces[index].cut.toUpperCase()} · SINGLE JERSEY</text>
          </g>
          {related[id] && <path d={related[id]} className="sc-join" />}
          {discrepancy && <g className="sc-verify">
            <path d="M250 280h20v400h-20zM-250 280h-20v400h20z" className="sc-tolerance" />
            <path d={'M260 280H' + (260 + e) + 'V680H260ZM-260 280H' + (-260 - e) + 'V680H-260Z'} className="sc-over" />
            <path d={toPath(id === 'front' ? frontSeam() : backSeam())} className="sc-target" />
          </g>}
          {dimensions && id === 'front' && <g className="sc-dim">
            <path d={'M' + (-260 - e) + ' 300H' + (260 + e) + 'M' + (-260 - e) + ' 288v24M' + (260 + e) + ' 288v24'} />
            <rect x="-62" y="279" width="124" height="34" rx="3" />
            <text x="0" y="302" textAnchor="middle">{discrepancy ? '530' : '520'} MM</text>
            <path d="M-310 6V680M-322 6H-100M-322 680H-262" />
            <text x="-318" y="350" textAnchor="middle" transform="rotate(-90 -318 350)">680</text>
          </g>}
        </g>
      })}

      {/* Sleeve pair */}
      {[0, 1].map((n) => {
        const { x, y } = sheetPieces[2].at
        return <g key={n} transform={'translate(' + x + ' ' + (y + n * 280) + ')' + (n ? ' scale(-1 1)' : '')}>
          <g className={pieceClass(2)} role={n ? undefined : 'button'} tabIndex={n ? -1 : 0} aria-pressed={n ? undefined : selected === 2}
            aria-hidden={n ? true : undefined}
            onClick={() => onSelect(2)} onKeyDown={(event) => keySelect(event, 2)}
            onPointerEnter={() => setHover(2)} onPointerLeave={() => setHover(null)}>
            <path d={toPath(sleeveCut)} className="sc-cut" />
            {stitch && <path d={sleeveSeamline} className="sc-seam" />}
            <path d={draftDetail.sleeve.notches + draftDetail.sleeve.grain} className="sc-mark" />
            <g transform={n ? 'scale(-1 1)' : undefined}>
              <text x="0" y="160" textAnchor="middle" className="sc-label">{n ? '03 SLEEVE · R' : '03 SLEEVE · L'}</text>
              <text x="0" y="186" textAnchor="middle" className="sc-sub">{n ? 'MIRROR OF L' : 'CUT 2 · PAIR'}</text>
            </g>
          </g>
          {related.sleeve && <path d={related.sleeve} className="sc-join" />}
          {dimensions && !n && <g className="sc-dim"><path d="M218 10V216M206 10h24M206 216h24" /><text x="236" y="120">210</text></g>}
        </g>
      })}

      {/* Rib neckband */}
      <g transform={'translate(' + sheetPieces[3].at.x + ' ' + sheetPieces[3].at.y + ')'}>
        <g className={pieceClass(3)} role="button" tabIndex={0} aria-pressed={selected === 3}
          onClick={() => onSelect(3)} onKeyDown={(event) => keySelect(event, 3)}
          onPointerEnter={() => setHover(3)} onPointerLeave={() => setHover(null)}>
          <path d={toPath(bandCut)} className="sc-cut" />
          {stitch && <path d={draftDetail.band.seam} className="sc-seam" />}
          <path d={draftDetail.band.fold} className="sc-fold" />
          <path d={draftDetail.band.notches + draftDetail.band.grain} className="sc-mark" />
          <text x="-186" y="-38" className="sc-label">04 NECKBAND</text>
          <text x="186" y="-38" textAnchor="end" className="sc-sub">CUT 1 · RIB · FOLD</text>
        </g>
        {related.band && <path d={related.band} className="sc-join" />}
      </g>

      {/* Title block */}
      <g className="sc-title" transform="translate(1262 736)" aria-hidden={compact ? true : undefined}>
        <rect width="420" height="150" />
        <path d="M0 50H420M0 100H420M210 50V150" />
        <text x="14" y="22" className="sc-k">PATTERN SHEET</text>
        <text x="14" y="42" className="sc-v">Adult crew-neck knit tee</text>
        <text x="14" y="72" className="sc-k">UNITS</text>
        <text x="14" y="91" className="sc-v">mm · allowance incl.</text>
        <text x="224" y="72" className="sc-k">PIECES</text>
        <text x="224" y="91" className="sc-v">4 components · 5 cuts</text>
        <text x="14" y="122" className="sc-k">STATUS</text>
        <text x="14" y="141" className={'sc-v ' + (discrepancy ? 'sc-hold' : 'sc-ok')}>{discrepancy ? 'HOLD · not released' : 'To patternmaker'}</text>
        <text x="224" y="122" className="sc-k">SOURCE</text>
        <text x="224" y="141" className="sc-v">Prepared, not generated</text>
      </g>
      {discrepancy && !compact && <g className="sc-legend" transform="translate(20 860)">
        <text className="sc-k">GREEN DASHED = TARGET 520 · RED = EXPORT 530 · DEVIATION DRAWN ×{EXAGGERATE}</text>
      </g>}

      <path ref={crossX} className="sc-cross" />
      <path ref={crossY} className="sc-cross" />
    </svg>
    <div className="sc-status" aria-hidden="true">
      <span ref={readout}>X — · Y — mm</span>
      <span>{compact ? 'Framed on ' + sheetPieces[selected].label.slice(3).toLowerCase() : 'Drawn to proportion · 100 mm grid'}</span>
      <span className="sc-join-key">Joined seams</span>
    </div>
  </div>
}
