import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { chestReview } from '../examples'
import {
  anchors, backCloth, backCut, backRib, backSeam, bandCloth, bandCut, draftDetail, frontCloth, frontCut, frontSeam, morph,
  sleeveCloth, sleeveCut, sleeveSeamline, stitches, toPath,
  type Outline, type Pt,
} from './geometry'
import { layouts, tallQuery, type FilmLayout, type PieceId, type Pose } from './layouts'
import { navigateTo } from '../nav'
import { beatAt, beatRest, beats, clamp, mix, ramp, T, track, trackVec } from './timeline'
import { AscensionOverlay } from './AscensionOverlay'
import { ascCaptions, ascRest, ASC_COUNT, P_AT, paintAscension, settleP, stations, toFilm, toGlobal, uToGlobal } from './ascension'
import { st014 } from '../content/prepared'

/** Visual exaggeration of the +5 mm per-side export deviation, labelled on screen. */
const EXAGGERATE = 4
const SIDE_DEVIATION = 5 * EXAGGERATE // +5 mm per side, drawn x4

interface PieceSpec {
  id: PieceId
  label: string
  cut: string
  cloth: Outline
  clothAnchor: Pt
  paper: (e: number) => Outline
  paperAnchor: Pt
  mirror?: boolean
  explode: readonly [number, number, number]
  roll: number
  arc: readonly [number, number]
}

const pieces: PieceSpec[] = [
  { id: 'back', label: '02 BACK', cut: 'CUT 1 · SINGLE JERSEY', cloth: backCloth, clothAnchor: anchors.body, paper: (e) => backCut(e), paperAnchor: anchors.body, explode: [210, -30, -170], roll: 6, arc: [10, -40] },
  { id: 'front', label: '01 FRONT', cut: 'CUT 1 · SINGLE JERSEY', cloth: frontCloth, clothAnchor: anchors.body, paper: (e) => frontCut(e), paperAnchor: anchors.body, explode: [-150, 10, 0], roll: -6, arc: [-20, -30] },
  { id: 'left', label: '03 SLEEVE · LEFT', cut: 'CUT 1', cloth: sleeveCloth, clothAnchor: anchors.sleeveCloth, paper: () => sleeveCut, paperAnchor: anchors.sleeveCut, explode: [-300, -60, 90], roll: -24, arc: [40, -165] },
  { id: 'right', label: '03 SLEEVE · RIGHT', cut: 'CUT 1 · MIRROR OF LEFT', cloth: sleeveCloth, clothAnchor: anchors.sleeveCloth, paper: () => sleeveCut, paperAnchor: anchors.sleeveCut, mirror: true, explode: [420, -40, 90], roll: 24, arc: [30, 10] },
  { id: 'band', label: '04 NECKBAND', cut: 'CUT 1 · RIB', cloth: bandCloth, clothAnchor: anchors.bandCloth, paper: () => bandCut, paperAnchor: anchors.bandCut, explode: [40, -260, 190], roll: 18, arc: [150, -60] },
]

const captions = [
  { kicker: '01 · The garment', title: 'Read how it is built.', body: 'A knit tee is a few cut pieces joined by seams. Shoulder, armhole, neckband and hem stitching show its construction.' },
  { kicker: 'Module 06 · Inputs', title: 'Front and back, as technical flats.', body: 'The workflow starts from paired flats. A front view alone cannot establish the back neckline or hidden construction.' },
  { kicker: 'Module 06 · AI proposal', title: 'The model proposes. A person decides.', body: 'A frozen vision model would suggest visible attributes: rib neckband, short set-in sleeves, twin-needle hem. Material comes from the measured profile, never from the drawing. These highlights are prepared.' },
  { kicker: 'Module 06 · Confirmation', title: 'The operator confirms the numbers.', body: 'Finished measurements come from the buyer’s specification and are confirmed by a person. Missing or conflicting values stop the job for review.' },
  { kicker: 'Module 06 · Decomposition', title: 'Separate the cutting pieces.', body: 'A typed garment recipe names every component: front, back, a pair of set-in sleeves and a rib neckband.' },
  { kicker: 'Module 06 · Compilation', title: 'Each component becomes a pattern piece.', body: 'Deterministic rules would draft each piece from the confirmed recipe. The folded sleeve opens around its cap and the rib straightens into a strip. The paths shown are pre-drawn.' },
  { kicker: 'Module 06 · Drafting detail', title: 'Seams, notches and grain.', body: 'Each piece carries a seam allowance, matching notches (single at the front armhole, double at the back) and a grainline for cutting.' },
  { kicker: 'Module 06 · Pattern sheet', title: 'One sheet you can inspect.', body: 'Proposed outputs: versioned JSON, editable SVG and an actual-size tiled PDF with a 100 mm calibration square.' },
  { kicker: 'Module 06 · Independent check', title: 'Generated is not the same as ready.', body: 'A separate verifier would check the export against the confirmed spec. This one is 10 mm too wide at the chest, so it is held before any cutting.' },
  { kicker: 'Module 06 · Correction and recheck', title: 'Corrected, rechecked, then handed to a person.', body: 'A person reviews the correction. The verifier re-reads the corrected export: 520 mm, inside 515–525, so the HOLD clears. A digital pass is not proof of fit. Next: patternmaker review, then a sewn sample, measured.' },
] as const

function garmentPose(p: number, L: FilmLayout): Pose {
  const [x, y, s] = trackVec(p, [
    [0, [L.hero.x, L.hero.y, L.hero.s]],
    [T.flatsIn[0], [L.hero.x, L.hero.y, L.hero.s]],
    [T.flatsIn[1], [L.flatFront.x, L.flatFront.y, L.flatFront.s]],
    [T.flatsOut[0], [L.flatFront.x, L.flatFront.y, L.flatFront.s]],
    [T.flatsOut[1], [L.explode.x, L.explode.y, L.explode.s]],
  ])
  return { x, y, s }
}

const toWorld = (G: Pose, gx: number, gy: number) => [G.x + gx * G.s, G.y + (gy - 340) * G.s] as const
const fmt = (n: number) => String(Math.round(n * 10) / 10)
/** Knit loop row used as the leading edge of the fabric drain (piece-local units). */
const LOOP = 20
const loopEdge = 'M-640 0' + ('a' + LOOP / 2 + ' ' + LOOP / 2 + ' 0 0 1 ' + LOOP + ' 0').repeat(64) + 'V4000H-640Z'

/** Leader-line callouts and dimensions on the technical flats, in world units. */
function flatAnnotations(L: FilmLayout) {
  const F = L.flatFront
  const B = L.flatBack
  const tall = L.name === 'tall'
  const pt = (g: Pose, x: number, y: number) => toWorld(g, x, y)
  const leader = (from: readonly [number, number], to: readonly [number, number]) => 'M' + fmt(from[0]) + ' ' + fmt(from[1]) + 'L' + fmt(to[0]) + ' ' + fmt(to[1])
  const neck = pt(F, 40, 100)
  const sleeve = pt(F, -300, 200)
  const hem = pt(F, 120, 666)
  const backNeck = pt(B, 0, 22)
  const callouts = [
    { at: neck, label: 'RIB NECKBAND', to: tall ? [neck[0] + 92, neck[1] - 46] as const : [neck[0] + 150, neck[1] - 92] as const, anchor: 'start' as const },
    { at: sleeve, label: 'SHORT SET-IN SLEEVE', to: tall ? [sleeve[0] + 4, sleeve[1] + 74] as const : [sleeve[0] - 10, sleeve[1] + 168] as const, anchor: 'start' as const },
    { at: hem, label: 'TWIN-NEEDLE HEM', to: tall ? [hem[0] + 24, hem[1] + 22] as const : [hem[0] + 60, hem[1] + 70] as const, anchor: 'start' as const },
    { at: backNeck, abstain: true, label: tall ? 'BACK NECK ?' : 'BACK NECK DEPTH\nMODEL ABSTAINS\nREAD FROM BACK VIEW', to: tall ? [backNeck[0] + 34, backNeck[1] + 34] as const : [backNeck[0] - 22, backNeck[1] - 108] as const, anchor: tall ? 'start' as const : 'end' as const },
  ]
  const chestY = pt(F, 0, 300)[1]
  const chestL = pt(F, -260, 300)[0]
  const chestR = pt(F, 260, 300)[0]
  const lenX = pt(F, -330, 0)[0]
  const hps = pt(F, -100, 6)
  const hemY = pt(F, 0, 690)[1]
  const sa = pt(F, 242, 17)
  const sb = pt(F, 427, 115.5)
  const tick = 6
  return {
    callouts: callouts.map(({ at, to, label, anchor, abstain }) => ({
      d: leader(at, to) + 'h' + (anchor === 'start' ? 6 : 0),
      dot: at, text: to, label, anchor, abstain: !!abstain,
    })),
    dims: [
      { d: 'M' + fmt(chestL) + ' ' + fmt(chestY) + 'H' + fmt(chestR) + 'M' + fmt(chestL) + ' ' + fmt(chestY - tick) + 'v' + tick * 2 + 'M' + fmt(chestR) + ' ' + fmt(chestY - tick) + 'v' + tick * 2,
        label: '520 ± 5', x: (chestL + chestR) / 2, y: chestY - 8 },
      { d: 'M' + fmt(lenX) + ' ' + fmt(hps[1]) + 'V' + fmt(hemY) + 'M' + fmt(lenX - tick) + ' ' + fmt(hps[1]) + 'H' + fmt(hps[0]) + 'M' + fmt(lenX - tick) + ' ' + fmt(hemY) + 'h' + tick * 2,
        label: String(st014.body.revB), x: lenX - 8, y: (hps[1] + hemY) / 2, vertical: true },
      { d: 'M' + fmt(sa[0]) + ' ' + fmt(sa[1]) + 'L' + fmt(sb[0]) + ' ' + fmt(sb[1]),
        label: String(st014.sleeve.revB), x: (sa[0] + sb[0]) / 2 + 6, y: (sa[1] + sb[1]) / 2 - 8 },
    ],
  }
}

