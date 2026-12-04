import { useId } from 'react'
import { chestReview, pieceDetails } from '../examples'
import { studioPieces } from './garmentAssets'

const frontFlat = studioPieces.heroFlat
const backFlat = {
  ...frontFlat,
  body: 'M140 52 198 30Q240 55 282 30L340 52 404 114 360 156 328 130 334 334Q240 341 146 334L152 130 120 156 76 114Z',
  collarOuter: 'M192 33Q240 70 288 33',
  collarRib: 'M208 37v8m16-3v9m16-8v10m16-11v9m16-14v8',
  centerAxis: 'M240 62V328',
}

export function FlatDrawing({ back = false, measure }: { back?: boolean; measure?: 'target' | 'export' }) {
  const weave = useId()
  const flat = back ? backFlat : frontFlat
  return (
    <svg viewBox="64 18 352 342" aria-hidden="true" className="flat-figure">
      <defs>
        <pattern id={weave} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(27)">
          <path d="M0 1H5" className="flat-weave" />
        </pattern>
      </defs>
      <path d={flat.body} className="flat-body" />
      <path d={flat.body} fill={'url(#' + weave + ')'} />
      <path d={flat.collarOuter} className="flat-collar" />
      <path d={flat.collarRib} className="flat-rib" />
      <path d={flat.armholes + flat.hemTwin + flat.cuffs} className="flat-seams" />
      <path d={flat.centerAxis} className="flat-axis" />
      {measure && (
        <g className="chest-mark" data-measure={measure}>
          <path d="M151 150v36m178-36v36M151 168h178m-170-5-8 5 8 5m162-10 8 5-8 5" />
          <circle cx="151" cy="168" r="3.5" />
          <circle cx="329" cy="168" r="3.5" />
          <rect x="188" y="151" width="104" height="34" rx="2" />
          <text x="240" y="173" textAnchor="middle">{measure === 'target' ? chestReview.target : chestReview.measured}</text>
        </g>
      )}
    </svg>
  )
}

export function PairedFlats({ missing = false }: { missing?: boolean }) {
  return (
    <div className={missing ? 'paired-flats missing-flats' : 'paired-flats'} role="img"
      aria-label={missing ? 'Front technical drawing supplied. Back technical drawing missing.' : 'Paired front and back technical flats of the same short-sleeve crew-neck T-shirt.'}>
      <figure className="front-view">
        <FlatDrawing measure={missing ? undefined : 'target'} />
        <figcaption>Front flat{missing && ' · supplied'}</figcaption>
      </figure>
      <figure className="back-view">
        {missing ? <div className="back-placeholder"><span>View needed</span></div> : <FlatDrawing back />}
        <figcaption>Back flat{missing && ' · missing'}</figcaption>
      </figure>
    </div>
  )
}

const geometries = [studioPieces.front, studioPieces.back, studioPieces.sleeve, studioPieces.band]
const frames = ['-4 1 202 309', '-4 1 204 309', '-4 1 190 142', '-4 -4 179 43']

export function CuttingPieces({ selected }: { selected: number }) {
  return (
    <div className="cutting-layout" role="img" aria-label={`Schematic cutting pieces: front, back, two mirrored sleeves, and rib neckband. ${pieceDetails[selected].label} highlighted.`}>
      {pieceDetails.map(({ id, label }, index) => {
        const paths = geometries[index]
        const outline = (
          <>
            <path d={paths.cut} className="piece-cut" />
            <path d={paths.seam} className="piece-sew" />
            <path d={paths.details} className="piece-notch" />
            <path d={paths.grain} className="piece-grain" />
          </>
        )
        return (
          <figure className="pattern-piece" data-piece={id} data-highlighted={index === selected} key={id}>
            <div className="piece-drawing">
              <svg viewBox={frames[index]} aria-hidden="true">{outline}</svg>
              {index === 2 && <svg className="mirrored-sleeve" viewBox={frames[index]} aria-hidden="true">{outline}</svg>}
            </div>
            <figcaption><span>{id}</span> {label}</figcaption>
          </figure>
        )
      })}
    </div>
  )
}
