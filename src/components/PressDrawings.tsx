import { useId } from 'react'
import { studioPieces } from './garmentAssets'

export const familyDrawings = {
  tee: {
    label: 'Knit tops',
    outline: 'M24 24 41 17Q50 29 59 17L76 24 94 43 82 57 73 49 75 92H25L27 49 18 57 6 43Z',
    seams: 'M38 19Q50 36 62 19M24 24Q33 36 27 49M76 24Q67 36 73 49M26 85H74M9 40l13 13m69-13L78 53',
    pieces: [
      ['Torso', 'M8 22 24 13Q34 30 44 13L60 22Q54 46 68 52L71 93H0L3 52Q18 43 8 22Z'],
      ['Set-in sleeve', 'M2 58C16 52 25 19 43 20S67 48 80 58L71 78H11Z'],
      ['Rib neckband', 'M9 43H80V61H9Z'],
    ],
  },
  trousers: {
    label: 'Trousers',
    outline: 'M25 9H75L79 48 89 94H62L50 48 38 94H11L21 48Z',
    seams: 'M24 19H76M49 20v25q10 0 10-12V20M31 19l-9 17m47-17 9 17M13 87h27m20 0h27M29 55l-9 30m51-30 9 30',
    pieces: [
      ['Leg panel', 'M14 12H52L62 36 50 52 60 94H18L10 47Z'],
      ['Fly', 'M23 23h37v35q-4 19-37 20Z'],
      ['Waistband', 'M4 43Q46 48 86 42V59Q46 67 4 61Z'],
    ],
  },
  shirt: {
    label: 'Woven shirts',
    outline: 'M24 21 41 15 50 19 59 15 76 21 91 82 77 87 68 52 71 93Q50 101 29 93L32 52 23 87 9 82Z',
    seams: 'M41 15 39 27 50 19 61 27 59 15M48 23v73m5-71v69M24 21q13 11 8 31m44-31Q63 32 68 52M11 75l14 5m64-5-14 5M55 39h10v12H55Z',
    pieces: [
      ['Body panel', 'M8 21 32 11 48 32H61L65 88Q44 103 5 89L11 61Q24 44 8 21Z'],
      ['Collar', 'M7 40Q43 53 80 39L84 57 66 70 43 55 20 70 3 56Z'],
      ['Cuff', 'M8 41H76V63H8Z'],
    ],
  },
  intimates: {
    label: 'Intimates',
    outline: 'M10 28Q50 36 90 28L83 56Q68 57 59 83H41Q32 57 17 56Z',
    seams: 'M11 36Q50 45 89 36M20 51Q39 57 47 83m33-32Q61 57 53 83M39 54q11 7 22 0',
    pieces: [
      ['Body panel', 'M4 29Q46 38 87 29L77 54Q58 61 53 82H37Q31 61 15 54Z'],
      ['Gusset', 'M28 23Q44 31 60 23L68 51 61 77Q43 70 26 77L20 51Z'],
      ['Elastic', 'M6 43Q44 50 83 43V55Q44 65 6 55Z'],
    ],
  },
} as const

export type Family = keyof typeof familyDrawings

export function FlatInk({ back = false }: { back?: boolean }) {
  const { body, collarOuter, collarRib, armholes, hemTwin, cuffs, centerAxis } = studioPieces.heroFlat
  return <>
    <path className="plate-outline" d={back ? 'M140 52 198 30Q240 55 282 30L340 52 404 114 360 156 328 130 334 334Q240 341 146 334L152 130 120 156 76 114Z' : body} />
    <path className="plate-accent" d={back ? 'M192 33Q240 66 288 33' : collarOuter + collarRib} />
    <path className="plate-seam" d={armholes + hemTwin + cuffs + centerAxis} />
  </>
}

export type Piece = 'front' | 'back' | 'sleeve' | 'band'

export function PieceInk({ piece }: { piece: Piece }) {
  const paths = studioPieces[piece]
  return <>
    <path className="plate-outline" d={paths.cut} />
    <path className="plate-seam" d={paths.seam} />
    <path className="plate-accent" d={paths.details} />
    <path className="plate-grain" d={paths.grain} />
  </>
}

