import { useId } from 'react'
import { GarmentMaterials, sewnPieces } from './AssembledGarment'
import { FlatInk } from './PressDrawings'
import { studioPieces } from './garmentAssets'

export const clamp = (value: number) => Math.min(1, Math.max(0, value))
const between = (p: number, a: number, b: number) => clamp((p - a) / (b - a))
const ease = (t: number) => t * t * (3 - 2 * t)
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const fade = (p: number, a: number, b: number) => ease(between(p, a, b))
const pulse = (p: number, a: number, b: number, c: number, d: number) => fade(p, a, b) * (1 - fade(p, c, d))
const round = (value: number) => Math.round(value * 100) / 100
const coordinate = /-?\d+(?:\.\d+)?/g

// Coordinates for the camera-facing garment, the paired flat plate and the
// drafting table. The flight values describe an arc in the presentation only.
const flights = {
  back:  { assembled: [483, 217], flat: [586, 241], table: [659, 239], arc: [26, -35], start: .412, end: .652, roll: 21, flatScale: 1, tableScale: .95 },
  left:  { assembled: [267, 161], flat: [120, 165], table: [412, 126], arc: [3, -59], start: .447, end: .650, roll: -45, flatScale: 1, tableScale: .78 },
  right: { assembled: [547, 161], flat: [366, 165], table: [412, 306], arc: [59, 12], start: .467, end: .688, roll: 48, flatScale: 1, tableScale: .78 },
  front: { assembled: [407, 248], flat: [243, 241], table: [157, 239], arc: [-16, 13], start: .408, end: .624, roll: -21, flatScale: 1, tableScale: .95 },
  band:  { assembled: [407, 102], flat: [243, 113], table: [412, 411], arc: [104, -33], start: .471, end: .708, roll: 48, flatScale: 1, tableScale: .82 },
}

const portraitFlights = {
  back:  { assembled: [372, 252], flat: [453, 224], table: [466, 193], arc: [13, -11], flatScale: .83, tableScale: 1.14 },
  left:  { assembled: [156.78, 198.36], flat: [64.91, 160.92], table: [168, 435], arc: [158, -38], flatScale: .83, tableScale: 1.02 },
  right: { assembled: [437.22, 198.36], flat: [269.09, 160.92], table: [452, 435], arc: [26, 14], flatScale: .83, tableScale: 1.02 },
  front: { assembled: [297, 285], flat: [167, 224], table: [154, 193], arc: [-19, 25], flatScale: .83, tableScale: 1.14 },
  band:  { assembled: [297, 139.08], flat: [167, 117.76], table: [310, 535], arc: [75, -15], flatScale: .83, tableScale: .85 },
}

const art = sewnPieces.map(({ id, piece, cloth, paper, origin, draftCenter }) => {
  const from = [...cloth.matchAll(coordinate)].map(([n], i) => Number(n) - origin[i % 2])
  const to = [...paper.matchAll(coordinate)].map(([n], i) => Number(n) - draftCenter[i % 2])
  return { id, piece, template: cloth, from, to, draftCenter, ...flights[id] }
})

function pose(part: typeof art[number], progress: number, portrait = false) {
  const { id, from, roll, start, end } = part
  const { assembled, flat, table, arc, flatScale, tableScale } = portrait ? portraitFlights[id] : part
  const scan = fade(progress, .005, .155)
  const flight = fade(progress, start, end)
  const lift = Math.sin(Math.PI * flight)
  const x = mix(mix(assembled[0], flat[0], scan), table[0], flight) + arc[0] * lift
  const y = mix(mix(assembled[1], flat[1], scan), table[1], flight) + arc[1] * lift
  const scale = mix(mix(id === 'back' ? 1.08 : 1.14, flatScale, scan), tableScale, flight)
  const facing = (id === 'right' ? -1 : 1) * scale * (1 - .38 * lift)
  const tilt = scale * (1 + .12 * lift)
  let i = 0
  const path = part.template.replace(coordinate, () => {
    const value = round(mix(from[i], part.to[i], flight))
    i += 1
    return String(value)
  })
  return {
    path,
    transform: 'translate(' + round(x) + ' ' + round(y) + ') rotate(' + round(roll * lift) + ') skewX(' + round(lift * roll * .38) + ') scale(' + round(facing) + ' ' + round(tilt) + ')',
    lift: round(lift),
  }
}

