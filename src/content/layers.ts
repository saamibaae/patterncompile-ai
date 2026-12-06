/**
 * The five strategic product layers (Phase 1 product vision, Dec 6 2026).
 * Three separate ideas live here and must not be confused:
 *   - five strategic LAYERS (long-term product scope, version families 3.0–20.0),
 *   - six V3 MODULES (reusable capabilities, names from 03_PRODUCT_SPECIFICATION_V3, kept as they are),
 *   - five trusted execution ROLES (the trust model that applies inside every layer).
 * Version numbers describe capability evolution, not releases. Nothing beyond the static Round 1 exhibit is built.
 * Evidence IDs point to src/content/evidence.ts.
 */

export const disclosure = 'Round 1 static concept. All workflow examples are prepared illustrations. Functional AI, compilation, verification, optimization and factory intelligence are proposed capabilities, not implemented systems.'

export const positioning = {
  line: 'AI-assisted garment engineering and closed-loop production intelligence.',
  explain: 'PatternCompile-AI connects garment specifications, pattern engineering, production decisions, material use and factory improvement through one traceable, human-confirmed record. It works beside a factory’s CAD, PLM, ERP and quality tools, and replaces none of them.',
}

export type StatusLabel = 'Static exhibit available' | 'Proposed capability' | 'Research precedent' | 'Prepared illustration' | 'Validation required' | 'Commercial hypothesis' | 'Physical validation pending'

export interface Layer {
  n: number
  slug: string
  name: string
  versions: string
  question: string
  role: string
  consumes: string
  produces: string
  /** Which of the six V3 modules (1–6) the layer reuses. */
  modules: number[]
  capabilities: string[]
  ai: string
  deterministic: string
  verify: string
  human: string
  physical: string
  metrics: string[]
  precedent: string
  unvalidated: string
  qualify: string
  sdg: string
  status: StatusLabel
  /** Evidence entries that carry the layer: problem, mechanism, precedent and limits. */
  evidence: string[]
}