export function SmallFlat({ family }: { family: Family }) {
  const { outline, seams } = familyDrawings[family]
  return <svg viewBox="0 0 100 104" aria-hidden="true">
    <path className="plate-outline" d={outline} />
    <path className="plate-seam" d={seams} />
  </svg>
}

export function PremierePlate({ closing = false }: { closing?: boolean }) {
  const hatch = useId()
  return (
    <figure className={'premiere-plate' + (closing ? ' premiere-plate--closing' : '')}>
      <div className="plate-heading"><span>{closing ? 'ENGINEERING INTENT' : 'TECHNICAL PLATE / 01'}</span><span>CREW-NECK KNIT TEE</span></div>
      <svg className="premiere-art" viewBox="0 0 600 435" role="img" aria-label="Technical illustration of a crew-neck tee with seam lines, dimension guides and a ghosted back view.">
        <defs>
          <pattern id={hatch} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)"><path d="M0 2H7" stroke="#879b9d" strokeOpacity=".19" /></pattern>
        </defs>
        <path className="plate-guide" d="M34 34h20m-20 0v20m532-20h-20m20 0v20M34 389h20m-20 0v-20m532 20h-20m20 0v-20M34 215h532M304 34v355" />
        <circle className="plate-orbit" cx="310" cy="213" r="178" />
        <circle className="plate-orbit faint" cx="310" cy="213" r="194" />
        <g className="premiere-back" transform="translate(111 32) scale(1.03)"><FlatInk back /></g>
        {closing && <g className="closing-fragments">
          <g transform="translate(207 87) scale(.96)"><g className="closing-fragment closing-fragment-front"><PieceInk piece="front" /></g></g>
          <g transform="translate(259 82) scale(.93)"><g className="closing-fragment closing-fragment-back"><PieceInk piece="back" /></g></g>
          <g transform="translate(94 106) scale(.66)"><g className="closing-fragment closing-fragment-sleeve"><PieceInk piece="sleeve" /></g></g>
          <g transform="translate(262 63) scale(.47)"><g className="closing-fragment closing-fragment-band"><PieceInk piece="band" /></g></g>
        </g>}
        <g className="premiere-front" transform="translate(53 27) scale(1.03)">
          <FlatInk />
          <path d={studioPieces.heroFlat.body} fill={'url(#' + hatch + ')'} />
          <path className="plate-trace" d={studioPieces.heroFlat.body} pathLength="1" />
          <path className="plate-accent" d="M146 332v23m188-23v23m-188-7h188m-188 0 7-4m-7 4 7 4m181-4-7-4m7 4-7 4" />
          <rect className="plate-label-backing" x="211" y="340" width="58" height="16" />
          <text x="240" y="351" textAnchor="middle" className="plate-label copper">520 MM</text>
        </g>
        <path className="plate-accent" d="M300 84h104l20-24h126m-81 103h81M394 279h42l20 18h94" />
        <circle className="plate-node" cx="300" cy="84" r="3" />
        <circle className="plate-node" cx="469" cy="163" r="3" />
        <circle className="plate-node" cx="394" cy="279" r="3" />
        <text className="plate-label" x="549" y="53" textAnchor="end">04 / RIB NECK</text>
        <text className="plate-label" x="549" y="156" textAnchor="end">03 / SLEEVE</text>
        <text className="plate-label" x="549" y="290" textAnchor="end">01 / FRONT</text>
        <text className="plate-label muted" x="34" y="414">FINISHED CHEST WIDTH · MEASURED FLAT</text>
        <text className="plate-label muted" x="566" y="414" textAnchor="end">SCHEMATIC</text>
        <g className="mobile-plate-pins">
          <text x="549" y="48" textAnchor="end">04</text>
          <text x="549" y="150" textAnchor="end">03</text>
          <text x="549" y="285" textAnchor="end">01</text>
        </g>
      </svg>
      <figcaption className="mobile-plate-key">
        <strong>520 mm finished chest</strong>
        <span>01 Front · 03 Sleeve · 04 Rib neck</span>
      </figcaption>
      {!closing && <div className="family-strip" aria-label="Initial garment and expansion concepts">
        {(Object.keys(familyDrawings) as Family[]).map((family) =>
          <div key={family}><SmallFlat family={family} /><span>{familyDrawings[family].label}</span></div>,
        )}
      </div>}
    </figure>
  )
}