interface Props { onOpenStudio: () => void }

/** The hero hem stitch stops five stitches short. The finale closes it. */
const heroStitches = { ...stitches, hem: 'M-260 662H-50M50 662H260M-260 670H-50M50 670H260' }
const openEnds = [-50, 50].map((x) => 'M' + (x + 7) + ' 666a7 7 0 1 0 -14 0a7 7 0 1 0 14 0').join('')

/** One list of stops for the stage buttons: film beats and the 3.0 acts, in reading order. */
type Stop = { kind: 'film'; beat: number } | { kind: 'asc'; k: number }
const stops: Stop[] = [
  { kind: 'film', beat: 0 }, { kind: 'film', beat: 1 },
  ...Array.from({ length: ASC_COUNT }, (_, k): Stop => ({ kind: 'asc', k })),
  ...Array.from({ length: captions.length - 1 }, (_, n): Stop => ({ kind: 'film', beat: n + 2 })),
]
const stopP = stops.map((st) => st.kind === 'film' ? toGlobal(beatRest[st.beat]) : uToGlobal(ascRest[st.k]))
const stopOf = (asc: number, beat: number) => asc >= 0 ? 2 + asc : beat <= 1 ? beat : beat + ASC_COUNT
const filmStop = (beat: number) => stopOf(-1, beat)
const navActs = [
  { label: 'Garment', stop: 0, range: '01' },
  { label: 'Paperwork', stop: 2, range: '02' },
  { label: 'Record', stop: 3, range: '03' },
  { label: 'Bench', stop: 4, range: '04' },
  { label: 'Inputs', stop: filmStop(2), range: '05' },
  { label: 'Confirm', stop: filmStop(4), range: '06' },
  { label: 'Draft', stop: filmStop(5), range: '07' },
  { label: 'Verify', stop: filmStop(9), range: '08' },
] as const
/** Reading order for the text transcript. */
const sequence = [captions[0], ...ascCaptions, ...captions.slice(1)]


