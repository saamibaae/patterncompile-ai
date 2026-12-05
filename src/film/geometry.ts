/**
 * Prepared presentation geometry for the Round 1 garment film.
 *
 * Every coordinate below is hand-authored in near-millimetre units for one adult
 * crew-neck knit tee laid flat, drafted to the revision B values in ST-014
 * (src/content/prepared.ts): body 690 mm from the high point of shoulder, sleeve 205 mm,
 * chest 520 mm flat, 10 mm seam allowance and a 25 mm hem. It is a schematic, not a qualified block. Nothing here drafts, grades
 * or measures anything at runtime: the film only interpolates between these
 * fixed drawings.
 */

export type Pt = readonly [number, number]
/** A closed outline: a start point followed by cubic segments. */
export interface Outline { start: Pt; segs: readonly (readonly number[])[] }

type Seg = readonly ['L', number, number] | readonly ['C', number, number, number, number, number, number]

function outline(start: Pt, ...parts: Seg[]): Outline {
  let [x, y] = start
  const segs = parts.map((part) => {
    if (part[0] === 'L') {
      const [, nx, ny] = part
      const seg = [x + (nx - x) / 3, y + (ny - y) / 3, x + (nx - x) * 2 / 3, y + (ny - y) * 2 / 3, nx, ny]
      x = nx; y = ny
      return seg
    }
    const [, ...rest] = part
    x = rest[4]; y = rest[5]
    return rest
  })
  return { start, segs }
}

export function toPath({ start, segs }: Outline, dx = 0, dy = 0) {
  const r = (n: number) => Math.round(n * 10) / 10
  return 'M' + r(start[0] - dx) + ' ' + r(start[1] - dy) + segs.map((s) =>
    'C' + r(s[0] - dx) + ' ' + r(s[1] - dy) + ' ' + r(s[2] - dx) + ' ' + r(s[3] - dy) + ' ' + r(s[4] - dx) + ' ' + r(s[5] - dy)).join('') + 'Z'
}

/** Interpolates two outlines with matching segment counts, both re-centred on their anchors. */
export function morph(a: Outline, aAnchor: Pt, b: Outline, bAnchor: Pt, t: number) {
  const r = (n: number) => Math.round(n * 10) / 10
  const m = (p: number, q: number) => r(p + (q - p) * t)
  const start = 'M' + m(a.start[0] - aAnchor[0], b.start[0] - bAnchor[0]) + ' ' + m(a.start[1] - aAnchor[1], b.start[1] - bAnchor[1])
  return start + a.segs.map((s, i) => {
    const o = b.segs[i]
    return 'C' + m(s[0] - aAnchor[0], o[0] - bAnchor[0]) + ' ' + m(s[1] - aAnchor[1], o[1] - bAnchor[1]) + ' '
      + m(s[2] - aAnchor[0], o[2] - bAnchor[0]) + ' ' + m(s[3] - aAnchor[1], o[3] - bAnchor[1]) + ' '
      + m(s[4] - aAnchor[0], o[4] - bAnchor[0]) + ' ' + m(s[5] - aAnchor[1], o[5] - bAnchor[1])
  }).join('') + 'Z'
}

/* ---------- Finished garment (front view, laid flat) ---------- */

/** Front body seamline. `e` widens the side seams (presentation only). */
export const frontSeam = (e = 0) => outline([-100, 6],
  ['L', -230, 40], ['C', -218, 120, -228, 250, -260 - e, 280], ['L', -260 - e, 690], ['L', 260 + e, 690],
  ['L', 260 + e, 280], ['C', 228, 250, 218, 120, 230, 40], ['L', 100, 6], ['C', 96, 145, -96, 145, -100, 6])

export const backSeam = (e = 0) => outline([-100, 6],
  ['L', -230, 40], ['C', -218, 120, -228, 250, -260 - e, 280], ['L', -260 - e, 690], ['L', 260 + e, 690],
  ['L', 260 + e, 280], ['C', 228, 250, 218, 120, 230, 40], ['L', 100, 6], ['C', 96, 30, -96, 30, -100, 6])

/** The worn garment, laid flat: side seams ease in slightly and the hem relaxes. */
export const frontCloth = outline([-100, 6],
  ['L', -230, 40], ['C', -218, 120, -228, 250, -260, 280], ['C', -266, 420, -252, 570, -258, 692], ['C', -120, 702, 120, 702, 258, 692],
  ['C', 252, 560, 266, 420, 260, 280], ['C', 228, 250, 218, 120, 230, 40], ['L', 100, 6], ['C', 96, 145, -96, 145, -100, 6])

export const backCloth = outline([-100, 6],
  ['L', -230, 40], ['C', -218, 120, -228, 250, -260, 280], ['C', -266, 420, -252, 570, -258, 692], ['C', -120, 702, 120, 702, 258, 692],
  ['C', 252, 560, 266, 420, 260, 280], ['C', 228, 250, 218, 120, 230, 40], ['L', 100, 6], ['C', 96, 30, -96, 30, -100, 6])