export const layers: Layer[] = [
  {
    n: 1, slug: 'garment', name: 'Garment Intelligence', versions: '3.0–4.0',
    question: 'Are we engineering the correct garment?',
    role: 'Establish reliable garment requirements, engineering artifacts and measurement evidence before production decisions are made. This is the commercial and technical entry point.',
    consumes: 'Buyer tech packs, flats, measurement charts, comments and revisions; physical sample measurements.',
    produces: 'A Confirmed Garment Record (CGR) revision, PASS or HOLD on samples and exports, a correction history, a cost-exposure ledger.',
    modules: [1, 2, 3, 4, 5, 6],
    capabilities: ['Source-linked specification reading and revision comparison', 'Human-confirmed measurements, units and tolerances', 'Ambiguity and conflict detection, routed to a person', 'Sample measurement reconciliation with explicit PASS / HOLD', 'Document-level grading audit (not geometric grading)', 'Cost exposure and fabric consumption checks', 'Qualified parametric pattern compilation for one tee family', 'Independent re-reading of exported geometry'],
    ai: 'Proposes fields from unstructured documents, normalises terminology, flags missing or conflicting requirements and candidate readings of buyer comments. Abstains when the source is incomplete or outside qualified coverage. Never invents measurements, fabric properties, hidden seams or allowances.',
    deterministic: 'Unit conversion, tolerance intervals, exact arithmetic, revision differences, size progression, supported pattern geometry, piece quantities, cost arithmetic and export checks.',
    verify: 'A separate verifier reads the serialized file, not the compiler’s memory: scale, closed boundaries, self-intersections, seam-pair lengths, notches, grainlines, allowances, quantities and required measurements.',
    human: 'A merchandiser or patternmaker confirms every field and every correction. An approval names the exact revision and file it covers.',
    physical: 'Printed-scale check, a sewn sample measured, patternmaker sign-off. A digital PASS is not fit.',
    metrics: ['Critical field error rate', 'Revision mismatch detection', 'Digital false-accept and false-HOLD rates', 'Physical measurement deviation', 'First-pass sample acceptance', 'Manual re-keying per style'],
    precedent: 'Garment programming and pattern research (GarmentCode, GarmentCodeData, Design2GarmentCode, PatternGSL) and commercial tools that already read tech packs, grade and check patterns (WFX, Techpacker, Optitex, Tukatech, Lectra, CLO, Browzwear).',
    unvalidated: 'Extraction accuracy on Bangladesh tech packs (no public benchmark exists), whether one shared record saves correction minutes against a competent CAD workflow, physical accuracy of compiled patterns.',
    qualify: 'Held-out document set with seeded faults, an independent reference built by a second person, printed-scale and sew-out tests, a shadow pilot measured against the site’s current process.',
    sdg: 'Earlier detection of specification and engineering discrepancies may prevent avoidable sample recuts (12.5).',
    status: 'Static exhibit available',
    evidence: ['B1', 'B2', 'B3', 'B6', 'H1', 'H2', 'H3', 'H4', 'H7', 'C1', 'I1', 'I3', 'I7'],
  },
  {
    n: 2, slug: 'production', name: 'Production Decision Support', versions: '5.0–8.0',
    question: 'Are we making the right production decisions for that garment?',
    role: 'Turn confirmed garment information into traceable, risk-aware production decisions. Decision support, not a scheduling or MES replacement.',
    consumes: 'Approved CGR revision and pattern artifact, order quantity and size ratio, material availability, declared site constraints.',
    produces: 'A reconciliation report, ranked unresolved risks, alternatives compared on stated constraints (with the rejected ones and why), a controlled handoff of the approved artifact.',
    modules: [3, 4, 5, 6],
    capabilities: ['Reconcile garment, order, size ratio, material and pattern revision', 'Detect unapproved revisions, material mismatch and missing qualification', 'Compare marker, material and batch alternatives as trade-offs', 'Controlled handoff of qualified artifacts to existing CAD and cutting tools'],
    ai: 'Ranks unresolved risks, retrieves comparable past cases, explains likely consequences and suggests alternatives for review. It is never the decision authority.',
    deterministic: 'Artifact identity, quantities, material and grain constraints, permitted rotation, size combinations, site limits and business rules.',
    verify: 'An independent check confirms that each alternative satisfies its declared constraints. Optimizer output is not valid by default.',
    human: 'Production and cutting-room leads choose between alternatives. No machine is driven and no release is granted by the software.',
    physical: 'Trial lays and measured marker length on the site’s own fabric before any utilisation figure is quoted.',
    metrics: ['Revision mismatch rate', 'Risk detection precision and recall', 'Invalid alternative rejection', 'Marker length and utilisation (measured)', 'False-alert burden', 'Human decision latency'],
    precedent: 'Connected cutting-room and planning software already exists (Lectra Valia Fashion, Coats Digital FastReactPlan) and marker planning is an active research problem.',
    unvalidated: 'Whether engineering-aware traceability adds value over existing planning and nesting tools at a Bangladesh site.',
    qualify: 'Shadow-mode comparison against the site’s current planning decisions, with every rejected alternative recorded.',
    sdg: 'Qualified material and marker decisions may improve resource use (12.2, conditional).',
    status: 'Proposed capability',
    evidence: ['I15', 'I16', 'G4', 'G1', 'L4', 'I4', 'I8'],
  },
  {
    n: 3, slug: 'resource', name: 'Resource and Quality Intelligence', versions: '9.0–12.0',
    question: 'Are we using resources efficiently and containing quality failures?',
    role: 'Use verified production and quality evidence to reduce unnecessary material use and stop repeated failures.',
    consumes: 'Linked records of material issued and consumed, remnants, recuts, quality events, lots and pattern versions.',
    produces: 'A material ledger that separates measured, modeled and estimated values; remnant reuse candidates; defect events linked to their sources with cause hypotheses.',
    modules: [2, 5],
    capabilities: ['Material and impact ledger: issued, consumed, remnant, discarded, recut', 'Remnant recovery: match confirmed remnant attributes to permitted secondary uses', 'Defect containment: link each event to garment, pattern version, lot and stage', 'Site-qualified transfer of knowledge between factories, with permission'],
    ai: 'Prioritises cause hypotheses and retrieves similar past events. It cannot establish causation from correlation.',
    deterministic: 'Mass balances, lot and version linkage, remnant dimension and grain checks, no double counting between avoided and recovered material.',
    verify: 'A discrepancy is never attributed to the pattern by default: engineering, fabric, sewing, cutting, measurement, handling and buyer revision stay open until investigated.',
    human: 'Quality and sustainability staff confirm causes, approve reuse and decide what knowledge may leave a site.',
    physical: 'Weighed waste and measured remnants. A result qualified at Factory A is not qualified at Factory B without site qualification.',
    metrics: ['Discarded fabric per eligible style (weighed)', 'Reusable remnant mass', 'Material reconciliation error', 'Repeat defect incidence', 'Containment response time', 'Cost of extra false HOLDs'],
    precedent: 'A Dhaka factory study (Haq and Alam, 2023) classified reusable cutting waste for secondary products; DMAIC case work shows structured defect reduction; traceability standards (GS1 EPCIS) define event records.',
    unvalidated: 'Any recovery, waste or defect figure for PatternCompile-AI. No factory records or cross-factory partnerships exist.',
    qualify: 'A pilot ledger with an observed baseline and denominator per eligible style, weighed on site.',
    sdg: 'Material tracking, remnant recovery and defect containment may reduce discard and rework (12.5).',
    status: 'Proposed capability',
    evidence: ['J5', 'J3', 'L1', 'L6', 'J4'],
  },
  {
    n: 4, slug: 'order', name: 'Order Lifecycle Intelligence', versions: '13.0–15.0',
    question: 'Can the whole order be fulfilled with acceptable risk and technically qualified alternatives?',
    role: 'Extend verified garment and production knowledge into order readiness, material qualification and completed-order learning.',
    consumes: 'Order context, outstanding changes, qualified capacity, material candidates with their test evidence, open quality risks.',
    produces: 'An explainable readiness assessment, a substitute qualification file with missing evidence flagged, a completed-order knowledge record.',
    modules: [1, 3, 5],
    capabilities: ['Order readiness: what is confirmed, what is missing, what is at risk', 'Fabric substitute qualification: properties checked, gaps flagged, tests requested', 'Finished-order knowledge capture: observed outcomes kept apart from inferred lessons'],
    ai: 'Retrieves comparable orders and drafts the list of missing evidence. Never infers stretch or shrinkage from appearance.',
    deterministic: 'Property comparison against required ranges, pattern implications of width and shrinkage, completeness checks.',
    verify: 'A substitute stays unqualified until the required properties are measured and the pattern implications are reviewed.',
    human: 'Merchandising, quality and engineering approve or reject. No commercial delivery guarantee is given.',
    physical: 'Shrinkage, stretch and recovery tests on the substitute lot before approval.',
    metrics: ['Missing requirement detection', 'Unqualified substitute rejection', 'Qualification turnaround', 'Traceability completeness', 'Human review burden'],
    precedent: 'Order planning, PLM and ERP products already cover much of this (Coats Digital at Azim Group, vendor-reported; Lectra). Purchasing-practice research shows late changes are common.',
    unvalidated: 'Whether a garment-engineering view of readiness changes decisions that ERP and planning tools already make.',
    qualify: 'Retrospective review of closed orders at a pilot site, with permission, before any live use.',
    sdg: 'Better qualification and readiness may reduce technically unsuitable production decisions (12.5, 9.4).',
    status: 'Proposed capability',
    evidence: ['I16', 'B2', 'B3', 'D1', 'L6', 'L5'],
  },
  {
    n: 5, slug: 'loop', name: 'Closed-Loop Factory Intelligence', versions: '16.0–20.0',
    question: 'Can the factory learn from verified outcomes and improve future decisions?',
    role: 'Connect verified outcomes back into future engineering and production decisions through controlled, human-governed improvement. The long-term destination, not an autonomous factory.',
    consumes: 'Authorised completed-order records, quality and material outcomes, override history, existing approved rules.',
    produces: 'Diagnosis hypotheses, improvement proposals, evaluation designs, and versioned rules that a qualified person approved.',
    modules: [1, 2, 3, 4, 5, 6],
    capabilities: ['Diagnosis of recurring discrepancies, kept as hypotheses', 'Improvement proposals: checklists, qualification rules, block corrections', 'Controlled evaluation: baseline, hypothesis, acceptance criteria, rollback', 'Human-approved, versioned, reversible rules with a scope and an expiry', 'Monitoring of coverage, drift, overrides and rule effectiveness'],
    ai: 'Proposes explanations and candidate improvements from authorised records. It cannot change a rule.',
    deterministic: 'Experiment bookkeeping, rule versioning, scope checks, expiry and requalification triggers.',
    verify: 'Before-and-after correlation is not causal validation. Negative and inconclusive results are recorded.',
    human: 'Only an authorised person approves a rule, and approval can be revoked. Unvalidated AI output never edits a production rule.',
    physical: 'Rules are re-checked against measured outcomes; when evidence weakens, the system returns to manual review.',
    metrics: ['Share of proposals that survive evaluation', 'Rule effectiveness against baseline', 'Human override rate', 'Drift and coverage alerts', 'Recurrence of the targeted issue'],
    precedent: 'Human-centred improvement programmes in garment factories (ILO Factory Improvement Toolset, 27 enterprises in Bangladesh, Cambodia and Pakistan) and DMAIC case work; NIST digital-thread research on linking lifecycle data.',
    unvalidated: 'Everything about learning across orders and sites. This is the furthest point of the vision and the least evidenced.',
    qualify: 'Shadow-mode proposals reviewed by site staff over several orders, then matched comparisons, then controlled trials with rollback.',
    sdg: 'Evidence-driven improvement may help prevent recurring resource and quality problems (12.5, 9.4).',
    status: 'Proposed capability',
    evidence: ['L2', 'L3', 'L1', 'L4', 'L5', 'A5'],
  },
]

