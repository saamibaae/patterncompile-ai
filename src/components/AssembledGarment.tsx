import { useId } from 'react'
import { studioPieces } from './garmentAssets'
import type { Piece } from './PressDrawings'

const { armholes, collarOuter, collarRib, hemTwin, cuffs } = studioPieces.heroFlat

// Matched drawing commands for the five presentation pieces. The assembled and
// drafted coordinates are authored endpoints, independent of the sample spec.
const sleeve = {
  cloth: 'M76 114C96 94 118 69 140 52C158 70 165 98 152 130L120 156Q98 135 76 114Z',
  paper: 'M0 84C30 73 53 7 88 5C124 4 147 65 182 83L166 134Q92 141 19 133Z',
}

export const sewnPieces = [
  {
    id: 'back', piece: 'back', origin: [240, 180], draftCenter: [98, 150],
    cloth: 'M140 52L198 30Q240 55 282 30L340 52C322 70 315 98 328 130L334 334Q240 341 146 334L152 130C165 98 158 70 140 52Z',
    paper: 'M30 19L63 6Q98 24 131 6L164 19C153 50 159 72 188 93L196 299Q98 306 0 299L8 93C37 72 42 50 30 19Z',
  },
  {
    id: 'left', piece: 'sleeve', origin: [117, 104], draftCenter: [91, 70],
    cloth: sleeve.cloth, paper: sleeve.paper,
  },
  {
    id: 'right', piece: 'sleeve', origin: [117, 104], draftCenter: [91, 70],
    cloth: sleeve.cloth, paper: sleeve.paper,
  },
  {
    id: 'front', piece: 'front', origin: [240, 180], draftCenter: [97, 150],
    cloth: 'M140 52L198 30C214 66 266 66 282 30L340 52C322 70 315 98 328 130L334 334Q240 341 146 334L152 130C165 98 158 70 140 52Z',
    paper: 'M31 19L65 6C77 41 114 41 127 6L161 19C150 46 158 70 185 92L194 299Q97 306 0 299L9 92C36 70 43 46 31 19Z',
  },
  {
    id: 'band', piece: 'band', origin: [240, 52], draftCenter: [85, 17],
    cloth: 'M198 30C214 66 266 66 282 30L291 34C272 81 208 81 189 34Z',
    paper: 'M0 0C57 0 114 0 171 0L171 35C114 35 57 35 0 35Z',
  },
] as const satisfies readonly {
  id: string; piece: Piece; origin: readonly [number, number]; draftCenter: readonly [number, number]; cloth: string; paper: string
}[]

export function GarmentMaterials({ id }: { id: string }) {
  return <defs>
    <linearGradient id={id + '-jersey'} x1="0" y1=".05" x2=".95" y2=".82">
      <stop stopColor="#222d27" /><stop offset=".21" stopColor="#889583" /><stop offset=".38" stopColor="#526c5e" />
      <stop offset=".58" stopColor="#344c3e" /><stop offset=".75" stopColor="#243b30" /><stop offset="1" stopColor="#14291e" />
    </linearGradient>
    <linearGradient id={id + '-sleeve'} x1=".14" x2=".83" y1=".15" y2=".8">
      <stop stopColor="#304237" /><stop offset=".43" stopColor="#768d79" /><stop offset=".63" stopColor="#476553" /><stop offset="1" stopColor="#182b21" />
    </linearGradient>
    <linearGradient id={id + '-rib'} x1="0" y1="0" x2="0" y2="1">
      <stop stopColor="#14271e" /><stop offset=".63" stopColor="#446553" /><stop offset="1" stopColor="#9c9e79" />
    </linearGradient>
    <linearGradient id={id + '-fold'} x1="0" y1=".23" x2="1" y2=".7">
      <stop stopColor="#13271d" stopOpacity="0" /><stop offset=".25" stopColor="#10261a" stopOpacity=".83" />
      <stop offset=".51" stopColor="#a9b298" stopOpacity=".46" /><stop offset=".8" stopColor="#233c2e" stopOpacity=".11" /><stop offset="1" stopColor="#193024" stopOpacity="0" />
    </linearGradient>
    <pattern id={id + '-knit'} width="2.75" height="3.7" patternUnits="userSpaceOnUse">
      <path d="M.35-.2Q.35 1.5 1.42 3.05Q2.55 1.55 2.55-.2M1.42 3.05v.7" fill="none" stroke="#e0dfb8" strokeOpacity=".33" strokeWidth=".34" />
      <path d="M.7 0l.72 2.15L2.1 0" fill="none" stroke="#101b13" strokeOpacity=".55" strokeWidth=".35" />
    </pattern>
  </defs>
}

export function GarmentShell({ outlined = false }: { outlined?: boolean }) {
  const id = useId()
  return <g className={outlined ? 'assembled-garment assembled-outline' : 'assembled-garment'}>
    <GarmentMaterials id={id} />
    {sewnPieces.filter(({ id }) => id !== 'back').map(({ id: part, cloth }) =>
      <g key={part} transform={part === 'right' ? 'translate(480 0) scale(-1 1)' : undefined}>
        <path d={cloth} className="assembled-panel" fill={outlined ? 'none' : 'url(#' + id + (part === 'band' ? '-rib' : part === 'front' ? '-jersey' : '-sleeve') + ')'} />
        {!outlined && <path d={cloth} fill={'url(#' + id + '-knit)'} opacity=".67" />}
      </g>,
    )}
    {!outlined && <g fill={'url(#' + id + '-fold)'}>
      <path d="M173 72Q199 93 183 157T167 315Q172 320 180 317Q181 248 199 172T187 79Z" />
      <path d="M238 78Q236 149 221 206Q209 259 232 326H255Q229 262 242 213T254 75Z" />
      <path d="M316 93Q304 147 309 201T311 316L325 315Q331 273 317 194T324 112Z" />
      <path d="M88 114Q118 97 140 63Q138 96 99 124ZM386 116Q362 98 342 65Q346 107 376 130Z" />
    </g>}
    <path className="assembled-stitch" d={armholes + collarOuter + collarRib + hemTwin + cuffs} />
    <path className="assembled-perimeter" pathLength="1" d={studioPieces.heroFlat.body} />
  </g>
}