export function GarmentFilm({ onOpenStudio }: Props) {
  const uid = useId().replace(/:/g, '')
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [layoutName, setLayoutName] = useState<'wide' | 'tall'>(() =>
    typeof window !== 'undefined' && window.matchMedia(tallQuery).matches ? 'tall' : 'wide')
  const L = layouts[layoutName]
  const [beat, setBeat] = useState(0)
  const [asc, setAsc] = useState(-1)
  const ascRef = useRef(-1)
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const beatRef = useRef(0)
  /** True once scroll has passed the record act, so the film resuming at the tee belongs to the flats. */
  const pastBench = useRef(false)
  const progressRef = useRef(0)
  const annotations = useMemo(() => flatAnnotations(L), [L])

  const paint = useCallback((p: number) => {
    const root = stage.current
    if (!root) return
    progressRef.current = p
    const q = (sel: string) => root.querySelector(sel) as (HTMLElement & SVGElement) | null
    const qa = (sel: string) => root.querySelectorAll<SVGElement>(sel)

    const cam = trackVec(p, L.camera.map(([at, box]) => [at, box] as const))
    const vb = cam.map(fmt).join(' ')
    qa('svg[data-world]').forEach((svg) => svg.setAttribute('viewBox', vb))

    const ex = track(p, T.explode)
    const rig = q('[data-rig]')
    // Short landscape windows: the tilted, exploded rig outgrows the frame, so it shrinks a little.
    const rigScale = L.name === 'wide' ? 1 - clamp((880 - window.innerHeight) / 260) * .3 * ex : 1
    if (rig) rig.style.transform = ex > .001 ? 'scale(' + rigScale.toFixed(4) + ') rotateX(' + fmt(52 * ex) + 'deg) rotateZ(' + fmt(-20 * ex) + 'deg)' : ''
    root.style.setProperty('--p', p.toFixed(4))
    // Far layer: drifts at a slower rate than the drawing and grows less during the dolly, for depth.
    root.style.setProperty('--depth', fmt(track(p, [[.37, 0], [.47, 1], [.5, 1], [.565, 0]])))
    // Lamp: the pool radius follows scroll. The copy flips to paper ink as the pool edge clears it.
    const lamp = ramp(p, ...T.lamp)
    const paperEl = q('.film-paper')
    if (paperEl) {
      paperEl.style.setProperty('--pool', (lamp * 175).toFixed(1) + '%')
      paperEl.style.opacity = lamp > 0 ? '1' : '0'
    }
    root.dataset.light = p >= T.lightSwitch ? 'paper' : 'dark'

    const G = garmentPose(p, L)
    const gT = 'translate(' + fmt(G.x) + ' ' + fmt(G.y) + ') scale(' + G.s.toFixed(4) + ') translate(0 -340)'
    qa('[data-garment-space]').forEach((g) => g.setAttribute('transform', gT))

    // The fabric drains away from the top down while the copper stitching and the cut outline stay,
    // so the flat drawing is what is left of the tee rather than a second picture faded in over it.
    const drain = ramp(p, ...T.fabricDrain)
    const fabric = 1 - drain
    const drainGy = mix(-60, 780, drain)
    const drainWorldY = G.y + G.s * (drainGy - 340)
    const lit = p >= T.lightSwitch ? 1 : 0
    const panelOpacity = track(p, [[0, 0], [.36, 0], [.43, .94], [.5, .94], [.56, 1]])
    const outlineOpacity = track(p, [[0, 0], [.1, 0], [.13, 1]])
    const corrected = ramp(p, ...T.correct)
    const recheck = ramp(p, ...T.recheck)
    // While held, the rest of the job waits behind a lock and steps back.
    const held = ramp(p, T.holdStamp[0], T.holdStamp[1] + .006) * (1 - ramp(corrected, .35, .6))
    const e = SIDE_DEVIATION * (1 - corrected)
    const detail = ramp(p, ...T.detail)

    for (const piece of pieces) {
      const group = q(`[data-piece="${piece.id}"]`)
      const layer = q(`[data-layer="${piece.id}"]`)
      if (!group || !layer) continue
      const [fa, fb] = T.flights[piece.id]
      const f = ramp(p, fa, fb)
      const lift = Math.sin(Math.PI * f)
      const [edx, edy, ez] = piece.explode
      const ax = (piece.mirror ? -piece.clothAnchor[0] : piece.clothAnchor[0]) + edx * ex * (L.name === 'tall' ? .42 : .8)
      const ay = piece.clothAnchor[1] + edy * ex * (L.name === 'tall' ? .7 : .78)
      const [wx, wy] = toWorld(G, ax, ay)
      const target = L.table[piece.id]
      const x = mix(wx, target.x, f) + piece.arc[0] * lift
      const y = mix(wy, target.y, f) + piece.arc[1] * lift
      const s = mix(G.s, target.s, f)
      group.setAttribute('transform', 'translate(' + fmt(x) + ' ' + fmt(y) + ') rotate(' + fmt(piece.roll * lift) + ') scale(' + ((piece.mirror ? -s : s).toFixed(4)) + ' ' + s.toFixed(4) + ')')
      const z = ez * ex * (L.name === 'tall' ? .45 : 1)
      layer.style.transform = z ? 'translateZ(' + fmt(z) + 'px)' : ''
      // On narrow screens the check frames the front piece alone, so the other pieces step back.
      layer.style.opacity = piece.id === 'front' ? '' : L.name === 'tall' ? fmt(1 - ramp(p, .745, .78)) : held > 0 ? fmt(1 - .42 * held) : ''
      const lock = group.querySelector<SVGGElement>('[data-held-lock]')
      if (lock) lock.style.opacity = fmt(held)
      // Sleeves and rib open while the garment comes apart; body panels flatten as they land.
      const unfold = piece.id === 'front' || piece.id === 'back' ? f : Math.max(f, ramp(p, ...T.unfold))
      const d = morph(piece.cloth, piece.clothAnchor, piece.paper(piece.id === 'front' || piece.id === 'back' ? e : 0), piece.paperAnchor, unfold)
      group.querySelectorAll('[data-shape]').forEach((path) => path.setAttribute('d', d))
      const fabricPath = group.querySelector<SVGGElement>('[data-fabric]')
      if (fabricPath) {
        fabricPath.style.opacity = drain >= 1 ? '0' : ''
        if (drain > 0 && drain < 1) {
          const edge = (drainWorldY - y) / s
          group.ownerSVGElement?.querySelector('[data-drain-edge]')?.setAttribute('transform', 'translate(0 ' + fmt(edge) + ')')
          fabricPath.setAttribute('mask', 'url(#' + fabricPath.dataset.mask + ')')
        } else fabricPath.removeAttribute('mask')
      }
      const panelPath = group.querySelector<SVGPathElement>('[data-panel]')
      if (panelPath) {
        panelPath.style.fillOpacity = fmt(panelOpacity)
        panelPath.style.strokeOpacity = fmt(outlineOpacity)
      }
      // The shadow falls further and softer while a piece is in the air, and sharpens as it lands.
      const shadow = group.querySelector<SVGPathElement>('[data-paper-shadow]')
      if (shadow) {
        shadow.style.opacity = fmt(Math.max(ex * .75 * (1 - f), lit * f, lift * .55))
        shadow.setAttribute('transform', 'translate(' + fmt(7 + 34 * lift) + ' ' + fmt(11 + 46 * lift) + ')')
        shadow.style.filter = lift > .02 ? 'blur(' + (lift * 7).toFixed(1) + 'px)' : ''
      }
      const edge = group.querySelector<SVGPathElement>('[data-edge]')
      if (edge) edge.style.opacity = fmt(panelOpacity)
      const tag = group.querySelector<SVGGElement>('[data-explode-tag]')
      if (tag) tag.style.opacity = fmt(ramp(ex, .6, 1) * (1 - ramp(f, 0, .2)))
      const det = group.querySelector<SVGGElement>('[data-detail]')
      if (det) det.style.opacity = fmt(detail * f)
    }

    // Exported outlines, seamlines and the verification overlay. One tween drives every number.
    // The verifier's caliper opens from the 520 target until it meets the exported edge,
    // so the reading climbs, crosses the 525 limit, and only then is the job held.
    const caliper = ramp(p, ...T.measure)
    const measured = Math.min(e, SIDE_DEVIATION * caliper)
    const width = 520 + 2 * measured / EXAGGERATE
    const verifyIn = ramp(p, .745, .775)
    // Decide on the same whole-millimetre value that is printed, so 525 never reads as a hold.
    const shown = Math.round(width)
    const overLimit = shown > 525
    const measuring = caliper < .999 && corrected < .001
    root.dataset.over = overLimit ? 'true' : 'false'
    // Once the HOLD stamp lands, the job is locked: the over band hatches and release closes.
    // It stays held through the correction and is released only when the recheck of the corrected export passes.
    const passed = recheck > .85
    root.dataset.held = (overLimit && ramp(p, ...T.holdStamp) > .6) || (corrected > .001 && !passed) ? 'true' : 'false'
    for (const id of ['front', 'back'] as const) {
      const g = q(`[data-piece="${id}"]`)
      if (!g) continue
      g.querySelector('[data-seam]')?.setAttribute('d', toPath(id === 'front' ? frontSeam(e) : backSeam(e)))
      const verify = g.querySelector<SVGGElement>('[data-verify]')
      if (verify) verify.style.opacity = fmt(verifyIn)
      // The grainline steps aside so it never strikes through the verifier's labels.
      const grain = g.querySelector<SVGPathElement>('[data-grain]')
      if (grain) grain.style.opacity = fmt(1 - verifyIn)
      const overPath = 'M260 280H' + fmt(260 + measured) + 'V690H260ZM-260 280H' + fmt(-260 - measured) + 'V690H-260Z'
      g.querySelectorAll('[data-over]').forEach((el) => el.setAttribute('d', overPath))
    }
    const front = q('[data-piece="front"]')
    if (front) {
      const line = front.querySelector('[data-chest-line]')
      if (line) line.setAttribute('d', 'M' + fmt(-260 - measured) + ' 300H' + fmt(260 + measured) + 'M' + fmt(-260 - measured) + ' 284v32M' + fmt(260 + measured) + ' 284v32')
      const value = front.querySelector('[data-chest-value]')
      if (value) value.textContent = shown + ' MM'
      const stamp = (el: SVGGElement | null, t: number) => {
        if (!el) return
        el.style.opacity = fmt(t)
        el.setAttribute('transform', 'translate(0 470) scale(' + (1.22 - .22 * t).toFixed(3) + ') translate(0 -470)')
      }
      // HOLD strikes down: it drops in large, overshoots below size, settles, and its ink spreads.
      const hs = ramp(p, ...T.holdStamp)
      const holdEl = front.querySelector<SVGGElement>('[data-stamp="hold"]')
      if (holdEl) {
        const k = hs < .65 ? mix(1.9, .93, hs / .65) : mix(.93, 1, (hs - .65) / .35)
        holdEl.style.opacity = fmt(Math.min(1, hs * 2.5) * (1 - ramp(recheck, .85, .95)))
        // State A names the failure; once a correction is on the table the stamp says the HOLD is waiting on the recheck.
        const sub = holdEl.querySelector('[data-stamp-sub]')
        const subText = recheck > .001 ? 'RECHECK RUNNING' : corrected >= .999 ? 'RECHECK PENDING' : corrected > .001 ? 'CORRECTION IN PROGRESS' : '+5 MM OVER LIMIT'
        if (sub && sub.textContent !== subText) sub.textContent = subText
        holdEl.setAttribute('transform', 'translate(0 470) scale(' + k.toFixed(3) + ') translate(0 -470)')
        const ink = holdEl.querySelector<SVGRectElement>('[data-stamp-ink]')
        if (ink) {
          const spread = ramp(p, T.holdStamp[1] - .004, T.holdStamp[1] + .012)
          ink.style.opacity = fmt(.5 * (1 - spread) * (spread > 0 ? 1 : 0))
          ink.setAttribute('transform', 'translate(0 470) scale(' + (1 + .22 * spread).toFixed(3) + ') translate(0 -470)')
        }
      }
      // Cut line: runs out toward both side seams, is stopped at the over-wide seams while held,
      // and runs clear through once the correction lands.
      const cut = front.querySelector<SVGGElement>('[data-cut]')
      if (cut) {
        const run = ramp(p, .79, .806)
        const clear = ramp(recheck, .85, 1)
        const seam = 260 + measured
        const reach = mix(0, seam + 6, run) + (330 - seam - 6) * clear
        cut.style.opacity = fmt(verifyIn * ramp(p, .785, .792) * (1 - ramp(p, .97, .986)))
        cut.dataset.state = clear > 0 ? 'clear' : 'blocked'
        cut.querySelector('[data-cut-run]')?.setAttribute('d', 'M' + fmt(-reach) + ' 724H' + fmt(reach))
        const stop = cut.querySelector<SVGPathElement>('[data-cut-stop]')
        if (stop) {
          const x = seam + 6, r = 9
          stop.setAttribute('d', 'M' + fmt(-x - r) + ' ' + (724 - r) + 'l' + 2 * r + ' ' + 2 * r + 'm0 ' + -2 * r + 'l' + -2 * r + ' ' + 2 * r + 'M' + fmt(x - r) + ' ' + (724 - r) + 'l' + 2 * r + ' ' + 2 * r + 'm0 ' + -2 * r + 'l' + -2 * r + ' ' + 2 * r)
          stop.style.opacity = fmt(ramp(p, .804, .81) * (1 - clear))
        }
        const label = cut.querySelector('[data-cut-label]')
        if (label) label.textContent = clear > 0 ? 'CUT LINE CLEAR' : 'CUTTING BLOCKED'
      }
      stamp(front.querySelector('[data-stamp="ok"]'), ramp(recheck, .85, 1))
    }
    const set = (key: string, text: string) => root.querySelectorAll(`[data-readout="${key}"]`).forEach((el) => { el.textContent = text })
    // The verifier's panel reports only what it has read from an exported file: while the draft is being
    // corrected it still shows the held reading, then it re-reads the corrected export, and only then clears.
    // One value drives the drawing, its label, the gauge and the readout: the whole-millimetre width `shown`.
    // While the correction runs every number moves together and the status says so; "corrected to 520"
    // appears only once the draft reaches 520, and the HOLD clears only after the recheck passes.
    const inCorrection = corrected > .001 && corrected < .999 && recheck < .001
    const correctedPending = corrected >= .999 && recheck < .001
    const rechecking = recheck >= .001 && !passed
    const correcting = inCorrection || correctedPending
    set('export', shown + ' mm')
    const dev = shown - 520
    set('deviation', (dev > 0 ? '+' : '') + dev + ' mm')
    set('release', overLimit || correcting || rechecking ? 'Blocked by HOLD' : measuring ? 'Awaiting check' : 'Open for review')
    set('status', inCorrection ? 'HOLD · correction in progress' : correctedPending ? 'HOLD · corrected to 520, recheck pending' : rechecking ? 'HOLD · independent recheck running' : overLimit ? 'HOLD · +' + (shown - 525) + ' mm beyond 525' : measuring ? 'Measuring…' : 'Recheck passed · HOLD cleared')
    root.querySelectorAll('[data-readout-status]').forEach((el) => { (el as HTMLElement).dataset.status = overLimit || correcting || rechecking ? 'hold' : measuring ? 'measuring' : 'ok' })
    root.style.setProperty('--gauge', fmt(width))

    // Back technical flat slides out from behind the garment, then returns.
    const bf = q('[data-backflat]')
    if (bf) {
      const [bx, by, bs] = trackVec(p, [
        [T.flatsIn[0], [L.hero.x, L.hero.y, L.hero.s]],
        [T.flatsIn[1], [L.flatBack.x, L.flatBack.y, L.flatBack.s]],
        [T.flatsOut[0], [L.flatBack.x, L.flatBack.y, L.flatBack.s]],
        [T.flatsOut[1], [L.explode.x, L.explode.y, L.explode.s]],
      ])
      bf.setAttribute('transform', 'translate(' + fmt(bx) + ' ' + fmt(by) + ') scale(' + bs.toFixed(4) + ') translate(0 -340)')
      bf.style.opacity = fmt(track(p, [[T.flatsIn[0], 0], [T.flatsIn[0] + .03, 1], [T.flatsOut[0] + .03, 1], [T.flatsOut[1], 0]]))
    }

    // Stitching: a copper needle pass, then the stitched lines it leaves.
    const sd = ramp(p, ...T.stitchDraw)
    const stitchOut = 1 - ramp(p, .375, .41)
    const needle = q('[data-needle]')
    if (needle) {
      needle.style.strokeDashoffset = fmt(1 - sd)
      needle.style.opacity = fmt(track(p, [[.055, 0], [.065, 1], [.125, 1], [.15, 0]]))
    }
    const drainLine = q('[data-drain-line]')
    if (drainLine) {
      drainLine.style.opacity = fmt(Math.sin(Math.PI * drain))
      // Spans the sleeves near the top, then only the body below the armholes.
      const half = Math.round(mix(410, 272, ramp(drainGy, 200, 300)) / LOOP) * LOOP
      drainLine.setAttribute('d', 'M' + -half + ' ' + fmt(drainGy) + ('a' + LOOP / 2 + ' ' + LOOP / 2 + ' 0 0 1 ' + LOOP + ' 0').repeat(2 * half / LOOP))
    }
    const openEndsEl = q('[data-open-ends]')
    if (openEndsEl) openEndsEl.style.opacity = fmt(ramp(p, .07, .1) * (1 - ramp(p, .123, .135)))
    const stitched = q('[data-stitched]')
    if (stitched) stitched.style.opacity = fmt(ramp(p, .07, .125) * stitchOut)
    const sweep = q('[data-sweep]')
    if (sweep) sweep.setAttribute('transform', 'translate(' + fmt(mix(-700, 700, ramp(p, .04, .13))) + ' 0) skewX(-18)')
    const guides = q('[data-hero-guides]')
    if (guides) guides.style.opacity = fmt(1 - ramp(p, .03, .07))
    const fabricLight = qa('[data-fabric] [filter]')
    fabricLight.forEach((g) => { (g as SVGGElement).style.display = fabric > .01 ? '' : 'none' })
    // A faint floor grid in the rig's plane: it tilts with the pieces, so the depth reads as space.
    const floorGrid = q('[data-floorgrid]')
    if (floorGrid) floorGrid.style.opacity = fmt(ex * (1 - lit))
    const floor = q('[data-floor]')
    if (floor) floor.style.opacity = fmt(1 - ramp(p, .12, .18))

    const callouts = q('[data-callouts]')
    if (callouts) callouts.style.opacity = fmt(ramp(p, ...T.callouts) * (1 - ramp(p, .288, .305)))
    const dims = q('[data-dims]')
    if (dims) {
      const dd = ramp(p, ...T.dims)
      dims.style.opacity = fmt(Math.min(1, dd * 3) * (1 - ramp(p, .36, .385)))
      dims.style.setProperty('--draw', fmt(1 - dd))
    }
    const sheet = q('[data-sheet]')
    if (sheet) sheet.style.opacity = fmt(ramp(p, ...T.sheet) * (1 - ramp(p, .745, .77) * (1 - ramp(p, .95, .985))))
    const grid = q('[data-sheet-grid]')
    if (grid) grid.style.opacity = String(lit)

    if (p > .03 && root.dataset.intro) delete root.dataset.intro
    // After the six stations the film resumes at the stitched tee; that moment already belongs to
    // the flats that follow, so the garment caption (shown before the stations) is not repeated.
    const at = beatAt(p)
    const next = at === 1 && (p > P_AT + 1e-6 || pastBench.current) ? 2 : at
    if (next !== beatRef.current) {
      beatRef.current = next
      setBeat(next)
    }
  }, [L])

  /** Paints the whole stage for global scroll progress P: the original film and the 3.0 acts. */
  const paintAll = useCallback((P: number) => {
    const root = stage.current
    if (!root) return
    pastBench.current = P > uToGlobal(0.5)
    paint(toFilm(P))
    root.style.setProperty('--p', P.toFixed(4))
    const act = paintAscension(root, P)
    if (act !== ascRef.current) {
      ascRef.current = act
      setAsc(act)
    }
  }, [paint])

  /** Reduced motion: the stage buttons step through stops instead of scrolling. */
  const setStopIndex = useCallback((index: number) => {
    const i = Math.max(0, Math.min(stops.length - 1, index))
    paintAll(stopP[i])
  }, [paintAll])

  // Track the layout and motion preference.
  useEffect(() => {
    const tall = window.matchMedia(tallQuery)
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onTall = () => setLayoutName(tall.matches ? 'tall' : 'wide')
    const onMotion = () => setReduced(motion.matches)
    tall.addEventListener('change', onTall)
    motion.addEventListener('change', onMotion)
    return () => {
      tall.removeEventListener('change', onTall)
      motion.removeEventListener('change', onMotion)
    }
  }, [])

  // First arrival at the top of the film: a copper stitch line runs once around the tee (about 2 s).
  useEffect(() => {
    const st = stage.current
    if (reduced || !st || progressRef.current > .01) return
    st.dataset.intro = 'play'
    const done = window.setTimeout(() => { delete st.dataset.intro }, 2800)
    return () => window.clearTimeout(done)
  }, [reduced])

  // Without pinning, chapter links still open their stage.
  useEffect(() => {
    if (!reduced) return
    const open = () => {
      const target = { '#paperwork': 2, '#record': 3, '#bench': 4, '#studio-reveal': filmStop(2), '#review': filmStop(9), '#overview': 0 }[window.location.hash]
      if (target === undefined) return
      setStopIndex(target)
    }
    open()
    window.addEventListener('hashchange', open)
    return () => window.removeEventListener('hashchange', open)
  }, [reduced, paint])

  // Scroll-linked painting.
  useLayoutEffect(() => {
    const el = section.current
    const st = stage.current
    if (!el || !st) return
    if (reduced) {
      setStopIndex(stopOf(ascRef.current, beatRef.current))
      return
    }
    let raf = 0
    let last = -1
    let near = true
    // Settle: when scrolling stops between two stations, the drawing eases to the nearer station so no panel
    // is left half-panned under the record mask. Only what is drawn moves (an offset on P); the page never
    // scrolls. Any new scroll eases the offset back to zero, so the film rejoins the scroll position smoothly.
    let offset = 0
    let tween: { from: number; to: number; t0: number; d: number } | null = null
    let idle = 0
    const scrollP = () => clamp(-el.getBoundingClientRect().top / Math.max(1, el.offsetHeight - st.offsetHeight))
    const ease = (t: number) => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
    const measure = (now: number) => {
      raf = 0
      if (!near) return
      if (tween) {
        const k = clamp((now - tween.t0) / tween.d)
        offset = tween.from + (tween.to - tween.from) * ease(k)
        if (k >= 1) tween = null
      }
      const p = clamp(scrollP() + offset)
      if (tween) raf = requestAnimationFrame(measure)
      if (Math.abs(p - last) < 1e-5) return
      last = p
      paintAll(p)
    }
    const settle = () => {
      const p = scrollP()
      const target = settleP(p)
      if (target === null) return
      tween = { from: offset, to: target - p, t0: performance.now(), d: 420 }
      if (!raf) raf = requestAnimationFrame(measure)
    }
    const schedule = () => {
      if (offset !== 0 || tween) tween = { from: offset, to: 0, t0: performance.now(), d: 240 }
      window.clearTimeout(idle)
      idle = window.setTimeout(settle, 320)
      if (!raf) raf = requestAnimationFrame(measure)
    }
    const io = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting
      if (near) schedule()
    }, { rootMargin: '200px 0px' })
    io.observe(el)
    last = -1
    measure(performance.now())
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(idle)
      io.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [paintAll, setStopIndex, reduced])

  function seek(target: number) {
    const index = Math.max(0, Math.min(stops.length - 1, target))
    if (reduced) {
      setStopIndex(index)
      return
    }
    const el = section.current
    const st = stage.current
    if (!el || !st) return
    const span = el.offsetHeight - st.offsetHeight
    navigateTo(el.getBoundingClientRect().top + window.scrollY + span * stopP[index], st)
  }

  const world = L.world
  const viewBox = '0 0 ' + world[0] + ' ' + world[1]
  const svgProps = { 'data-world': true, viewBox, preserveAspectRatio: 'xMidYMid meet', 'aria-hidden': true, focusable: false } as const
  const lbl = L.lbl
  const stopIndex = stopOf(asc, beat)
  const actIndex = navActs.reduce((active, act, index) => stopIndex >= act.stop ? index : active, 0)

  return (
    <>
      <section
        id="overview"
        ref={section}
        className={'film' + (reduced ? ' film-reduced' : '')}
        aria-labelledby="hero-heading"
        data-layout={L.name}
      >
        <span id="home" className="film-anchor" aria-hidden="true" style={{ ['--at' as string]: 0 }} />
        <span id="paperwork" className="film-anchor" aria-hidden="true" style={{ ['--at' as string]: uToGlobal(.06) }} />
        <span id="record" className="film-anchor" aria-hidden="true" style={{ ['--at' as string]: uToGlobal(.5) }} />
        <span id="bench" className="film-anchor" aria-hidden="true" style={{ ['--at' as string]: uToGlobal(ascRest[2]) }} />
        <span id="studio-reveal" className="film-anchor" aria-hidden="true" style={{ ['--at' as string]: toGlobal(beats[2] + .01) }} />
        <span id="review" className="film-anchor" aria-hidden="true" style={{ ['--at' as string]: toGlobal(beats[9] + .01) }} />

        <div className="film-stage" ref={stage} data-beat={beat}>
          <div className="film-room" aria-hidden="true">
            <div className="film-lamp" />
            <div className="film-depth" />
            <div className="film-paper" />
          </div>

          {/* The build-time shell (scripts/prerender.mjs) carries only the copy; the drawing mounts with the app. */}
          {!import.meta.env.SSR && <div className="film-art">
            <div className="film-rig" data-rig>
              <div className="film-floorgrid" data-floorgrid style={{ opacity: 0 }} />
              <div className="film-layer" data-layer="floor">
                <svg {...svgProps}>
                  <defs>
                    <radialGradient id={uid + 'floor'}><stop stopColor="#020604" stopOpacity=".78" /><stop offset="1" stopColor="#020604" stopOpacity="0" /></radialGradient>
                    <pattern id={uid + 'grid'} width="29" height="29" patternUnits="userSpaceOnUse">
                      <path d="M29 0H0V29" fill="none" stroke="#b7ae98" strokeOpacity=".5" strokeWidth=".6" />
                    </pattern>
                    <pattern id={uid + 'gridMajor'} width="145" height="145" patternUnits="userSpaceOnUse">
                      <path d="M145 0H0V145" fill="none" stroke="#9a907a" strokeOpacity=".55" strokeWidth=".9" />
                    </pattern>
                  </defs>
                  <g data-sheet-grid style={{ opacity: 0 }}>
                    <rect x={-world[0]} y={-world[1]} width={world[0] * 3} height={world[1] * 3} fill={'url(#' + uid + 'grid)'} />
                    <rect x={-world[0]} y={-world[1]} width={world[0] * 3} height={world[1] * 3} fill={'url(#' + uid + 'gridMajor)'} />
                  </g>
                  <g data-floor>
                    <g data-garment-space>
                      <ellipse cx="0" cy="722" rx="430" ry="34" fill={'url(#' + uid + 'floor)'} />
                    </g>
                  </g>
                </svg>
              </div>

              <div className="film-layer" data-layer="backflat">
                <svg {...svgProps}>
                  <g data-backflat style={{ opacity: 0 }} className="film-flat-ink">
                    <path d={toPath(backSeam())} />
                    <path d={toPath(sleeveCloth)} />
                    <path d={toPath(sleeveCloth)} transform="scale(-1 1)" />
                    <path d={backRib} className="film-rib" />
                    <path d="M-100 6C-96 30 96 30 100 6" />
                    <path d={stitches.hem + stitches.sleeveHems} className="film-stitch-line" />
                    <text x="0" y="760" textAnchor="middle" className="film-lbl" style={{ fontSize: lbl / L.flatBack.s }}>BACK VIEW</text>
                  </g>
                </svg>
              </div>

              {pieces.map((piece) => (
                <div className="film-layer" data-layer={piece.id} key={piece.id}>
                  <svg {...svgProps}>
                    <FabricDefs uid={uid + piece.id} clip={piece.id === 'front' ? uid + 'clip' : undefined} />
                    <g data-piece={piece.id}>
                      <path data-shape data-paper-shadow className="film-paper-shadow" transform="translate(7 11)" style={{ opacity: 0 }} />
                      <defs>
                        {/* The fabric that remains ends in a row of knit loops, not a soft band. */}
                        <mask id={uid + piece.id + 'drainmask'} maskUnits="userSpaceOnUse" x="-4000" y="-4000" width="8000" height="8000">
                          <path data-drain-edge d={loopEdge} fill="#fff" transform="translate(0 -5000)" />
                        </mask>
                      </defs>
                      <g data-fabric data-mask={uid + piece.id + 'drainmask'}>
                        <path data-shape fill={'url(#' + uid + piece.id + (piece.id === 'band' ? 'rib' : piece.id === 'back' ? 'back' : piece.id === 'front' ? 'jersey' : 'sleeve') + ')'} />
                        <path data-shape fill={'url(#' + uid + piece.id + 'knit)'} opacity=".6" className="film-knit" />
                        <FabricLight piece={piece.id} uid={uid + piece.id} />
                      </g>
                      <path data-shape data-edge className="film-panel-edge" transform="translate(0 7)" style={{ opacity: 0 }} />
                      <path data-shape data-panel className="film-panel" style={{ fillOpacity: 0, strokeOpacity: 0 }} />
                      <g data-explode-tag style={{ opacity: 0 }}>
                        <text className="film-lbl film-tag" x={piece.mirror ? 0 : 0} y={piece.id === 'band' ? -70 : -230}
                          transform={piece.mirror ? 'scale(-1 1)' : undefined} textAnchor="middle" style={{ fontSize: lbl * (L.name === 'wide' ? 1.18 : 1) / L.explode.s }}>{L.name === 'tall' ? piece.label.replace('03 SLEEVE · ', 'SLEEVE ') : piece.label}</text>
                      </g>
                      <PieceDetail piece={piece} fontSize={lbl * (L.name === 'wide' && piece.id !== 'band' ? 1.22 : 1) / L.table[piece.id].s} tall={L.name === 'tall'} />
                      {(piece.id === 'front' || piece.id === 'back') && <Verification piece={piece.id} wide={L.name === 'wide'} fontSize={(L.name === 'tall' ? 13.5 : lbl * 1.2) / L.table.front.s} />}
                    </g>
                  </svg>
                </div>
              ))}

              <div className="film-layer" data-layer="ink">
                <svg {...svgProps}>
                  <g data-garment-space>
                    <g data-hero-guides className="film-hero-guides">
                      <path d="M0-70V770M-470 300h-40M470 300h40M-500 -60v24h24M500 -60v24h-24M-500 740v-24h24M500 740v-24h-24" className="film-guide" />
                      <path d="M-260 236v34M260 236v34M-260 253H260M-250 247l-10 6 10 6M250 247l10 6-10 6" className="film-caliper" />
                      <rect x="-56" y="236" width="112" height="34" rx="3" className="film-caliper-box" />
                      <text x="0" y="259" textAnchor="middle" className="film-lbl film-caliper-lbl" style={{ fontSize: lbl / L.hero.s }}>520 MM</text>
                      <text x="-500" y="-74" className="film-lbl film-lbl-muted film-wide-only" style={{ fontSize: lbl * .9 / L.hero.s }}>FRONT · FINISHED GARMENT</text>
                      <text x="500" y="-74" textAnchor="end" className="film-lbl film-lbl-muted film-wide-only" style={{ fontSize: lbl * .9 / L.hero.s }}>SINGLE JERSEY · RIB</text>
                      {/* The hem stitch stops five stitches short. The finale closes it. */}
                      <path d={heroStitches.hem} className="film-stitch-line film-hero-hem" />
                      <path d={openEnds} className="film-open-ends" />
                      <text x="0" y="728" textAnchor="middle" className="film-lbl film-lbl-accent film-wide-only" style={{ fontSize: lbl * .9 / L.hero.s }}>OPEN STITCH</text>
                    </g>
                    <g className="film-intro">
                      {Object.entries(heroStitches).filter(([key]) => key !== 'ribTicks' && key !== 'centre').map(([key, d]) =>
                        <path key={key} d={d} pathLength={1} />)}
                    </g>
                    <g data-needle className="film-needle">
                      {Object.entries(heroStitches).filter(([key]) => key !== 'ribTicks' && key !== 'centre').map(([key, d]) =>
                        <path key={key} d={d} pathLength={1} />)}
                    </g>
                    <path data-drain-line className="film-drain-line" d="M0 0" style={{ opacity: 0 }} />
                    <g data-stitched className="film-stitched" style={{ opacity: 0 }}>
                      <path d={stitches.shoulders + stitches.armholes + stitches.neckSeam} className="film-stitch-line" />
                      <path d={heroStitches.hem + stitches.sleeveHems} className="film-stitch-line" />
                      <path data-open-ends d={openEnds} className="film-open-ends" />
                      <path d={stitches.ribTicks} className="film-rib-ticks" />
                    </g>
                  </g>
                  <g data-callouts style={{ opacity: 0 }} className="film-callouts">
                    <text x={L.flatFront.x} y={L.name === 'tall' ? 52 : 92} textAnchor="middle" className="film-lbl film-lbl-accent" style={{ fontSize: lbl * (L.name === 'wide' ? 1.15 : 1) }}>AI PROPOSAL · PREPARED EXAMPLE</text>
                    {/* Confidence states: filled = proposed; dashed and hollow = the model abstains. */}
                    <text x={L.flatFront.x} y={(L.name === 'tall' ? 52 : 92) + lbl * 1.65} textAnchor="middle" className="film-lbl film-lbl-muted film-wide-only" style={{ fontSize: lbl * 1.1 }}>● PROPOSED   ◌ MODEL ABSTAINS · READ FROM ANOTHER VIEW</text>
                    {annotations.callouts.map(({ d, dot, text, label, anchor, abstain }) => {
                      // The abstention cue is the honest part of the proposal, so it reads larger than the rest.
                      const size = lbl * (L.name === 'wide' ? abstain ? 1.4 : 1.15 : 1)
                      const lines = label.split('\n')
                      return <g key={label} className={abstain ? 'film-abstain' : undefined}>
                        <path d={d} />
                        <circle cx={dot[0]} cy={dot[1]} r={abstain ? 4.2 : 3.2} />
                        <text x={text[0] + (anchor === 'start' ? 10 : 0)} y={text[1] + (anchor === 'start' ? 4 : -8) - (lines.length - 1) * size * 1.3} textAnchor={anchor} className="film-lbl" style={{ fontSize: size }}>
                          {lines.map((line, i) => <tspan key={line} x={text[0] + (anchor === 'start' ? 10 : 0)} dy={i ? size * 1.3 : 0}>{line}</tspan>)}
                        </text>
                      </g>
                    })}
                    {L.name === 'wide' && <text x={L.flatBack.x} y={640} textAnchor="middle" className="film-lbl film-lbl-muted" style={{ fontSize: lbl * 1.1 }}>MATERIAL · FROM MEASURED PROFILE, NOT THE DRAWING</text>}
                  </g>
                  <g data-dims style={{ opacity: 0 }} className="film-dims">
                    <text x={L.flatFront.x} y={L.name === 'tall' ? 52 : 92} textAnchor="middle" className="film-lbl film-lbl-accent" style={{ fontSize: lbl * (L.name === 'wide' ? 1.15 : 1) }}>CONFIRMED SPECIFICATION · MM</text>
                    {annotations.dims.map(({ d, label, x, y, vertical }) => <g key={label}>
                      <path d={d} pathLength={1} />
                      <text x={x} y={y} textAnchor="middle" className="film-dim-label" style={{ fontSize: lbl * 1.15 }}
                        transform={vertical ? 'rotate(-90 ' + x + ' ' + y + ')' : undefined}>{label}</text>
                    </g>)}
                  </g>
                  <SheetBlock L={L} />
                </svg>
              </div>
            </div>
            <AscensionOverlay />
          </div>}

          <div className="film-hud" aria-hidden="true">
            <span className="film-hud-tag"><span className="film-hud-long">Prepared illustration</span><span className="film-hud-short">Prepared</span><span className="film-hud-extra"> · not generated</span></span>
            <span className="film-hud-count">{stopIndex === 0 ? 'Adult crew-neck knit tee' : String(stopIndex + 1).padStart(2, '0') + ' / ' + stops.length}</span>
            <span className="film-hud-bar"><span /></span>
          </div>

          <div className="film-copy">
            <div className="film-hero">
              <p className="prototype-flag">Round 1 / Concept prototype</p>
              <h1 id="hero-heading"><span>Engineer the garment.</span> <span>Verify the decision.</span> <em>Improve the factory.</em></h1>
              <p className="film-lede">AI-assisted garment engineering and closed-loop production intelligence for Bangladesh’s RMG sector, built on one human-confirmed garment record.</p>
              <div className="film-actions">
                <button type="button" className="press-button" onClick={() => seek(2)} tabIndex={beat !== 0 ? -1 : undefined}>Watch the walkthrough <ArrowDownRight size={19} aria-hidden="true" /></button>
                <a className="press-link film-studio-link" href="#layers" tabIndex={beat !== 0 ? -1 : undefined}>Explore the five layers <ArrowUpRight size={15} aria-hidden="true" /></a>
                <a className="press-link film-studio-link" href="#prototype" tabIndex={beat !== 0 ? -1 : undefined} onClick={(event) => { event.preventDefault(); onOpenStudio() }}>Open Pattern Studio <ArrowUpRight size={15} aria-hidden="true" /></a>
              </div>
              <p className="film-scope">Round 1 static concept. Every workflow example is a prepared illustration; AI, compilation, verification, optimization and factory intelligence are proposed, not implemented.</p>
            </div>

            <div className="film-captions" aria-live={reduced ? 'polite' : undefined}>
              {ascCaptions.map((caption, k) => <div key={caption.kicker} className="film-caption" data-active={asc === k} aria-hidden={asc !== k} data-station={k >= 2 ? k - 2 : undefined} style={k >= 2 ? { '--cap': `var(--sc${k - 2}, 1)` } as React.CSSProperties : undefined}>
                <p className="film-kicker">{caption.kicker}</p>
                <h2>{caption.title}</h2>
                <p>{caption.body}</p>
                {caption.note && <p className="film-note">{caption.note}</p>}
              </div>)}
              {captions.map((caption, index) => {
                const active = asc < 0 && beat === index + 1
                return <div key={caption.kicker} className="film-caption" data-active={active} aria-hidden={!active}>
                  <p className="film-kicker">{caption.kicker}</p>
                  <h2>{caption.title}</h2>
                  <p>{caption.body}</p>
                  {index === 3 && <dl className="film-spec">
                    <div><dt>Finished chest, flat</dt><dd>520 mm ± 5</dd></div>
                    <div><dt>Body length, HPS</dt><dd>{st014.body.revB} mm</dd></div>
                    <div><dt>Sleeve length</dt><dd>{st014.sleeve.revB} mm</dd></div>
                    <div><dt>Material</dt><dd>Measured jersey + rib</dd></div>
                  </dl>}
                  {index === 1 && <p className="film-note">Front view cannot show the back neck. That comes from the back flat, or the job goes to review.</p>}
                  {index === 7 && <p className="film-note">Formats are proposed. No file is produced on this site.</p>}
                  {(index === 8 || index === 9) && <Gauge />}
                </div>
              })}
            </div>
          </div>

          <div className="film-nav">
            <button type="button" className="film-step" onClick={() => seek(stopIndex - 1)} disabled={stopIndex === 0} aria-label="Previous stage"><ChevronLeft size={18} aria-hidden="true" /></button>
            <div className="film-acts" role="group" aria-label="Jump to a stage of the prepared sequence">
              {navActs.map((act, index) => <button key={act.label} type="button" aria-pressed={index === actIndex} onClick={() => seek(act.stop)}>
                <span aria-hidden="true">{act.range}</span>{act.label}
              </button>)}
            </div>
            <button type="button" className="film-step" onClick={() => seek(stopIndex + 1)} disabled={stopIndex === stops.length - 1} aria-label="Next stage"><ChevronRight size={18} aria-hidden="true" /></button>
          </div>
        </div>
      </section>
      <div className="film-transcript press-wrap">
        <details className="press-details">
          <summary>Read the full sequence as text</summary>
          <ol>{sequence.map(({ kicker, title, body }) => <li key={kicker}><strong>{kicker.replace(/^\d+ · /, '')}: {title}</strong> {body}</li>)}</ol>
          <h3>The six stations, as text</h3>
          <ul>{stations.map((s) => <li key={s.code}><strong>{s.code} {s.name}.</strong> In: {s.inLine} For: {s.forLine} Does: {s.doesLine} Out: {s.outLine} Human: {s.humanLine}</li>)}</ul>
        </details>
      </div>
    </>
  )
}