export const roles = [
  { name: 'AI proposes', line: 'Reads, flags, retrieves and ranks. Abstains when unsure.' },
  { name: 'Software calculates', line: 'Units, tolerances, geometry, quantities, cost. Exact and repeatable.' },
  { name: 'Independent check verifies', line: 'Re-reads the artifact itself, built apart from what produced it.' },
  { name: 'People approve', line: 'Every consequential decision, bound to the exact revision.' },
  { name: 'Physical validation', line: 'Sewn, measured, weighed. Establishes real-world performance.' },
] as const

/** The CGR stays the garment source of truth; other records link to it and keep their own identity. */
export const linkedRecords = [
  { name: 'Confirmed Garment Record', sub: 'style · revision · source-linked', layer: 1 },
  { name: 'Qualified pattern', sub: 'export identity · verifier result', layer: 1 },
  { name: 'Approved order context', sub: 'quantity · size ratio · plan version', layer: 2 },
  { name: 'Material and production events', sub: 'lot · marker · issued · consumed', layer: 3 },
  { name: 'Quality and resource outcomes', sub: 'defects · remnants · recuts', layer: 4 },
  { name: 'Approved improvement knowledge', sub: 'versioned rule · scope · expiry', layer: 5 },
] as const

export const loopSteps = [
  'Confirmed garment requirements', 'Engineering and verification', 'Production decisions', 'Resource and quality outcomes',
  'Completed-order knowledge', 'Diagnosis', 'Improvement hypothesis', 'Controlled evaluation', 'Human-approved rule', 'Future garment decisions',
] as const

