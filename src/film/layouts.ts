export type PieceId = 'back' | 'front' | 'left' | 'right' | 'band'
export interface Pose { x: number; y: number; s: number }
export type Box = readonly [number, number, number, number]

export interface FilmLayout {
  name: 'wide' | 'tall'
  world: readonly [number, number]
  hero: Pose
  flatFront: Pose
  flatBack: Pose
  explode: Pose
  table: Record<PieceId, Pose>
  camera: readonly (readonly [number, Box])[]
  sheet: Box
  /** Label size in world units. */
  lbl: number
}

const wideWorld = [0, 0, 1000, 740] as const
const tallWorld = [0, 0, 600, 760] as const

export const layouts: Record<'wide' | 'tall', FilmLayout> = {
  wide: {
    name: 'wide',
    world: [1000, 740],
    hero: { x: 505, y: 376, s: .74 },
    flatFront: { x: 268, y: 372, s: .5 },
    flatBack: { x: 738, y: 372, s: .5 },
    explode: { x: 500, y: 380, s: .6 },
    table: {
      front: { x: 207, y: 333, s: .58 },
      back: { x: 546, y: 333, s: .58 },
      left: { x: 842, y: 199, s: .58 },
      right: { x: 842, y: 356, s: .58 },
      band: { x: 842, y: 470, s: .58 },
    },
    camera: [
      [0, wideWorld], [.06, wideWorld], [.1, [380, 46, 520, 403]], [.118, [380, 46, 520, 403]], [.15, wideWorld],
      // A slow dolly in while the garment comes apart, easing back out as the pieces land.
      [.37, wideWorld], [.47, [8, 16, 972, 719]], [.5, [8, 16, 972, 719]], [.565, wideWorld],
      [.745, wideWorld], [.8, [24, 84, 700, 518]], [.94, [24, 84, 700, 518]], [.99, wideWorld],
    ],
    sheet: [40, 580, 920, 118],
    lbl: 11.5,
  },
  tall: {
    name: 'tall',
    world: [600, 760],
    hero: { x: 300, y: 372, s: .68 },
    flatFront: { x: 300, y: 222, s: .4 },
    flatBack: { x: 300, y: 560, s: .4 },
    explode: { x: 300, y: 380, s: .5 },
    table: {
      front: { x: 152, y: 236, s: .42 },
      back: { x: 448, y: 236, s: .42 },
      left: { x: 152, y: 478, s: .42 },
      right: { x: 448, y: 478, s: .42 },
      band: { x: 300, y: 568, s: .42 },
    },
    camera: [
      [0, tallWorld], [.06, tallWorld], [.1, [120, 46, 360, 451]], [.118, [120, 46, 360, 451]], [.15, tallWorld],
      [.37, tallWorld], [.47, [-16, 23, 564, 714]], [.5, [-16, 23, 564, 714]], [.565, tallWorld],
      [.745, tallWorld], [.8, [-30, 50, 364, 400]], [1, [-30, 50, 364, 400]],
    ],
    sheet: [14, 612, 572, 132],
    lbl: 20,
  },
}

export const tallQuery = '(max-width: 56rem), (max-aspect-ratio: 1/1)'