function FabricDefs({ uid, clip }: { uid: string; clip?: string }) {
  return <defs>
    <linearGradient id={uid + 'jersey'} x1="0" y1="0" x2="1" y2="1">
      <stop stopColor="#2a3c32" /><stop offset=".22" stopColor="#7f9783" /><stop offset=".42" stopColor="#4e6a5a" />
      <stop offset=".66" stopColor="#30493c" /><stop offset="1" stopColor="#172a20" />
    </linearGradient>
    <linearGradient id={uid + 'back'} x1="0" y1="0" x2="1" y2="1">
      <stop stopColor="#1a2b22" /><stop offset=".5" stopColor="#2b4135" /><stop offset="1" stopColor="#101c15" />
    </linearGradient>
    <linearGradient id={uid + 'sleeve'} x1=".1" y1=".1" x2=".9" y2=".9">
      <stop stopColor="#2f4337" /><stop offset=".45" stopColor="#728b77" /><stop offset=".7" stopColor="#425f4e" /><stop offset="1" stopColor="#17291f" />
    </linearGradient>
    <linearGradient id={uid + 'rib'} x1="0" y1="0" x2="0" y2="1">
      <stop stopColor="#1b2f24" /><stop offset=".6" stopColor="#57765f" /><stop offset="1" stopColor="#a5a684" />
    </linearGradient>
    <linearGradient id={uid + 'fold'} x1="0" y1="0" x2="1" y2="0">
      <stop stopColor="#0d1d14" stopOpacity="0" /><stop offset=".35" stopColor="#0d1d14" stopOpacity=".55" />
      <stop offset=".65" stopColor="#b9c2a6" stopOpacity=".28" /><stop offset="1" stopColor="#b9c2a6" stopOpacity="0" />
    </linearGradient>
    <filter id={uid + 'soft'} filterUnits="userSpaceOnUse" x="-600" y="-200" width="1200" height="1100"><feGaussianBlur stdDeviation="11" /></filter>
    <radialGradient id={uid + 'glow'}>
      <stop stopColor="#f4f0d6" stopOpacity=".26" /><stop offset=".55" stopColor="#c9d5bd" stopOpacity=".08" /><stop offset="1" stopColor="#c9d5bd" stopOpacity="0" />
    </radialGradient>
    <linearGradient id={uid + 'sweep'} x1="0" y1="0" x2="1" y2="0">
      <stop stopColor="#fff6df" stopOpacity="0" /><stop offset=".5" stopColor="#fff6df" stopOpacity=".2" /><stop offset="1" stopColor="#fff6df" stopOpacity="0" />
    </linearGradient>
    {/* Single-jersey face: columns of V-shaped loops (wales), drawn larger than life so they read at hero size. */}
    <pattern id={uid + 'knit'} width="8" height="9" patternUnits="userSpaceOnUse">
      <path d="M.7-.5C.9 3 2.4 6.2 4 8.6" fill="none" stroke="#eef0cf" strokeOpacity=".42" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M7.3-.5C7.1 3 5.6 6.2 4 8.6" fill="none" stroke="#eef0cf" strokeOpacity=".3" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M2.2 0C2.6 2.4 3.3 4.6 4 6.2C4.7 4.6 5.4 2.4 5.8 0" fill="none" stroke="#041008" strokeOpacity=".55" strokeWidth=".8" />
      <path d="M0 8.9H8" stroke="#041008" strokeOpacity=".18" strokeWidth=".5" />
    </pattern>
    {clip && <clipPath id={clip}><path d={toPath(frontSeam())} /></clipPath>}
  </defs>
}