/** One prepared ST-014 story across the five layers. Every value is authored; no order, factory or outcome is real. */
export type Mark = 'hold' | 'reject' | 'pending' | 'clear' | 'note' | 'approve'
export interface StoryEvent { t: string; what: string; mark: Mark; tag: string }
export interface Act { layer: number; title: string; summary: string; events: StoryEvent[]; gate: string }

export const story: Act[] = [
  {
    layer: 1, title: 'Garment engineering', summary: 'Revision B of ST-014 changes two lengths and the tolerance unit. A prepared export arrives 10 mm wide.',
    events: [
      { t: 'Rev B', what: 'Body 680 → 690 mm, sleeve 200 → 205 mm. Tolerance unit changes from mm to inches.', mark: 'note', tag: 'Diff' },
      { t: 'Comment', what: '“chest 1/2 in more” cannot be read safely. Routed to a person.', mark: 'pending', tag: 'Review' },
      { t: 'Export', what: 'Half chest 530 mm against 520 ± 5. +5 mm over the upper limit.', mark: 'hold', tag: 'HOLD' },
      { t: 'Recheck', what: 'Corrected to 520 mm, then an independent recheck. HOLD clears only now.', mark: 'clear', tag: 'Cleared' },
    ],
    gate: 'Digital PASS only. Fit, physical sample and release are separate gates.',
  },
  {
    layer: 2, title: 'Production decisions', summary: 'The approved revision meets an illustrative order context. Two marker arrangements are compared.',
    events: [
      { t: 'Link', what: 'Order context bound to CGR ST-014 rev B and its verified export, not to rev A.', mark: 'note', tag: 'Linked' },
      { t: 'Option A', what: 'All pieces on grain, inside the roll width. Kept for review.', mark: 'pending', tag: 'Candidate' },
      { t: 'Option B', what: 'Shorter on paper, but turns a sleeve 90° off grain. Rejected: rotation not permitted.', mark: 'reject', tag: 'Rejected' },
    ],
    gate: 'The cutting-room lead chooses. No marker is sent and no machine is driven.',
  },
  {
    layer: 3, title: 'Resources and quality', summary: 'Material and quality records attach to the same garment, order and lot.',
    events: [
      { t: 'Remnant', what: 'A prepared remnant is assessed: dimensions and grain fit a smaller secondary piece. Condition still to be checked.', mark: 'pending', tag: 'Candidate' },
      { t: 'Defect', what: 'A neckband twist is logged against lot, pattern version and sewing stage.', mark: 'note', tag: 'Event' },
      { t: 'Cause', what: 'Pattern, fabric and sewing remain open hypotheses until someone investigates.', mark: 'pending', tag: 'Hypothesis' },
    ],
    gate: 'No waste or recovery figure is claimed. A pilot would weigh it.',
  },
  {
    layer: 4, title: 'Order lifecycle', summary: 'A cheaper jersey is proposed as a substitute. Its evidence is incomplete.',
    events: [
      { t: 'Substitute', what: 'Composition and weight match. Shrinkage, stretch and recovery are not on file.', mark: 'pending', tag: 'Missing' },
      { t: 'Decision', what: 'Not approved. Physical tests requested; the pattern may need re-engineering for width.', mark: 'reject', tag: 'Not approved' },
      { t: 'Close-out', what: 'A completed-order record keeps what was observed apart from lessons inferred.', mark: 'note', tag: 'Recorded' },
    ],
    gate: 'A substitute cannot cross the approval gate before its tests exist.',
  },
  {
    layer: 5, title: 'Closed-loop learning', summary: 'Neckband issues recur across illustrative orders. That becomes a proposal, not a rule.',
    events: [
      { t: 'Proposal', what: 'Add a rib-recovery check to the neckband review for this garment family.', mark: 'pending', tag: 'Proposed' },
      { t: 'Evaluate', what: 'Baseline, acceptance criteria, comparison group and rollback condition set before any trial.', mark: 'note', tag: 'Designed' },
      { t: 'Approve', what: 'In this fictional story a quality manager approves rule v1 for one family and one site, with an expiry.', mark: 'approve', tag: 'Approved v1' },
      { t: 'Return', what: 'The rule is linked to the CGR family and applies to the next garment’s review.', mark: 'clear', tag: 'To Layer 1' },
    ],
    gate: 'Approved by a person, scoped, versioned and reversible. The loop closes at the record.',
  },
]

