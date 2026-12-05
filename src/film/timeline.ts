/** Scroll choreography for the garment film. Progress `p` runs 0 to 1 across the pinned section. */

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v))
export const smooth = (t: number) => t * t * (3 - 2 * t)
export const ramp = (p: number, a: number, b: number) => smooth(clamp((p - a) / (b - a)))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t

/** Piecewise smooth interpolation through [progress, value] stops. */
export function track(p: number, stops: readonly (readonly [number, number])[]) {
  if (p <= stops[0][0]) return stops[0][1]
  for (let i = 1; i < stops.length; i++) {
    const [p1, v1] = stops[i]
    if (p <= p1) {
      const [p0, v0] = stops[i - 1]
      return mix(v0, v1, smooth((p - p0) / Math.max(1e-6, p1 - p0)))
    }
  }
  return stops[stops.length - 1][1]
}

export function trackVec<T extends readonly number[]>(p: number, stops: readonly (readonly [number, T])[]): number[] {
  return stops[0][1].map((_, i) => track(p, stops.map(([q, v]) => [q, v[i]] as const)))
}

/** Beat boundaries. Each beat owns one caption. */
export const beats = [0, .055, .13, .215, .29, .37, .47, .58, .66, .74, .865] as const
export const beatAt = (p: number) => beats.reduce<number>((active, start, index) => p >= start ? index : active, 0)
/** A resting progress inside each beat, used by the stage buttons and reduced motion. */
export const beatRest = [.02, .105, .19, .265, .345, .44, .56, .64, .72, .83, .993] as const

export const acts = [
  { label: 'Garment', beat: 0 },
  { label: 'Inputs', beat: 2 },
  { label: 'Confirm', beat: 4 },
  { label: 'Decompose', beat: 5 },
  { label: 'Draft', beat: 7 },
  { label: 'Verify', beat: 9 },
] as const

export const T = {
  flatsIn: [.13, .2] as const,
  flatsOut: [.37, .44] as const,
  explode: [[.37, 0], [.44, 1], [.5, 1], [.565, 0]] as const,
  light: [[.5, 0], [.585, 1]] as const,
  flights: { back: [.47, .555], front: [.475, .56], left: [.485, .575], right: [.49, .58], band: [.5, .585] } as const,
  stitchDraw: [.06, .125] as const,
  fabricOut: [[.125, 1], [.185, 0]] as const,
  callouts: [.225, .27] as const,
  dims: [.3, .345] as const,
  detail: [.59, .645] as const,
  sheet: [.665, .71] as const,
  hold: [.75, .79] as const,
  correct: [.88, .93] as const,
}