/** Light, drape and edge shading for the garment, drawn once in garment millimetres. */
function FabricLight({ piece, uid }: { piece: PieceId; uid: string }) {
  if (piece === 'band') return <g transform={'translate(0 -' + anchors.bandCloth[1] + ')'}>
    <path d="M-100 6C-96 145 96 145 100 6" fill="none" stroke="#06100a" strokeOpacity=".5" strokeWidth="4" />
    <path d="M-80-2C-76 112 76 112 80-2" fill="none" stroke="#e8eed8" strokeOpacity=".22" strokeWidth="3" />
  </g>
  if (piece === 'back') return <g transform="translate(0 -340)">
    <path d={backRib} fill="none" stroke={'url(#' + uid + 'rib)'} strokeWidth="18" />
    <path d="M-80-2C-76 40 76 40 80-2" fill="none" stroke="#030805" strokeOpacity=".5" strokeWidth="26" />
  </g>
  if (piece === 'left' || piece === 'right') return <g transform={'translate(' + -anchors.sleeveCloth[0] + ' ' + -anchors.sleeveCloth[1] + ')'}>
    <clipPath id={uid + 'sclip'}><path d={toPath(sleeveCloth)} /></clipPath>
    <g clipPath={'url(#' + uid + 'sclip)'}>
      <g filter={'url(#' + uid + 'soft)'}>
        <path d={toPath(sleeveCloth)} fill="none" stroke="#020805" strokeOpacity=".55" strokeWidth="44" />
        <path d="M-240 52-400 140" stroke="#e8eed8" strokeOpacity=".22" strokeWidth="22" />
        <path d="M-236 60C-226 130-232 240-262 282" fill="none" stroke="#020805" strokeOpacity=".5" strokeWidth="30" />
        <path d="M-290 210Q-340 240-380 236" fill="none" stroke="#06100a" strokeOpacity=".35" strokeWidth="14" strokeLinecap="round" />
      </g>
    </g>
  </g>
  return <g transform="translate(0 -340)" clipPath={'url(#' + uid.replace(/front$/, '') + 'clip)'}>
    <ellipse cx="-60" cy="200" rx="300" ry="260" fill={'url(#' + uid + 'glow)'} />
    <g filter={'url(#' + uid + 'soft)'}>
      <path d={toPath(frontSeam())} fill="none" stroke="#020805" strokeOpacity=".62" strokeWidth="58" />
      <path d="M-100 6C-96 150 96 150 100 6" fill="none" stroke="#020805" strokeOpacity=".5" strokeWidth="26" transform="translate(0 14)" />
      <path d="M-236 290Q-186 440-170 690" fill="none" stroke="#06120b" strokeOpacity=".55" strokeWidth="20" />
      <path d="M-214 286Q-160 440-142 690" fill="none" stroke="#e6ecd4" strokeOpacity=".16" strokeWidth="14" />
      <path d="M238 296Q196 440 186 690" fill="none" stroke="#06120b" strokeOpacity=".45" strokeWidth="18" />
      <path d="M-30 170Q-58 420-34 690" fill="none" stroke="#06120b" strokeOpacity=".28" strokeWidth="16" />
      <path d="M-6 170Q-34 420-10 690" fill="none" stroke="#e6ecd4" strokeOpacity=".13" strokeWidth="14" />
      <path d="M76 340Q100 520 88 690" fill="none" stroke="#06120b" strokeOpacity=".26" strokeWidth="14" />
      <path d="M-150 60Q-60 40 40 70" fill="none" stroke="#eef3df" strokeOpacity=".14" strokeWidth="30" />
      <path d="M-262 650Q-120 678 0 656T262 650" fill="none" stroke="#06120b" strokeOpacity=".28" strokeWidth="14" />
    </g>
    <g data-sweep><rect x="-140" y="-40" width="130" height="800" fill={'url(#' + uid + 'sweep)'} /></g>
  </g>
}