export const coexistence = [
  { system: 'CAD', keeps: 'Drafting, grading and nesting authority where the factory requires it.' },
  { system: 'PLM', keeps: 'Lifecycle collaboration with buyers and design teams.' },
  { system: 'ERP', keeps: 'Orders, purchasing, inventory and enterprise transactions.' },
  { system: 'Planning / MES', keeps: 'Capacity, scheduling and shop-floor authority.' },
  { system: 'Quality', keeps: 'Inspection, AQL and audit records.' },
] as const

export type CapStatus = 'Verified capability' | 'Partially documented' | 'Via another product or integration' | 'Not established by evidence reviewed' | 'Proposed (PatternCompile-AI)' | 'Unvalidated differentiation'

/** Capability areas compared honestly: what incumbents are documented to do, and what we only propose. */
export const landscape: { area: string; layer: number; incumbents: string; status: CapStatus; ours: string; refs: string[] }[] = [
  { area: 'Reading buyer tech packs', layer: 1, incumbents: 'WFX AI Techpack Reader extracts measurements and flags missing data; Browzwear reads PDFs in beta.', status: 'Verified capability', ours: 'Source-linked fields a person confirms, kept as one revisioned record.', refs: ['I1', 'I5'] },
  { area: 'Sample measurement vs tolerance', layer: 1, incumbents: 'Techpacker fit sheets check tolerance; WFX handles sample approvals.', status: 'Verified capability', ours: 'PASS / HOLD bound to the exact revision and file, with a correction trail.', refs: ['I3', 'I2'] },
  { area: 'Pattern drafting and grading', layer: 1, incumbents: 'Lectra, Optitex, Tukatech, CLO, Browzwear. TUKA APM builds patterns from spec measurements.', status: 'Verified capability', ours: 'Complement only: an independent check of exported geometry against the record.', refs: ['I4', 'I7', 'I9'] },
  { area: 'Nesting and cutting-room workflow', layer: 2, incumbents: 'Lectra Valia Fashion links order to cut with fabric estimation; Optitex Nest++ Pro.', status: 'Verified capability', ours: 'Engineering-aware constraint checks on alternatives, not a nester.', refs: ['I15', 'I4'] },
  { area: 'Production and capacity planning', layer: 4, incumbents: 'Coats Digital FastReactPlan in use at Azim Group, Bangladesh (vendor-reported).', status: 'Verified capability', ours: 'Readiness from the garment-engineering side only. No scheduling.', refs: ['I16'] },
  { area: 'One record from buyer spec to verified artifact to production and quality outcomes', layer: 5, incumbents: 'Parts exist across PLM, ERP and planning suites. We have not found documentation either way for this exact chain.', status: 'Not established by evidence reviewed', ours: 'Our integration and verification thesis. Unvalidated until compared with a competent incumbent workflow.', refs: ['L4', 'L5'] },
]

