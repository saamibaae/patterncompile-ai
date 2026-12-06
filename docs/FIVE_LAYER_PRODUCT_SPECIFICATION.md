# PatternCompile-AI: five-layer product specification (Phase 1, canonical)

December 6, 2026. This document is the canonical product definition behind the public website and the source for the revised Round 1 proposal and pitch video. The website data in `src/content/layers.ts`, `src/content/evidence.ts`, `src/content/prepared.ts` and `src/content/commercial.ts` is authoritative where this text and the site differ. It extends, and does not replace, the V3 product specification (`03_PRODUCT_SPECIFICATION_V3`): the six V3 modules, the Confirmed Garment Record, the trust model, the commercial hypotheses and the non-claims all stand.

> **Round 1 static concept.** All workflow examples are prepared illustrations. Functional AI, compilation, verification, optimization and factory intelligence are proposed capabilities, not implemented systems.

## 1. Product definition

**PatternCompile-AI: AI-assisted garment engineering and closed-loop production intelligence.**

PatternCompile-AI connects garment specifications, pattern engineering, production decisions, material use and factory improvement through one traceable, human-confirmed record. It is an intelligence, decision-support, verification and continuous-improvement layer that works beside a factory's CAD, PLM, ERP, planning and quality systems. It is not a replacement for any of them, and it holds no production authority.

## 2. Three dimensions (never confused)

| Dimension | What it is | Members |
|---|---|---|
| **Five strategic layers** | Long-term product scope; version families 3.0 to 20.0 describe capability evolution, not releases | 1 Garment Intelligence · 2 Production Decision Support · 3 Resource and Quality Intelligence · 4 Order Lifecycle Intelligence · 5 Closed-Loop Factory Intelligence |
| **Six V3 modules** | Reusable capabilities on the Confirmed Garment Record (names unchanged) | 01 Specification Intelligence · 02 Sample Verification Intelligence · 03 Cost Intelligence · 04 Grading and Measurement Intelligence · 05 Fabric and Consumption Intelligence · 06 Generalized Pattern Engineering Intelligence |
| **Five execution roles** | Trust model inside every layer | AI proposes · software calculates · independent check verifies · people approve · physical validation establishes real-world performance |

Module reuse by layer: L1 uses 01–06; L2 uses 03–06; L3 uses 02, 05; L4 uses 01, 03, 05; L5 uses 01–06.

## 3. The five layers

| Layer | Versions | Question | Consumes | Produces | Status |
|---|---|---|---|---|---|
| 1 Garment Intelligence | 3.0–4.0 | Are we engineering the correct garment? | Tech packs, flats, measurement charts, comments, revisions; measured samples | CGR revision, PASS/HOLD on samples and exports, correction history, cost-exposure ledger | Static exhibit available |
| 2 Production Decision Support | 5.0–8.0 | Are we making the right production decisions for that garment? | Approved CGR and pattern, order quantity and size ratio, material availability, declared site constraints | Reconciliation report, ranked risks, alternatives compared on stated constraints (with rejections), controlled handoff | Proposed capability |
| 3 Resource and Quality Intelligence | 9.0–12.0 | Are we using resources efficiently and containing quality failures? | Linked material, remnant, recut and quality-event records | Material ledger separating measured, modeled and estimated values; remnant reuse candidates; defect events with cause hypotheses | Proposed capability |
| 4 Order Lifecycle Intelligence | 13.0–15.0 | Can the whole order be fulfilled with acceptable risk and technically qualified alternatives? | Order context, open changes, qualified capacity, substitute candidates with test evidence | Explainable readiness assessment, substitute qualification file, completed-order knowledge record | Proposed capability |
| 5 Closed-Loop Factory Intelligence | 16.0–20.0 | Can the factory learn from verified outcomes and improve future decisions? | Authorised completed-order records, outcomes, override history, approved rules | Diagnosis hypotheses, improvement proposals, evaluation designs, versioned human-approved rules | Proposed capability |

Per layer, the website (Five layers chapter, "For technical evaluators") and `src/content/layers.ts` record the AI role, deterministic role, independent check, human approval, physical validation, proposed metrics, industrial precedent, what is unvalidated, what would qualify it, the SDG mechanism and the evidence IDs. No per-version (4.0, 5.0, …) feature mapping exists in the project documents, so none is invented; the version families are the only mapping.

## 4. Confirmed Garment Record and linked records

The CGR is human-confirmed, source-linked, revision-controlled, structured, traceable and bound to one style. It remains the garment-engineering source of truth. Later layers create their own records and link to the exact CGR revision instead of copying values:

Confirmed Garment Record → Qualified pattern → Approved order context → Material and production events → Quality and resource outcomes → Approved improvement knowledge → future garment decisions.

Each record keeps its identity and provenance. A changed approval subject requires re-evaluation. Illustrative hashes on the site stay illustrative; the frontend computes no hash, signs nothing, stores no record and runs no verification. The CGR is not an ERP database.

## 5. Closed loop

Confirmed garment requirements → engineering and verification → production decisions → resource and quality outcomes → completed-order knowledge → diagnosis → improvement hypothesis → controlled evaluation → human-approved rule → future garment requirements and decisions.

A rule is approved only by an authorised person, is versioned, scoped, reversible and expires or requalifies. Unvalidated AI output never changes a production rule. Before-and-after correlation is not causal validation.

## 6. Worked example (unchanged, checked by `npm run check:content`)

ST-014, adult crew-neck short-sleeve knit tee. Half chest 520 ± 5 mm (accept 515–525); prepared export 530 mm, +10 from target, +5 above the upper limit: HOLD. HOLD persists through correction and clears only after an independent recheck. Revision B: body 680 → 690 mm, sleeve 200 → 205 mm, tolerance unit changes, ambiguous comment "chest 1/2 in more" routed to a person. Sample sleeve 213 mm against 205 ± 5 is 3 mm over. Grading table keeps one +25 mm step (L→XL) against the stated +20 mm rule.

The lifecycle story (website chapter "One garment through five layers") extends ST-014 through five acts. It is a prepared illustration with fictional records: no order, factory or outcome is real. Sequencing rules: no outcome before its source event, no substitute approved before its tests exist, no rule approved before the human approval step.

## 7. Customers and commercial entry

Initial purchasing customer: knitwear exporter or buying house with an in-house sample room. Initial user: technical merchandiser, patternmaker, sample-room QC. Internal decision-maker: merchandising or sample-room head (factory GM for the pilot). Operational beneficiary: cutting and production teams receiving a verified revision. Later expansion customer: factory engineering, quality and sustainability functions.

Expansion path (strategy, not a timetable): initial adoption (specification, sample and pattern verification) → adjacent material, cost and production decision support → resource intelligence, quality traceability and order readiness → governed continuous improvement.

Prices (hypotheses, V3 commercial document 02, unchanged): 60-day shadow pilot BDT 25,000 per site for the whole pilot (not monthly); Review BDT 12,000 per site-month; Full BDT 20,000 per site-month; optional Engineering add-on BDT 8,000 (V3 specification; not shown on the site). Layers 2–5 are not priced and are not included in Full. Scenario arithmetic (conservative, base, optimistic, adverse) is recomputed from `src/content/commercial.ts` on every content check.

## 8. SDG hierarchy

Primary 12.5 (waste prevention); supporting and conditional 12.2 (efficient use of resources, conditional on Module 05 / Layer 2 material decisions); secondary 9.4. One proposed mechanism per layer (see website Impact chapter). No impact is claimed; pilot metrics need baselines and denominators, must count review and false-HOLD costs, and must not count the same kilogram twice. Project metrics are not official UN indicators.

## 9. Maturity and status language

Maturity L1 proposed/static concept (claimed), L2 functional proof of concept, L3 validated within a defined scope, L4 industrially validated and deployable. The five layers are not maturity levels. Status labels: Static exhibit available · Proposed capability · Research precedent · Prepared illustration · Validation required · Commercial hypothesis · Physical validation pending.

## 10. Proposed evaluation metrics

Listed per layer in `src/content/layers.ts`. Examples: critical field error rate, revision mismatch detection, digital false-accept and false-HOLD rates, physical measurement deviation, first-pass sample acceptance, manual re-keying per style (L1); invalid alternative rejection, measured marker length (L2); weighed discarded fabric per eligible style, reusable remnant mass, repeat defect incidence (L3); unqualified substitute rejection, qualification turnaround (L4); proposals that survive evaluation, rule effectiveness, override rate, drift alerts (L5).

## 11. Explicit non-claims

No functioning AI, compiler, verifier, optimizer, backend, database, export, measurement, scheduling, cross-factory learning or machine control exists. No customer, factory, pilot, payment or measured outcome exists. Azim Group, the ILO participants and all vendors named are external references, not partners. Vendor figures are vendor-reported. No uniqueness is claimed: incumbents cover large parts of Layers 1, 2 and 4. The ten-day build scope is not decided in this document.
