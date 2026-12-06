/**
 * Scroll choreography for the 3.0 acts that sit inside the garment film (paperwork, record, six stations).
 * While they play, the film holds the finished tee at P_AT; the original film then resumes with its
 * scroll lengths unchanged. Everything here is a pure function of scroll progress.
 */
import { clamp, mix, ramp, track } from './timeline'

/** Share of the film's scroll given to the acts. */
export const HOLD = 0.4
/** Film progress held while the acts play: the stitched tee, just before the flats appear. */
export const P_AT = 0.121
export const A = P_AT * (1 - HOLD)

/** Global scroll progress P (0..1 across the pinned film) to the original film progress p. */
export const toFilm = (P: number) => P <= A ? P / (1 - HOLD) : P <= A + HOLD ? P_AT : P_AT + (P - A - HOLD) / (1 - HOLD)
/** Original film progress p to global scroll progress P. */
export const toGlobal = (p: number) => p <= P_AT ? p * (1 - HOLD) : A + HOLD + (p - P_AT) * (1 - HOLD)
export const holdU = (P: number) => clamp((P - A) / HOLD)
export const uToGlobal = (u: number) => A + HOLD * u

/** Resting positions (u within the hold) for each act, in order: paperwork, record, stations 01 to 06. */
export const ascRest = [0.205, 0.5, 0.575, 0.645, 0.715, 0.785, 0.855, 0.93] as const
export const ASC_COUNT = ascRest.length

/**
 * Where a pause between two stations settles: the resting P of the nearer station, or null when P is not
 * mid-pan. Used only to ease the drawing after scrolling stops; the page itself never moves.
 */
export function settleP(P: number): number | null {
  const u = holdU(P)
  const stops = ascRest.slice(2)
  if (u <= stops[0] || u >= stops[stops.length - 1]) return null
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i], b = stops[i + 1]
    if (u > a && u < b) {
      if (u - a <= 0.011 || b - u <= 0.011) return null
      return uToGlobal(u < (a + b) / 2 ? a : b)
    }
  }
  return null
}

/** The act under reading position u, or -1 outside the hold. */
export function actAt(u: number) {
  // The last station hands over at the midpoint of the bench fade, the same rule as the pans between stations.
  if (u <= 0.012 || u >= 0.975) return -1
  if (u < 0.225) return 0
  if (u < 0.54) return 1
  const stop = ascRest.slice(2)
  let k = 0
  for (let i = 1; i < stop.length; i++) if (u >= (stop[i - 1] + stop[i]) / 2) k = i
  return 2 + k
}

export interface SheetSpec { id: string; spread: [number, number]; plate: [number, number]; rot: number; depth: number; stagger: number }
/** Positions are percentages of the overlay box. */
export const sheets: SheetSpec[] = [
  { id: 'spec-a', spread: [20, 22], plate: [12, 26], rot: -5, depth: 0.7, stagger: 0 },
  { id: 'spec-b', spread: [50, 18], plate: [88, 26], rot: 4, depth: 1.25, stagger: 0.012 },
  { id: 'chart', spread: [80, 24], plate: [88, 50], rot: 3, depth: 0.9, stagger: 0.024 },
  { id: 'notes', spread: [16, 52], plate: [12, 50], rot: -3, depth: 1.35, stagger: 0.036 },
  { id: 'cost', spread: [46, 54], plate: [12, 74], rot: 5, depth: 0.8, stagger: 0.048 },
  { id: 'sample', spread: [80, 54], plate: [88, 74], rot: -4, depth: 1.1, stagger: 0.06 },
]
/** Fraying links between neighbouring sheets, in reading order. */
const chain: [number, number][] = [[0, 1], [1, 2], [2, 5], [5, 4], [4, 3]]
/** Centre of the plate, in percent, where the threads gather. */
const PLATE = [50, 46] as const
export const NODE_X = (k: number) => 14 + 14.4 * k