function PieceDetail({ piece, fontSize, tall }: { piece: PieceSpec; fontSize: number; tall: boolean }) {
  const flip = piece.mirror ? 'scale(-1 1)' : undefined
  if (piece.id === 'band') {
    const d = draftDetail.band
    return <g data-detail style={{ opacity: 0 }} className="film-detail">
      <path d={d.seam} className="film-seamline" />
      <path d={d.fold} className="film-fold" />
      <path d={d.notches + d.grain} className="film-mark" />
      <text x={tall ? 0 : -176} y={-36} textAnchor={tall ? 'middle' : undefined} className="film-lbl film-piece-lbl" style={{ fontSize }}>{piece.label}</text>
      <text x={tall ? 0 : 176} y={tall ? 26 + fontSize * 1.05 : -36} textAnchor={tall ? 'middle' : 'end'} className="film-lbl film-piece-sub" style={{ fontSize: fontSize * .9 }}>{piece.cut}</text>
    </g>
  }
  if (piece.id === 'left' || piece.id === 'right') {
    const d = draftDetail.sleeve
    return <g data-detail style={{ opacity: 0 }} className="film-detail" transform="translate(0 -118)">
      <path d={sleeveSeamline} className="film-seamline" />
      <path d={d.notches + d.grain} className="film-mark" />
      <g transform={flip}>
        {/* Phone labels are large, so they say less and sit inside the sleeve, clear of the hem seam. */}
        <text x="0" y={tall ? 148 : 158} textAnchor="middle" className="film-lbl film-piece-lbl" style={{ fontSize }}>{tall ? 'SLEEVE' : piece.label}</text>
        <text x="0" y={tall ? 148 + fontSize * 1.02 : 158 + fontSize * 1.25} textAnchor="middle" className="film-lbl film-piece-sub" style={{ fontSize: fontSize * .9 }}>{tall ? (piece.mirror ? 'RIGHT' : 'LEFT') : piece.cut}</text>
      </g>
    </g>
  }
  const d = piece.id === 'front' ? draftDetail.front : draftDetail.back
  return <g data-detail style={{ opacity: 0 }} className="film-detail" transform="translate(0 -340)">
    <path d={toPath(piece.id === 'front' ? frontSeam() : backSeam())} className="film-seamline" data-seam />
    <path d={d.notches} className="film-mark" />
    <path d={d.grain} className="film-mark" data-grain />
    <text x="0" y="600" textAnchor="middle" className="film-lbl film-piece-lbl" style={{ fontSize }}>{piece.label}</text>
    <text x="0" y={600 + fontSize * 1.25} textAnchor="middle" className="film-lbl film-piece-sub" style={{ fontSize: fontSize * .9 }}>{tall ? piece.cut.replace(' · SINGLE ', ' · ') : piece.cut}</text>
  </g>
}