/** Left sleeve seen folded along its top crease, as it lies on the garment. */
export const sleeveCloth = outline([-230, 40],
  ['C', -218, 120, -228, 250, -260, 280], ['L', -330.6, 297.5], ['L', -415, 138.5], ['L', -415, 138.5], ['L', -230, 40])

/** The visible front crescent of the rib neckband. */
export const bandCloth = outline([-100, 6],
  ['C', -96, 145, 96, 145, 100, 6], ['L', 80, -2], ['C', 76, 112, -76, 112, -80, -2])

/* ---------- Pattern pieces (cut lines, seam allowance included) ---------- */

export const frontCut = (e = 0) => outline([-104, -4],
  ['L', -240, 30], ['C', -228, 118, -238, 252, -270 - e, 282], ['L', -270 - e, 715], ['L', 270 + e, 715],
  ['L', 270 + e, 282], ['C', 238, 252, 228, 118, 240, 30], ['L', 104, -4], ['C', 100, 130, -100, 130, -104, -4])

export const backCut = (e = 0) => outline([-104, -4],
  ['L', -240, 30], ['C', -228, 118, -238, 252, -270 - e, 282], ['L', -270 - e, 715], ['L', 270 + e, 715],
  ['L', 270 + e, 282], ['C', 238, 252, 228, 118, 240, 30], ['L', 104, -4], ['C', 100, 14, -100, 14, -104, -4])

/** Sleeve opened flat around its cap. Segment order matches `sleeveCloth`. */
export const sleeveCut = outline([0, 0],
  ['C', -56, 2, -136, 110, -196, 118], ['L', -183, 240], ['L', 183, 240], ['L', 196, 114], ['C', 144, 98, 64, -2, 0, 0])

export const sleeveSeamline = 'M0 10C-58 10-132 106-185 117L-174 215H174L185 117C132 106 58 10 0 10Z'

/** Rib strip, folded lengthwise when sewn. Segment order matches `bandCloth`. */
export const bandCut = outline([-190, -26],
  ['C', -63, -26, 63, -26, 190, -26], ['L', 190, 26], ['C', 63, 26, -63, 26, -190, 26])

/* ---------- Stitching and construction detail on the finished garment ---------- */

export const stitches = {
  shoulders: 'M-100 6-230 40M100 6 230 40',
  armholes: 'M-230 40C-218 120-228 250-260 280M230 40C218 120 228 250 260 280',
  neckSeam: 'M-100 6C-96 145 96 145 100 6',
  ribTicks: Array.from({ length: 15 }, (_, i) => {
    const t = (i + 1) / 16
    const u = 1 - t
    const ox = u * u * u * -100 + 3 * u * u * t * -96 + 3 * u * t * t * 96 + t * t * t * 100
    const oy = u * u * u * 6 + 3 * u * u * t * 145 + 3 * u * t * t * 145 + t * t * t * 6
    const ix = ox * .8
    const iy = oy * .8 - 2
    return 'M' + Math.round(ox) + ' ' + Math.round(oy) + 'L' + Math.round(ix) + ' ' + Math.round(iy)
  }).join(''),
  hem: 'M-260 662H260M-260 670H260',
  sleeveHems: 'M-398 130-314 289M-392 126-308 285M398 130 314 289M392 126 308 285',
  centre: 'M0 120V690',
}

/** Back neck rib, visible through the neck opening. */
export const backRib = 'M-80-2C-76 22 76 22 80-2'

/* ---------- Drafting detail drawn on each piece once it lands ---------- */

export const draftDetail = {
  front: {
    notches: 'M-226 160h12M226 160h-12M0 96v12M0 698v12',
    grain: 'M0 200V570M-7 212 0 200 7 212M-7 558 0 570 7 558',
  },
  back: {
    notches: 'M-228 154h12M-229 168h12M228 154h-12M229 168h-12M0 14v12M0 698v12',
    grain: 'M0 160V570M-7 172 0 160 7 172M-7 558 0 570 7 558',
  },
  sleeve: {
    notches: 'M0 0v12M-112 64l9 7M108 60l-9 7M118 68l-9 7',
    grain: 'M0 36V128M-7 48 0 36 7 48M-7 116 0 128 7 116', // ends above the piece label, never through it
  },
  band: {
    notches: 'M-95-26v10M0-26v10M95-26v10',
    fold: 'M-182 0H182',
    seam: 'M-183-19H183V19H-183Z',
    grain: 'M-150-14V14M-155-6-150-14-145-6M-155 6-150 14-145 6',
  },
}

export const anchors = {
  body: [0, 340] as Pt,
  sleeveCloth: [-320, 170] as Pt,
  sleeveCut: [0, 118] as Pt,
  bandCloth: [0, 58] as Pt,
  bandCut: [0, 0] as Pt,
}