const sizes = new WeakMap<Element, { w: number; h: number }>()
function sizeOf(root: HTMLElement) {
  let s = sizes.get(root)
  if (!s) {
    const v = { w: root.clientWidth || 1, h: root.clientHeight || 1 }
    s = v
    sizes.set(root, v)
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(([e]) => { v.w = e.contentRect.width || 1; v.h = e.contentRect.height || 1 }).observe(root)
  }
  return s
}
const f = (n: number) => n.toFixed(1)
function ring(x: number, y: number, r: number) {
  return 'M' + f(x + r) + ' ' + f(y) + 'a' + r + ' ' + r + ' 0 1 0 ' + f(-2 * r) + ' 0a' + r + ' ' + r + ' 0 1 0 ' + f(2 * r) + ' 0'
}

/** Writes every animated value of the acts as CSS custom properties on the overlay root. */
export function paintAscension(stage: HTMLElement, P: number) {
  const root = stage.querySelector<HTMLElement>('[data-asc]')
  if (!root) return -1
  const u = holdU(P)
  const act = actAt(u)
  const set = (name: string, value: number) => root.style.setProperty(name, value.toFixed(4))

  // The overlay as a whole, and the tee behind it.
  const present = ramp(u, 0.004, 0.03) * (1 - ramp(u, 0.955, 0.995))
  set('--asc', present)
  stage.style.setProperty('--tee-dim', (ramp(u, 0.01, 0.12) * (1 - ramp(u, 0.93, 0.99))).toFixed(4))

  // Act II: the sheets peel off the tee and drift apart, then are gathered by the threads.
  const gather = ramp(u, 0.215, 0.31)
  set('--gather', gather)
  set('--fray', ramp(u, 0.1, 0.19) * (1 - gather))
  sheets.forEach((s, i) => {
    const peel = ramp(u, 0.012 + s.stagger, 0.15 + s.stagger)
    const px = mix(50, s.spread[0], peel)
    const py = mix(50, s.spread[1], peel)
    const x = mix(px, s.plate[0], gather)
    const y = mix(py, s.plate[1], gather)
    const drift = Math.sin(u * 14 + i * 1.7) * 0.5 * peel * (1 - gather) * s.depth
    set('--sx' + i, x + drift)
    set('--sy' + i, y + drift * 0.6)
    set('--sr' + i, mix(0, s.rot, peel) * (1 - gather * 0.85))
    set('--ss' + i, mix(0.42, 1, peel) * mix(1, 0.52, gather) * (1 + (s.depth - 1) * 0.1))
    set('--so' + i, ramp(u, 0.008 + s.stagger, 0.05 + s.stagger) * (1 - ramp(u, 0.5, 0.54)))
  })
  set('--ev1', ramp(u, 0.115, 0.145) * (1 - ramp(u, 0.215, 0.245)))
  set('--ev2', ramp(u, 0.145, 0.175) * (1 - ramp(u, 0.215, 0.245)))
  set('--ev3', ramp(u, 0.175, 0.205) * (1 - ramp(u, 0.215, 0.245)))

  // Act III: the record unfolds, rows are stamped, flags rise, a person confirms.
  set('--plate', ramp(u, 0.258, 0.31))
  set('--rows', ramp(u, 0.31, 0.39))
  set('--flags', ramp(u, 0.385, 0.45))
  set('--confirm', ramp(u, 0.45, 0.5))
  set('--threads', ramp(u, 0.5, 0.545))
  set('--lead', ramp(u, 0.5, 0.53) * (1 - ramp(u, 0.536, 0.56)))
  // After the record, it shrinks to a ghost at the left edge while the bench passes.
  // The record leaves first (shrinking toward its place at the left edge), then the bench fades in,
  // so the cream record never sits over a station's text.
  const ghost = ramp(u, 0.503, 0.55)
  set('--ghost', ghost)
  set('--thread-out', ramp(u, 0.21, 0.3) * (1 - ramp(u, 0.5, 0.545)))

  // Act IV: the bench pans across six stations.
  // Each station holds briefly around its resting stop; most of the distance between stations is the pan,
  // so a station slides in at a pace the eye can follow. The caption switches at the midpoint of the pan.
  const rest = ascRest.slice(2)
  const bx = track(u, [[0.53, 0] as const, ...rest.flatMap((r, k) => [[r - 0.011, k] as const, [r + 0.011, k] as const]), [1, 5] as const])
  set('--bx', bx)
  const bench = ramp(u, 0.538, 0.576) * (1 - ramp(u, 0.955, 0.995))
  stage.style.setProperty('--bench', bench.toFixed(4))
  for (let i = 0; i < 6; i++) set('--st' + i, clamp(1 - Math.abs(bx - i) * 1.7))
  // Station captions are drawn from the same bench position as the panels, frame by frame: a caption is full
  // while its panel is the one in front and gone by the pan midpoint, where the next one takes over.
  // No CSS timing, so a fast or reversed scroll can never leave one module's caption beside another's panel.
  const benchIn = clamp(bench * 2 - 1)
  for (let i = 0; i < 6; i++) stage.style.setProperty('--sc' + i, (clamp((0.5 - Math.abs(bx - i)) * 3.2) * benchIn).toFixed(4))
  for (let i = 0; i < 6; i++) set('--ret' + i, ramp(bx, i - 0.35, i + 0.1))

  // Threads are drawn in pixels from the sheets' current positions.
  const { w, h } = sizeOf(root)
  const sx = (i: number) => parseFloat(root.style.getPropertyValue('--sx' + i)) / 100 * w
  const sy = (i: number) => parseFloat(root.style.getPropertyValue('--sy' + i)) / 100 * h
  const fray = ramp(u, 0.1, 0.19) * (1 - gather)
  chain.forEach(([a, b], k) => {
    const el = root.querySelector<SVGPathElement>('[data-fray="' + k + '"]')
    if (!el) return
    const ax = sx(a), ay = sy(a), bx = sx(b), by = sy(b)
    const dx = bx - ax, dy = by - ay
    const m = 0.4
    const d = 'M' + f(ax) + ' ' + f(ay) + 'L' + f(ax + dx * m) + ' ' + f(ay + dy * m) + ring(ax + dx * m, ay + dy * m, 4)
      + 'M' + f(bx) + ' ' + f(by) + 'L' + f(bx - dx * m) + ' ' + f(by - dy * m) + ring(bx - dx * m, by - dy * m, 4)
    el.setAttribute('d', d)
    el.style.opacity = fray.toFixed(3)
  })
  const px = PLATE[0] / 100 * w, py = PLATE[1] / 100 * h
  sheets.forEach((_, i) => {
    const el = root.querySelector<SVGPathElement>('[data-thread="' + i + '"]')
    if (!el) return
    const x = sx(i), y = sy(i)
    el.setAttribute('d', 'M' + f(x) + ' ' + f(y) + 'Q' + f((x + px) / 2) + ' ' + f(Math.min(y, py) - h * 0.1) + ' ' + f(px) + ' ' + f(py))
    el.style.strokeDashoffset = (1 - ramp(u, 0.225 + i * 0.006, 0.3 + i * 0.006)).toFixed(3)
  })
  for (let k = 0; k < 6; k++) {
    const el = root.querySelector<SVGPathElement>('[data-out="' + k + '"]')
    if (!el) continue
    const nx = NODE_X(k) / 100 * w
    el.setAttribute('d', 'M' + f(px) + ' ' + f(h * 0.8) + 'C' + f(px) + ' ' + f(h * 0.9) + ' ' + f(nx) + ' ' + f(h * 0.86) + ' ' + f(nx) + ' ' + f(h * 0.94))
    el.style.strokeDashoffset = (1 - ramp(u, 0.5 + k * 0.003, 0.527 + k * 0.003)).toFixed(3)
  }

  if (root.dataset.act !== String(act)) root.dataset.act = String(act)
  stage.dataset.asc = act >= 0 ? 'on' : 'off'
  return act
}