export const expansion = [
  { stage: 'Initial adoption', what: 'Specification, sample and pattern verification for knit sample rooms and technical merchandising.', price: 'Hypotheses: 60-day shadow pilot BDT 25,000 per site for the whole pilot · then Review BDT 12,000 or Full (six V3 modules) BDT 20,000 per site-month' },
  { stage: 'Expansion', what: 'Adjacent material, cost and production decision support at the same sites.', price: 'Not priced. Requires willingness-to-pay research.' },
  { stage: 'Further expansion', what: 'Resource intelligence, quality traceability and order readiness.', price: 'Not priced. Depends on integration and delivery cost.' },
  { stage: 'Longer term', what: 'Governed continuous improvement across qualified factory workflows.', price: 'Not priced. Not part of any current tier.' },
] as const

export const buyers = [
  ['Initial purchasing customer', 'Knitwear exporter or buying house with an in-house sample room'],
  ['Initial user', 'Technical merchandiser, patternmaker, sample-room QC'],
  ['Internal decision-maker', 'Merchandising or sample-room head; factory GM for the pilot'],
  ['Operational beneficiary', 'Cutting and production teams who receive a verified revision'],
  ['Later expansion customer', 'Factory engineering, quality and sustainability functions'],
] as const

/** Status vocabulary used across the site (only L1 is claimed). */
export const maturity = [
  ['L1', 'Static concept and prepared illustrations', 'This site and Pattern Studio. Claimed today.'],
  ['L2', 'Functional proof of concept', 'Runs end to end on prepared and synthetic data, limits written down.'],
  ['L3', 'Independently validated within a defined scope', 'Passes stated thresholds on an independent reference set.'],
  ['L4', 'Industrially validated and deployable', 'Measured at a real site against its current process.'],
] as const
