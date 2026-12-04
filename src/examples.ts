export type SketchKind = 'tee' | 'long' | 'drape'
export type Outcome = 'review' | 'discrepancy' | 'abstain'

export const prototypeNotice = 'Illustrative prototype — functional AI and manufacturing algorithms will be developed during the authorized competition build period.'

export type Example = {
  id: string
  label: string
  sketch: SketchKind
  outcome: Outcome
  category: string
  sleeve: string
  neckline: string
  fabric: string
  constraints: string
  measurements: Record<string, string>
  pieces: readonly [string, string, string, string] | null
}

export const examples: Example[] = [
  {
    id: 'crew', label: 'Crew-neck tee', sketch: 'tee', outcome: 'review',
    category: 'Knit top', sleeve: 'Short set-in', neckline: 'Crew neck',
    fabric: 'Cotton jersey', constraints: '150 cm usable width · lengthwise grain',
    measurements: { 'Body chest': '96 cm', 'Finished chest': '104 cm', 'Body length': '68 cm', 'Sleeve length': '21 cm' },
    pieces: ['Front', 'Back', 'Sleeve pair', 'Neckband'],
  },
  {
    id: 'long', label: 'Long-sleeve tee', sketch: 'long', outcome: 'review',
    category: 'Knit top', sleeve: 'Long set-in', neckline: 'V-neck',
    fabric: 'Cotton interlock', constraints: '145 cm usable width · lengthwise grain',
    measurements: { 'Body chest': '100 cm', 'Finished chest': '108 cm', 'Body length': '70 cm', 'Sleeve length': '59 cm' },
    pieces: ['Front', 'Back', 'Sleeve pair', 'V-neck binding'],
  },
  {
    id: 'mismatch', label: 'Chest discrepancy', sketch: 'tee', outcome: 'discrepancy',
    category: 'Knit top', sleeve: 'Short set-in', neckline: 'Crew neck',
    fabric: 'Cotton jersey', constraints: '150 cm usable width · lengthwise grain',
    measurements: { 'Body chest': '96 cm', 'Finished chest': '104 cm', 'Body length': '68 cm', 'Sleeve length': '21 cm' },
    pieces: ['Front', 'Back', 'Sleeve pair', 'Neckband'],
  },
  {
    id: 'drape', label: 'Asymmetric drape', sketch: 'drape', outcome: 'abstain',
    category: 'Draped dress', sleeve: 'Single shoulder', neckline: 'Asymmetric',
    fabric: 'Woven viscose', constraints: 'Directional print · fixed orientation',
    measurements: { 'Body chest': '92 cm', 'Body waist': '74 cm', 'Body length': '112 cm', 'Sleeve length': '—' },
    pieces: null,
  },
]
