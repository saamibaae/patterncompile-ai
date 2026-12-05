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
export const beats = [0, .055, .13, .215, .29, .37, .49, .585, .66, .74, .875] as const
export const beatAt = (p: number) => beats.reduce<number>((active, start, index) => p >= start ? index : active, 0)
/** A resting progress inside each beat, used by the stage buttons and reduced motion. */
export const beatRest = [.02, .105, .19, .265, .345, .455, .578, .635, .715, .83, .993] as const

export const acts = [
  { label: 'Garment', beat: 0, range: '01' },
  { label: 'Inputs', beat: 2, range: '02–03' },
  { label: 'Confirm', beat: 4, range: '04' },
  { label: 'Decompose', beat: 5, range: '05–06' },
  { label: 'Draft', beat: 7, range: '07–08' },
  { label: 'Verify', beat: 9, range: '09–10' },
] as const

export const T = {
  flatsIn: [.13, .2] as const,
  flatsOut: [.37, .44] as const,
  explode: [[.37, 0], [.435, 1], [.49, 1], [.56, 0]] as const,
  unfold: [.425, .475] as const,
  lightSwitch: .559,
  lamp: [.553, .565] as const,
  light: [[.5, 0], [.585, 1]] as const,
  // The small pieces are placed one at a time over the still-open garment (right sleeve first, to free
  // its slot), then the two body panels slide into place, so no two pieces cross in the air.
  flights: { right: [.49, .522], left: [.494, .546], band: [.502, .55], back: [.515, .556], front: [.518, .558] } as const,
  stitchDraw: [.06, .125] as const,
  fabricDrain: [.122, .192] as const,
  callouts: [.225, .27] as const,
  dims: [.3, .345] as const,
  detail: [.59, .645] as const,
  sheet: [.665, .71] as const,
  hold: [.75, .79] as const,
  measure: [.765, .805] as const,
  holdStamp: [.806, .822] as const,
  correct: [.885, .925] as const,
  // The verifier re-reads the corrected export; only a passing recheck clears the HOLD.
  recheck: [.93, .962] as const,
}