export interface Station {
  code: string
  name: string
  title: string
  inLine: string
  forLine: string
  doesLine: string
  outLine: string
  humanLine: string
}

export const stations: Station[] = [
  { code: '01', name: 'Specification Intelligence', title: 'Compare revisions, field by field.',
    inLine: 'Buyer pack rev A and rev B: PDF, tables, comments.',
    forLine: 'Values are re-keyed between files; units mix; a comment leaves its basis unstated.',
    doesLine: 'Proposed: read fields with page and cell links, diff the revisions, flag conflicts and ambiguity.',
    outLine: 'A revision diff and an issue list tied to the source: body 680 → 690 mm, sleeve 200 → 205 mm, one unit conflict, one ambiguity.',
    humanLine: 'A person confirms every field. The ambiguous comment is not guessed.' },
  { code: '02', name: 'Sample Verification Intelligence', title: 'Hold a measured sample to its revision.',
    inLine: 'Confirmed record rev B and a recorded physical sample.',
    forLine: 'Samples are checked by eye, against the wrong revision, or mixed with pattern-export numbers.',
    doesLine: 'Proposed: tolerance arithmetic, revision binding, PASS or HOLD per measurement.',
    outLine: 'Correction report. Sleeve 213 vs 205 ± 5: +8 mm, 3 mm over the limit, HOLD. Body 692 vs 690 ± 10: within.',
    humanLine: 'A person approves or waives. A waiver records who and why.' },
  { code: '03', name: 'Cost Intelligence', title: 'See what a change could cost.',
    inLine: 'The confirmed revision and inputs typed by a person.',
    forLine: 'The cost of a revision is guessed, or one event is counted twice.',
    doesLine: 'Proposed: an auditable ledger with six separate value classes and visible formulas.',
    outLine: 'Estimated cost, potential exposure, freed capacity and hypothetical saving. Actual and avoided stay empty until a real event is recorded.',
    humanLine: 'A person enters and signs off every input.' },
  { code: '04', name: 'Grading and Measurement Intelligence', title: 'Catch a size table that drifts.',
    inLine: 'A size table: S 500, M 520, L 540, XL 565, XXL 585 mm half chest.',
    forLine: 'An increment breaks the stated rule and nobody sees it until a size set is cut.',
    doesLine: 'Proposed: a document-level progression and unit check. Not geometric grading. Monte Carlo only as a labelled scenario with stated distributions.',
    outLine: 'One flag: L to XL is +25 mm where the rule is +20 mm.',
    humanLine: 'A person accepts or rejects each correction. The table is never edited silently.' },
  { code: '05', name: 'Fabric and Consumption Intelligence', title: 'Check a layout, then compare placements.',
    inLine: 'Piece areas, fabric width, stated assumptions.',
    forLine: 'A marker is accepted without an independent check; consumption is a guess.',
    doesLine: 'Proposed: an independent containment, overlap and quantity check and an area-based estimate. Predicting consumption needs data that does not exist yet.',
    outLine: 'Two prepared placements of the same five pieces on the same width, drawn to proportion. Not an executed optimization. No saving is claimed.',
    humanLine: 'A person approves the layout.' },
  { code: '06', name: 'Generalized Pattern Engineering Intelligence', title: 'Compile pieces, then re-read the file.',
    inLine: 'The confirmed record, visible cues from flats, a garment block to be qualified.',
    forLine: 'Pieces drafted from a specification can break at seams, notches or scale.',
    doesLine: 'Proposed: compile from a typed recipe, then an independent verifier re-reads the exported file.',
    outLine: 'Front, back, two sleeves and a neckband, with closure, seam, notch and scale checks listed as proposed. Initial scope: one tee.',
    humanLine: 'Approval is bound to the exact file. The next scenes show this module.' },
]

export interface AscCaption { kicker: string; title: string; body: string; note?: string }
export const ascCaptions: AscCaption[] = [
  { kicker: '02 · The paperwork', title: 'The tee is only what you can see.',
    body: 'Behind one garment sit a buyer specification, a measurement chart, construction notes, revisions, a cost sheet and a sample report. Today they pass between people as separate files.',
    note: 'This is evidence that the handoffs are fragile. It does not show how often a tool would catch an error, or what it would save.' },
  { kicker: '03 · Confirmed Garment Record', title: 'One record. Every field traced.',
    body: 'A proposed reader would only propose. A person confirms each field. Revision changes, a unit conflict and an ambiguous comment stop at a person instead of passing through.',
    note: 'Prepared illustration: authored text, not extraction output.' },
  ...stations.map((s) => ({ kicker: '04 · Station ' + s.code + ' · ' + s.name, title: s.title, body: s.forLine })),
]