function Verification({ fontSize, piece, wide = false }: { fontSize: number; piece: 'front' | 'back'; wide?: boolean }) {
  // Desktop: secondary verification notes read at a size closer to the value they explain.
  const note = wide ? .86 : .78, fine = wide ? .8 : .7
  const hatch = useId().replace(/:/g, '') + 'hatch'
  const seam = toPath(piece === 'front' ? frontSeam() : backSeam())
  return <g data-verify style={{ opacity: 0 }} className="film-verify" transform="translate(0 -340)">
    <path d="M250 280h20v400h-20zM-250 280h-20v400h20z" className="film-tolerance" />
    <defs>
      <pattern id={hatch} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <path d="M0 0V9" stroke="#b03a18" strokeWidth="3.2" />
      </pattern>
    </defs>
    <path data-over className="film-over" />
    <path data-over className="film-over-hatch" fill={'url(#' + hatch + ')'} />
    <path d={seam} className="film-target" />
    {piece === 'back' && <g data-held-lock className="film-held-lock" style={{ opacity: 0 }}>
      <g transform={'translate(0 330) scale(' + (fontSize / 9).toFixed(3) + ')'}>
        <path d="M-9 -2V-9a9 9 0 0 1 18 0v7" />
        <rect x="-13" y="-2" width="26" height="20" rx="3" />
      </g>
      <text x="0" y={330 + fontSize * 3.6} textAnchor="middle" className="film-lbl film-held-label" style={{ fontSize: fontSize * .85 }}>HELD WITH 01 FRONT</text>
    </g>}
    {piece === 'front' && <>
      <path data-chest-line className="film-chest" />
      <rect x={-fontSize * 3.4} y={300 - fontSize * 1.05} width={fontSize * 6.8} height={fontSize * 1.6} rx="2" className="film-chest-box" />
      <text data-chest-value x="0" y={300 + fontSize * .34} textAnchor="middle" className="film-lbl film-chest-value" style={{ fontSize }}>530 MM</text>
      <text x="0" y={300 + fontSize * 2.1} textAnchor="middle" className="film-lbl film-verify-note" style={{ fontSize: fontSize * note }}>FLAT CHEST · ALLOWED 515–525</text>
      <text x="0" y={300 - fontSize * 2.6} textAnchor="middle" className="film-lbl film-verify-key" style={{ fontSize: fontSize * note }}>GREEN = TARGET 520</text>
      <text x="0" y={300 - fontSize * 1.55} textAnchor="middle" className="film-lbl film-verify-note" style={{ fontSize: fontSize * fine }}>DEVIATION DRAWN ×{EXAGGERATE}</text>
      {/* The cut line runs out from the centre along the hem and stops dead at the over-wide seams. */}
      <g data-cut className="film-cut" style={{ opacity: 0 }}>
        <path d="M-330 724H330" className="film-cut-track" />
        <path data-cut-run className="film-cut-run" />
        <path data-cut-stop className="film-cut-stop" />
        <text data-cut-label x="0" y={724 + fontSize * 1.55} textAnchor="middle" className="film-lbl film-cut-label" style={{ fontSize: fontSize * .8 }}>CUTTING BLOCKED</text>
      </g>
      <g data-stamp="hold" className="film-stamp film-stamp-hold" style={{ opacity: 0 }}>
        <g transform="rotate(-4 0 470)">
          <rect data-stamp-ink x={-fontSize * 6.4} y={470 - fontSize * 2.2} width={fontSize * 12.8} height={fontSize * 3.9} rx="3" className="film-stamp-ink" />
          <rect x={-fontSize * 6.4} y={470 - fontSize * 2.2} width={fontSize * 12.8} height={fontSize * 3.9} rx="3" />
          <text x="0" y={470 + fontSize * .1} textAnchor="middle" style={{ fontSize: fontSize * 2 }}>HOLD</text>
          <text data-stamp-sub x="0" y={470 + fontSize * 1.25} textAnchor="middle" style={{ fontSize: fontSize * .72 }}>+5 MM OVER LIMIT</text>
        </g>
      </g>
      <g data-stamp="ok" className="film-stamp film-stamp-ok" style={{ opacity: 0 }}>
        <rect x={-fontSize * 9} y={470 - fontSize * 2.2} width={fontSize * 18} height={fontSize * 3.9} rx="3" />
        <text x="0" y={470 + fontSize * .05} textAnchor="middle" style={{ fontSize: fontSize * 1.12 }}>WITHIN TOLERANCE</text>
        <text x="0" y={470 + fontSize * 1.25} textAnchor="middle" style={{ fontSize: fontSize * fine }}>PREPARED · TO PATTERNMAKER</text>
      </g>
    </>}
  </g>
}

