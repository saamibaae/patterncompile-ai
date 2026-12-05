/**
 * ST-014: the prepared integrated scenario for the Round 1 site (PatternCompile-AI 3.0 specification, section 3).
 * Every value is an authored illustration. None is AI output, a factory record or a measurement.
 * Only the 520 ± 5 mm target, the 530 mm export and the resulting +10 mm / +5 mm / HOLD are the established Round 1 example.
 */
export const st014 = {
  id: 'ST-014',
  label: 'Adult crew-neck short-sleeve knit tee',
  chest: { target: 520, tol: 5 },
  body: { revA: 680, revB: 690, sampleTol: 10 },
  sleeve: { revA: 200, revB: 205, tol: 5 },
  toleranceUnits: { revA: '± 5 mm', revB: '± 1/2 in' },
  ambiguousComment: 'chest 1/2 in more',
  exportChest: 530,
  sample: { sleeve: 213, body: 692 },
  grading: { sizes: ['S', 'M', 'L', 'XL', 'XXL'], halfChest: [500, 520, 540, 565, 585], rule: 20 },
} as const

export const chestHold = {
  fromTarget: st014.exportChest - st014.chest.target,
  upperLimit: st014.chest.target + st014.chest.tol,
  aboveUpperLimit: st014.exportChest - (st014.chest.target + st014.chest.tol),
}

export const sleeveHold = {
  fromTarget: st014.sample.sleeve - st014.sleeve.revB,
  upperLimit: st014.sleeve.revB + st014.sleeve.tol,
  aboveUpperLimit: st014.sample.sleeve - (st014.sleeve.revB + st014.sleeve.tol),
}

export const bodyCheck = {
  fromTarget: st014.sample.body - st014.body.revB,
  withinTolerance: Math.abs(st014.sample.body - st014.body.revB) <= st014.body.sampleTol,
}

export const gradingIncrements = st014.grading.halfChest.slice(1).map((v, i) => v - st014.grading.halfChest[i])
export const gradingFlagIndex = gradingIncrements.findIndex((v) => v !== st014.grading.rule)
