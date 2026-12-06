/**
 * Scenario inputs and arithmetic for the commercial illustration (3.0 commercial feasibility, sections 5.1 to 5.3).
 * Every input is an assumption. Every output is a modeled scenario result. None is measured, and no customer,
 * quote, pilot or payment exists. Currency is BDT per site-month.
 */
export const pricing = { pilot: 25000, review: 12000, full: 20000 } as const
export type ScenarioId = 'conservative' | 'base' | 'optimistic' | 'adverse'

export interface Scenario {
  styles: number
  tees: number
  revisions: number
  samples: number
  gradedShare: number
  minutes: { intake: number; draft: number; sample: number; grading: number; cost: number }
  rate: number
  poolPerStyle: number
  failurePerStyle: number
  otherCost: number
  /** Net minutes per eligible tee in the earlier tee-only concept (kept only to reproduce its published value). */
  v2Minutes: number
}

export const scenarios: Record<ScenarioId, Scenario> = {
  conservative: { styles: 60, tees: 50, revisions: 0.5, samples: 2, gradedShare: 0.6, minutes: { intake: 2, draft: 3, sample: 1, grading: 1, cost: 0 }, rate: 300, poolPerStyle: 4, failurePerStyle: 7, otherCost: 8000, v2Minutes: 5 },
  base: { styles: 150, tees: 120, revisions: 1, samples: 3, gradedShare: 0.7, minutes: { intake: 7, draft: 8, sample: 3, grading: 4, cost: 3 }, rate: 450, poolPerStyle: 75, failurePerStyle: 5, otherCost: 8000, v2Minutes: 15 },
  optimistic: { styles: 250, tees: 160, revisions: 1.5, samples: 3, gradedShare: 0.8, minutes: { intake: 14, draft: 16, sample: 6, grading: 8, cost: 6 }, rate: 600, poolPerStyle: 150, failurePerStyle: 10, otherCost: 8000, v2Minutes: 30 },
  adverse: { styles: 40, tees: 30, revisions: 0.3, samples: 2, gradedShare: 0.6, minutes: { intake: 0, draft: 0, sample: 0.5, grading: 0.5, cost: 0 }, rate: 300, poolPerStyle: 1.25, failurePerStyle: 12, otherCost: 10000, v2Minutes: 0 },
}

export function model(s: Scenario) {
  const hour = (events: number, minutes: number) => events * minutes / 60 * s.rate
  const time = {
    intake: hour(s.styles * (1 + s.revisions), s.minutes.intake),
    sample: hour(s.styles * s.samples, s.minutes.sample),
    grading: hour(s.styles * s.gradedShare, s.minutes.grading),
    cost: hour(s.styles * s.revisions, s.minutes.cost),
    draft: hour(s.tees, s.minutes.draft),
  }
  const pool = s.styles * s.poolPerStyle
  const failure = s.styles * s.failurePerStyle
  const teePool = s.tees * s.poolPerStyle
  const teeFailure = s.tees * s.failurePerStyle
  const review = time.intake + time.sample + time.grading + time.cost + 0.7 * pool - 0.7 * failure
  const engineering = time.draft + 0.3 * teePool - 0.3 * teeFailure
  const full = review + engineering
  const v2 = hour(s.tees, s.v2Minutes) + teePool - teeFailure
  const breakEven = (fee: number, value: number) => value > 0 ? Math.round((fee + s.otherCost) / value * s.styles) : null
  return {
    review: Math.round(review),
    full: Math.round(full),
    netReview: Math.round(review - pricing.review - s.otherCost),
    netFull: Math.round(full - pricing.full - s.otherCost),
    breakEvenReview: breakEven(pricing.review, review),
    breakEvenFull: breakEven(pricing.full, full),
    cashOnlyFull: Math.round(0.7 * pool - 0.7 * failure + 0.3 * teePool - 0.3 * teeFailure),
    cashNetFull: Math.round(0.7 * pool - 0.7 * failure + 0.3 * teePool - 0.3 * teeFailure - pricing.full - s.otherCost),
    timeFull: Math.round(time.intake + time.sample + time.grading + time.cost + time.draft),
    v2wedge: Math.round(v2),
  }
}

export const results = {
  conservative: model(scenarios.conservative),
  base: model(scenarios.base),
  optimistic: model(scenarios.optimistic),
  adverse: model(scenarios.adverse),
}

/** Figures published in the commercial feasibility document; the check script fails the build if the model drifts from them. */
export const published = {
  conservative: { review: 1554, full: 2259, netReview: -18446, netFull: -25741, breakEvenReview: 772, breakEvenFull: 744, v2wedge: 1100 },
  base: { review: 39750, full: 49470, netReview: 19750, netFull: 21470, breakEvenReview: 75, breakEvenFull: 85, v2wedge: 21900 },
  optimistic: { review: 195500, full: 227820, netReview: 175500, netFull: 199820, breakEvenReview: 26, breakEvenFull: 31, v2wedge: 70400 },
  adverse: { review: -41, full: -138, netReview: -22041, netFull: -30138, breakEvenReview: null, breakEvenFull: null, v2wedge: -322 },
} as const
