import { useId } from 'react'
import type { SketchKind } from './examples'

const sketches: Record<SketchKind, string> = {
  tee: 'M49 28 75 18Q96 40 117 18L144 28 171 53 153 75 135 63 137 147Q96 152 55 147L57 63 39 75 21 53Z',
  long: 'M48 29 76 18 96 47 117 18 144 29 174 130 151 138 135 74 138 147 54 147 57 74 40 138 16 130Z',
  drape: 'M67 18Q82 19 107 47L132 61 118 86Q117 106 153 146L45 151Q61 118 67 92L55 58Z',
}

export function Sketch({ kind, decorative = false }: { kind: SketchKind; decorative?: boolean }) {
  return (
    <svg viewBox="0 0 192 168" className="sketch" role={decorative ? undefined : 'img'} aria-hidden={decorative || undefined} aria-label={decorative ? undefined : 'Illustrative garment sketch'}>
      <path d={sketches[kind]} className="sketch-shape" />
      {kind === 'tee' && <path d="M72 20Q96 53 120 20M55 138Q96 143 137 138M28 50 44 69M164 50 148 69" />}
      {kind === 'long' && <path d="M74 22 96 52 119 22M55 138H137M19 122 42 130M149 130 172 122" />}
      {kind === 'drape' && <path d="M59 50Q99 61 118 86M61 115Q103 111 139 133M54 140Q104 145 145 137" />}
      <path d="M96 55V134" className="sketch-axis" />
    </svg>
  )
}

const shortPieces = [
  'M88 59 117 45Q131 82 153 45L184 58Q173 90 201 113L208 238H68L74 113Q101 92 88 59Z',
  'M251 58 281 45Q299 60 318 45L350 58Q337 87 368 111L375 238H231L238 111Q266 88 251 58Z',
  'M415 95Q456 19 507 90L527 135 407 141Z',
  'M414 197 527 188 529 212 416 220Z',
]

const longPieces = [
  'M88 59 117 45 136 85 153 45 184 58Q173 90 201 113L208 238H68L74 113Q101 92 88 59Z',
  shortPieces[1],
  'M417 96Q456 19 506 91L495 190 439 190Z',
  'M420 208 529 208 529 229 420 229Z',
]

const shortMarkerSleeves = 'M401 95Q420 39 455 53L476 99 404 113ZM470 109Q491 57 526 69L543 113 474 124Z'
const longMarkerSleeves = 'M408 80Q433 35 457 75L454 199 419 199ZM468 80Q493 34 520 75L515 199 480 199Z'

export function PatternBoard({ kind = 'tee', labels, selected, marker = false }: {
  kind?: SketchKind
  labels: readonly string[]
  selected?: number
  marker?: boolean
}) {
  const id = useId()
  const paths = marker
    ? kind === 'long'
      ? [longPieces[0], longPieces[1], longMarkerSleeves, longPieces[3]]
      : [shortPieces[0], shortPieces[1], shortMarkerSleeves, 'M412 187H529V213H412Z']
    : kind === 'long' ? longPieces : shortPieces
  return (
    <svg className="pattern-board" viewBox="0 0 590 282" role="img" aria-label={marker ? 'Illustrative fabric marker with fixed pattern placements' : 'Illustrative pattern drawing with front, back, sleeve and neck piece'}>
      <defs>
        <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0H0V16" fill="none" stroke="currentColor" strokeOpacity=".14" />
        </pattern>
      </defs>
      <rect width="590" height="282" fill={'url(#' + id + ')'} />
      {marker && (
        <g>
          <rect x="31" y="24" width="529" height="235" rx="4" className="marker-edge" />
          <text x="410" y="268" className="marker-label">USABLE FABRIC WIDTH</text>
        </g>
      )}
      <path d="M46 31V250H547M41 59h5m-5 40h5m-5 40h5m-5 40h5m-5 40h5M80 250v5m80-5v5m80-5v5m80-5v5m80-5v5m80-5v5" className="board-axis" />
      {paths.map((path, index) => (
        <g key={path} className={selected === index ? 'piece piece-active' : 'piece'}>
          <path d={path} />
        </g>
      ))}
      <path d="M133 104v103m-5-96 5-7 5 7m-10 88 5 8 5-8M300 104v103m-5-96 5-7 5 7m-10 88 5 8 5-8M66 224h143m22 0h144" className="grain" />
      {!marker && <path d="M456 79l26 38m-26-30v-8h8m10 38h8v-8" className="grain" />}
      <g className="board-labels">
        <text x="138" y="180">{labels[0]}</text><text x="306" y="180">{labels[1]}</text>
        <text x="467" y={marker && kind === 'long' ? 40 : 147}>{labels[2]}</text><text x="471" y="244">{labels[3]}</text>
        <text x="46" y="270">ILLUSTRATIVE · NOT TO SCALE</text>
      </g>
    </svg>
  )
}