const labels = [
  [92, 416, '01 FRONT'], [542, 416, '02 BACK'], [455, 83, '03 LEFT SLEEVE'],
  [362, 378, '03 RIGHT SLEEVE'], [497, 437, '04 RIB NECKBAND'],
] as const

export function bindGarment(panel: HTMLElement) {
  const illustration = panel.querySelector('.compiler-illustration')
  const media = window.matchMedia('(max-width: 42rem) and (min-height: 710px)')
  let portrait: boolean | undefined
  const parts = art.map(part => {
    const group = panel.querySelector<SVGGElement>('[data-cut="' + part.id + '"]')
    return { part, group, path: group?.querySelector('path[data-outline]') }
  })
  return (p: number) => {
    if (portrait !== media.matches) {
      portrait = media.matches
      panel.dataset.layout = portrait ? 'portrait' : 'landscape'
      illustration?.setAttribute('viewBox', portrait ? '0 0 620 590' : '0 0 820 470')
    }
    const values = {
      progress: p,
      'cloth-light': 1 - fade(p, .018, .158),
      'flat-seams': fade(p, .05, .15) * (1 - fade(p, .412, .493)),
      'flat-notes': pulse(p, .077, .166, .373, .436),
      'back-sleeves': 1 - fade(p, .404, .473),
      'scan-light': pulse(p, .012, .046, .108, .164),
      'scan-x': mix(portrait ? 82 : 180, portrait ? 574 : 660, between(p, .012, .165)) + 'px',
      'draft-paper': fade(p, .45, .683),
      'seam-detail': fade(p, .577, .716),
      'cues': pulse(p, .153, .20, .248, .30),
      'confirmed': pulse(p, .273, .322, .395, .466),
      'exploded': fade(p, .662, .712),
      'exported': pulse(p, .707, .754, .809, .858),
      'checked': fade(p, .83, .945),
      'inspection-sweep': between(p, .83, .977),
    }
    for (const [name, value] of Object.entries(values)) panel.style.setProperty('--' + name, String(value))
    for (const { part, group, path } of parts) {
      const frame = pose(part, p, portrait)
      group?.setAttribute('transform', frame.transform)
      group?.style.setProperty('--lift', String(frame.lift))
      path?.setAttribute('d', frame.path)
    }
  }
}

function PortraitGround({ grid }: { grid: string }) {
  return <g className="compiler-portrait-mark">
    <rect className="compiler-paper" x="18" y="20" width="584" height="554" rx="2" />
    <rect className="compiler-grid" x="18" y="20" width="584" height="554" fill={grid} />
    <path className="compiler-register" d="M18 41V20h21m542 0h21v21M18 553v21h21m542 0h21v-21M310 20v554M18 380h584" />
    <g transform="translate(253.8 74.6) scale(.83)" className="compiler-back-flats"><FlatInk back /></g>
  </g>
}

