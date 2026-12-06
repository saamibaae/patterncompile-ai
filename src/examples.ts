import { st014 } from './content/prepared'
export type SketchKind = 'tee' | 'missing'
export type Outcome = 'review' | 'discrepancy' | 'abstain'

export const prototypeNotice = 'Round 1 / Concept prototype · prepared examples'
export const projectTitle = 'PatternCompile-AI: Garment Engineering and Closed-Loop Production Intelligence'

export const pieceDetails = [
  { id: '01', label: 'Front', note: 'The deeper neckline meets the rib neckband. Single notches identify the front armhole.' },
  { id: '02', label: 'Back', note: 'The shallower neckline identifies the back. Double notches mark the back armhole.' },
  { id: '03', label: 'Sleeve pair', note: 'The curved sleeve caps sew into the armholes. Matching notches identify the front and back of each sleeve.' },
  { id: '04', label: 'Neckband', note: 'This rib strip joins at the short ends, folds lengthwise and attaches around the crew neckline.' },
] as const

export const chestReview = {
  label: 'Finished chest width, measured flat',
  target: '520 mm',
  tolerance: '± 5 mm',
  measured: '530 mm',
  deviation: '+10 mm',
  interval: '515–525 mm',
  aboveLimit: '5 mm',
} as const

export const reviewCases = {
  mismatch: {
    label: 'Width outside tolerance',
    status: 'Hold',
    reason: 'Hold before cutting. The chest width is outside the specified tolerance.',
  },
  missing: {
    label: 'Missing back view',
    status: 'Needs review',
    reason: 'Provide the back technical flat before drafting can proceed.',
  },
} as const

export type ReviewCase = keyof typeof reviewCases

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
  pieces: readonly string[] | null
}

const teeSpec = {
  category: 'Adult knit T-shirt',
  sleeve: 'Short set-in',
  neckline: 'Crew neck',
  fabric: 'Cotton single jersey · rib neckband',
  constraints: 'One jersey body lot to be measured and one rib to be qualified',
  measurements: {
    'Finished chest width (flat)': chestReview.target,
    'Body length': st014.body.revB + ' mm',
    'Sleeve length': st014.sleeve.revB + ' mm',
  },
}

export const examples: Example[] = [
  {
    ...teeSpec, id: 'crew', label: 'Supported crew-neck tee', sketch: 'tee', outcome: 'review',
    pieces: pieceDetails.map(({ label }) => label),
  },
  {
    ...teeSpec, id: 'mismatch', label: reviewCases.mismatch.label, sketch: 'tee', outcome: 'discrepancy',
    pieces: pieceDetails.map(({ label }) => label),
  },
  {
    ...teeSpec, id: 'missing', label: reviewCases.missing.label, sketch: 'missing', outcome: 'abstain',
    pieces: null,
  },
]