function SheetBlock({ L }: { L: FilmLayout }) {
  const [x, y, w, h] = L.sheet
  const f = L.lbl
  const tall = L.name === 'tall'
  const sq = 100 * L.table.front.s
  const cells = tall
    ? [['SHEET', 'Crew-neck knit tee'], ['PIECES', '4 components · 5 cuts'], ['UNITS', 'mm · allowance incl.'], ['STATUS', 'Prepared illustration']]
    : [['PATTERN SHEET', 'Adult crew-neck knit tee'], ['PIECES', '4 components · 5 cuts'], ['UNITS', 'mm · seam allowance incl.'], ['PROPOSED OUTPUT', 'JSON · SVG · tiled PDF'], ['STATUS', 'Prepared illustration']]
  const cw = (w - sq - 24) / (tall ? 2 : cells.length)
  return <g data-sheet style={{ opacity: 0 }} className="film-sheet">
    <rect x={x} y={y} width={w} height={h} className="film-sheet-frame" />
    {cells.map(([k, v], i) => {
      const col = tall ? i % 2 : i
      const row = tall ? Math.floor(i / 2) : 0
      const cx = x + 12 + col * cw
      const cy = tall ? y + 22 + row * (h / 2) : y + h / 2 - f * .35
      return <g key={k}>
        <text x={cx} y={cy} className="film-lbl film-sheet-k" style={{ fontSize: f * (tall ? .9 : 1) }}>{k}</text>
        <text x={cx} y={cy + f * 1.5} className="film-sheet-v" style={{ fontSize: f * (tall ? .95 : 1.08) }}>{v}</text>
      </g>
    })}
    <g transform={'translate(' + (x + w - sq - 14) + ' ' + (y + (h - sq) / 2) + ')'}>
      <rect width={sq} height={sq} className="film-calib" />
      <path d={'M0 ' + sq / 2 + 'h' + sq + 'M' + sq / 2 + ' 0v' + sq} className="film-calib-cross" />
      {!tall && <text x={sq / 2} y={sq / 2 - 5} textAnchor="middle" className="film-lbl" style={{ fontSize: Math.min(f * .72, sq / 5.2) }}>100 MM</text>}
    </g>
  </g>
}

function Gauge() {
  const ticks = [510, 515, 520, 525, 530, 535]
  const x = (mm: number) => 20 + (mm - 510) * 20
  return <div className="film-gauge">
    <svg viewBox="0 0 540 92" aria-hidden="true">
      <rect x={x(515)} y="30" width={x(525) - x(515)} height="22" className="gauge-zone" />
      <path d={'M' + x(510) + ' 41H' + x(535)} className="gauge-axis" />
      {ticks.map((t) => <g key={t}>
        <path d={'M' + x(t) + ' 34v14'} className="gauge-axis" />
        <text x={x(t)} y="72" textAnchor="middle" className="gauge-tick">{t}</text>
      </g>)}
      <path d={'M' + x(520) + ' 22v40'} className="gauge-target" />
      <g className="gauge-marker"><path d="M0 18v46" /><path d="M-6 12h12L0 20Z" /></g>
    </svg>
    <dl className="film-readout">
      <div><dt>Target</dt><dd>{chestReview.target}</dd></div>
      <div><dt>Tolerance</dt><dd>{chestReview.tolerance} (515–525)</dd></div>
      <div><dt>Prepared export</dt><dd data-readout="export">{chestReview.measured}</dd></div>
      <div><dt>Deviation</dt><dd data-readout="deviation">{chestReview.deviation}</dd></div>
      <div data-readout-status data-status="hold"><dt>Status</dt><dd data-readout="status">HOLD · +5 mm beyond 525</dd></div>
    </dl>
    {/* The release path. A HOLD locks it; only the corrected export opens it. Illustration only. */}
    <div className="film-release" data-readout-status data-status="hold">
      <svg viewBox="0 0 16 16" aria-hidden="true" className="film-release-icon">
        <path className="film-release-shackle" d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2" />
        <rect x="3" y="7" width="10" height="7.5" rx="1.2" />
      </svg>
      <span className="film-release-to">Release · to patternmaker</span>
      <span className="film-release-state" data-readout="release">Blocked by HOLD</span>
      <span className="film-release-status" data-readout="status">HOLD · +5 mm beyond 525</span>
    </div>
  </div>
}