function PortraitMarks({ scan }: { scan: string }) {
  return <g className="compiler-portrait-mark">
    <path className="compiler-stitches" d="M90 336q77 6 155 0m132 0q77 6 155 0M42 184l32 32m220-32-32 32" />
    <g className="compiler-flat-notes">
      <text x="167" y="398" textAnchor="middle">FRONT FLAT</text>
      <text x="453" y="398" textAnchor="middle">BACK FLAT</text>
    </g>
    <g className="compiler-cues">
      <path className="compiler-cue-ink" d="M84 118Q99 144 94 182L67 204 31 169ZM129 99Q165 149 204 99M94 182 89 350Q166 358 245 350L241 182" />
      <path className="compiler-cue-line" d="M58 177H22m182-73 43-25h50m-59 273h59" />
    </g>
    <g className="compiler-confirmed">
      <path className="plate-dimension" d="M88 226v46m158-46v46m-158-23h158m-158 0 10-6m-10 6 10 6m148-6-10-6m10 6-10 6" />
      <rect className="plate-label-backing" x="117" y="230" width="100" height="38" />
      <text x="167" y="256" textAnchor="middle">520 MM</text>
    </g>
    <g className="compiler-scan-light">
      <rect x="-121" y="21" width="125" height="552" fill={scan} />
      <path d="M0 21v552" fill="none" stroke="#ffd0a4" strokeWidth="2" />
    </g>
    <g className="compiler-pattern-labels">
      <text x="154" y="315" textAnchor="middle">01 FRONT</text>
      <text x="466" y="315" textAnchor="middle">02 BACK</text>
      <text x="168" y="518" textAnchor="middle">03 LEFT</text>
      <text x="452" y="518" textAnchor="middle">03 RIGHT</text>
      <text x="310" y="570" textAnchor="middle">04 NECKBAND</text>
    </g>
    <g className="compiler-exported">
      <path className="compiler-export-trim" d="M27 50V28h23m520 0h23v22M27 545v22h23m520 0h23v-22M310 28v539" />
      <rect className="compiler-caption-chip" x="127" y="29" width="366" height="34" rx="2" />
      <text x="310" y="53" textAnchor="middle">JSON / SVG / TILED PDF</text>
    </g>
    <g className="compiler-checked">
      <g className="compiler-readback"><path d="M29 44H591" className="compiler-inspection-ink" /></g>
      <path className="compiler-inspection-ink" d="M48 217h212m-212-13v26m212-26v26M360 217h212m-212-13v26m212-26v26" />
      <circle className="compiler-inspection-pin" cx="48" cy="217" r="4" /><circle className="compiler-inspection-pin" cx="260" cy="217" r="4" />
      <circle className="compiler-inspection-pin" cx="360" cy="217" r="4" /><circle className="compiler-inspection-pin" cx="572" cy="217" r="4" />
      <rect className="compiler-caption-chip" x="167" y="29" width="286" height="34" rx="2" />
      <text x="310" y="53" textAnchor="middle">INDEPENDENT READBACK</text>
    </g>
  </g>
}

