# PatternCompile-AI: five-layer architecture (conceptual)

December 6, 2026. Conceptual architecture for the five-layer product vision. Nothing here is implemented; the Round 1 site is a static frontend. Product definitions: [FIVE_LAYER_PRODUCT_SPECIFICATION.md](FIVE_LAYER_PRODUCT_SPECIFICATION.md). V3 module architecture: [ARCHITECTURE.md](ARCHITECTURE.md).

## 1. Shape

```
                 Layer 5  Closed-Loop Factory Intelligence (16.0–20.0)
                 Layer 4  Order Lifecycle Intelligence      (13.0–15.0)
                 Layer 3  Resource and Quality Intelligence (9.0–12.0)
                 Layer 2  Production Decision Support       (5.0–8.0)
                 Layer 1  Garment Intelligence              (3.0–4.0)
                     |  every layer reads and links to
                     v
   [ Confirmed Garment Record, per style and revision ]  <-- six V3 modules operate on it
                     ^
                     |  human-approved rules return to future garment decisions (Layer 5 -> Layer 1)
```

On the website the same idea is the five-plate sequence: the plates rise on the record spine, then leave the stack and form a ring around the CGR, with the Layer 5 → Layer 1 return drawn separately.

## 2. Data continuity

| Record | Created by | Links to | Identity rule |
|---|---|---|---|
| Confirmed Garment Record | L1, human confirmation | Source pages, revision history | One per style and revision; a changed value is a new revision |
| Qualified pattern | L1 compiler + independent verifier | CGR revision | Bound to the exact export; changed file = new approval |
| Approved order context | L2 | CGR revision, pattern identity | Plan version; reconciles quantity, size ratio, material |
| Material and production events | L3 | Order context, lot, marker | Event records informed by GS1 EPCIS dimensions (what, when, where, why, how); no conformance claimed |
| Quality and resource outcomes | L3/L4 | Events, pattern version, lot, stage | Cause stays a hypothesis until investigated |
| Completed-order knowledge | L4 | All of the above | Observed outcomes kept apart from inferred lessons |
| Approved improvement knowledge | L5 | Evidence records, scope | Versioned, scoped, reversible, expiring rule |

Rationale: linked lifecycle data is an established manufacturing research direction (NIST digital thread, register L4 and L5). That supports the architecture choice; it does not validate this garment-specific design.

## 3. Verification boundaries

- AI output is a proposal. It is never written into a record or rule without deterministic checks and a person.
- Deterministic software owns units, tolerances, arithmetic, geometry, quantities, constraint checks and record bookkeeping.
- An independent verifier reads serialized artifacts (pattern files, marker files, alternative plans), never the producer's internal state, and is built separately from it.
- Optimizer output (markers, plans) is not valid by default; each alternative must pass its declared constraints. Rejected alternatives are kept with the reason.
- Where coverage, confidence or evidence is missing the system abstains and routes to manual review.

## 4. Human approvals

Every consequential decision has a named role: merchandiser or patternmaker (record fields, corrections), cutting-room lead (alternatives), quality and sustainability staff (causes, reuse, knowledge transfer), merchandising/quality/engineering (substitutes, readiness), authorised manager (rules). Approvals bind to the exact revision and artifact and can be revoked. No production release authority moves to the software.

## 5. Physical validation

Digital PASS is not fit. Printed-scale checks, sewn and measured samples, trial lays with measured marker length, weighed waste and fabric tests (shrinkage, stretch, recovery) are separate gates that the software cannot satisfy. A result qualified at one site is not qualified at another without site qualification.

## 6. Closed-loop feedback

Diagnosis (hypotheses from authorised records) → proposal → evaluation design (baseline, hypothesis, intervention, acceptance criteria, confounders, population, rollback) → shadow mode, matched comparison or controlled trial → human approval → versioned rule → applied to future garment decisions → monitored (coverage, drift, overrides, effectiveness) → requalified or retired. Negative and inconclusive results are recorded.

## 7. Governance (conceptual, unimplemented)

Factory-specific access; buyer tech-pack confidentiality; permission-controlled sharing; data minimisation; separation of source data from model proposals; revocable approvals; site-local knowledge by default, with transfer only after authorisation and confidentiality review. No federated learning, secure computation or cryptographic protection is proposed or claimed.

## 8. Coexistence

CAD keeps drafting, grading and nesting authority; PLM keeps lifecycle collaboration; ERP keeps transactions; planning/MES keeps capacity, scheduling and shop-floor authority; quality systems keep inspection records. PatternCompile-AI sits around consequential decisions: it confirms the garment record, checks artifacts against it, and links later decisions back to the exact revision. Integrations with these systems are future work that would need qualification per site.

## 9. Feasibility without a schedule

Feasibility rests on: the narrow qualified garment foundation (one knit tee family); one reusable record; AI kept apart from checking; independent verification with manual fallback; explicit data and physical-evidence requirements; and conditions that open later layers (CAD/planning exports for L2, authorised historical records and site qualification for L3–L5). Implementation scope for the authorised build window is decided after Round 1, not here.