export function CompilerDrawing() {
  const id = useId()
  return <svg className="compiler-illustration" viewBox="0 0 820 470" aria-hidden="true">
    <GarmentMaterials id={id} />
    <defs>
      <pattern id={id + '-grid'} width="25" height="25" patternUnits="userSpaceOnUse">
        <path d="M25 0H0V25M11 12.5h3m-1.5-1.5v3" fill="none" stroke="currentColor" strokeOpacity=".25" />
      </pattern>
      <linearGradient id={id + '-scan'}>
        <stop stopColor="#f3d2a5" stopOpacity="0" /><stop offset=".86" stopColor="#f3d2a5" stopOpacity=".4" /><stop offset="1" stopColor="#f3d2a5" stopOpacity="0" />
      </linearGradient>
    </defs>
    <g className="compiler-landscape-mark">
      <rect className="compiler-paper" x="30" y="21" width="760" height="424" rx="2" />
      <rect className="compiler-grid" x="30" y="21" width="760" height="424" fill={'url(#' + id + '-grid)'} />
      <path className="compiler-register" d="M30 49V21h28m704 0h28v28M30 417v28h28m704 0h28v-28M410 21v424M30 237h760" />
      <g transform="translate(346 60)" className="compiler-back-flats">
          <FlatInk back />
      </g>
    </g>
    <PortraitGround grid={'url(#' + id + '-grid)'} />
    {art.map(part => {
      const { id: name, piece, draftCenter: [x, y] } = part
      const paths = studioPieces[piece]
      const key = id + '-' + name
      const initial = pose(part, 0)
      const color = name === 'band' ? '-rib' : piece === 'sleeve' ? '-sleeve' : '-jersey'
      return <g key={name} data-cut={name} transform={initial.transform}>
          <defs><path id={key} data-outline="" d={initial.path} /></defs>
          <use href={'#' + key} className="compiler-cast-shadow" />
          <use href={'#' + key} className="compiler-face" />
          <use href={'#' + key} className="compiler-cloth" fill={'url(#' + id + color + ')'} />
          <use href={'#' + key} className="compiler-knit" fill={'url(#' + id + '-knit)'} />
          <use href={'#' + key} className="compiler-edge" />
          <g className="compiler-drafted-ink" transform={'translate(' + -x + ' ' + -y + ')'}>
            <path className="compiler-seam" d={paths.seam} />
            <path className="compiler-notch" d={paths.details} />
            <path className="compiler-grain" d={paths.grain} />
          </g>
      </g>
    })}
    <g className="compiler-landscape-mark">
      <path className="compiler-stitches" d="M155 296Q243 303 332 296m-177 6q88 7 177 0m-232-151 44 42m242-42-44 42M497 296q89 7 178 0" />
      <g className="compiler-flat-notes">
        <text className="plate-label" x="243" y="425" textAnchor="middle">FRONT TECHNICAL FLAT</text>
        <text className="plate-label" x="586" y="425" textAnchor="middle">BACK TECHNICAL FLAT</text>
      </g>
      <g className="compiler-cues">
        <path className="compiler-cue-ink" d="M142 108Q167 133 155 190L120 216 76 174ZM189 91Q244 153 297 91M155 190L149 395Q244 403 337 395L331 190" />
        <path className="compiler-cue-line" d="M120 164H51m244-49h99m-61 272h70" />
        <text className="plate-label copper" x="48" y="150">SLEEVE</text>
        <text className="plate-label copper" x="400" y="119">RIB NECK</text>
        <text className="plate-label copper" x="408" y="391">HEM</text>
      </g>
      <g className="compiler-confirmed">
        <path className="plate-dimension" d="M154 226v48m178-48v48m-178-24h178m-178 0 8-5m-8 5 8 5m170-5-8-5m8 5-8 5" />
        <rect className="plate-label-backing" x="193" y="235" width="100" height="30" />
        <text className="plate-label mint" x="244" y="255" textAnchor="middle">520 MM</text>
      </g>
      <g className="compiler-scan-light">
        <rect x="-121" y="22" width="125" height="422" fill={'url(#' + id + '-scan)'} />
        <path d="M0 22v422" fill="none" stroke="#ffd0a4" strokeWidth="2" />
      </g>
      <g className="compiler-pattern-labels">
        {labels.map(([x, y, label]) => <text key={label} className="plate-label" x={x} y={y}>{label}</text>)}
      </g>
      <g className="compiler-exported">
        <path className="compiler-export-trim" d="M44 64V35h29m674 0h29v29M44 403v29h29m674 0h29v-29M293 35v397m237-397v397M44 237h732" />
        <rect className="compiler-caption-chip" x="529" y="37" width="229" height="30" rx="2" />
        <text className="plate-label" x="644" y="57" textAnchor="middle" textLength="205" lengthAdjust="spacingAndGlyphs">JSON / SVG / TILED PDF · PROPOSED</text>
      </g>
      <g className="compiler-checked">
        <g className="compiler-readback">
          <path d="M43 49H777" className="compiler-inspection-ink" />
        </g>
        <path className="compiler-inspection-ink" d="M68 234h177m-177-11v23m177-23v23M567 234h184m-184-11v23m184-23v23" />
        <circle className="compiler-inspection-pin" cx="68" cy="234" r="4" /><circle className="compiler-inspection-pin" cx="245" cy="234" r="4" />
        <circle className="compiler-inspection-pin" cx="567" cy="234" r="4" /><circle className="compiler-inspection-pin" cx="751" cy="234" r="4" />
        <rect className="compiler-caption-chip" x="49" y="37" width="215" height="30" rx="2" />
        <text className="plate-label" x="156" y="57" textAnchor="middle">INDEPENDENT READBACK</text>
      </g>
    </g>
    <PortraitMarks scan={'url(#' + id + '-scan)'} />
  </svg>
}
