# Website change report: five-layer product vision (Phase 1)

December 6, 2026. Branch `claude/five-layer-1796525094`, based on `main` at `59a6eca` (production deployment `dpl_C4wNbijnAVgA5BLsrmASwJJyGMrz`, the rollback point).

## Baseline

`main` 59a6eca, live assets `index-DyWyYjZs.js` / `index-D6rsCis6.css`. React 19 + TypeScript + Vite 8 static site; `npm run build` (typecheck, build, SSR shell, prerender) and `npm run check:content`; browser regressions in `tests/regression/`. No uncommitted user changes existed. Source-of-truth documents read: `03_PRODUCT_SPECIFICATION_V3`, `02_COMMERCIAL_FEASIBILITY_V3`, `08_COMPETITIVE_INTELLIGENCE_V3`, `docs/COMPETITION_COMPLIANCE.md`, the freeze handoff and the evidence register. No per-version (4.0–20.0) planning document exists, so only the five version families are used.

## Changes

| Area | Change |
|---|---|
| Hero | "Engineer the garment. Verify the decision. Improve the factory." Positioning lede; CTAs: walkthrough, Explore the five layers, Pattern Studio; full static-concept statement. Composition unchanged; type scaled to fit the longer lines. |
| Five layers (`#layers`, new) | Pinned plate sequence (desktop ≥64rem wide, ≥600px tall, motion allowed): ST-014 flat → one plate per layer rising on the CGR spine, each with its own artifact (HOLD band, marker A/B with B rejected, remnant and defect event, substitute with missing tests, propose/test/approve) → plates move into a ring around the CGR, the Layer 5 → Layer 1 return drawn last. Stepper buttons jump to any scene. Static ring + list on phones, short windows and reduced motion. Below: layers vs modules vs roles, module-reuse matrix, maturity L1–L4, linked records chain, ten-step loop, and per-layer details (AI, deterministic, verification, human, physical, metrics, precedent, unvalidated, qualification, SDG, evidence links). |
| Lifecycle (`#lifecycle`, new) | ST-014 in five acts (tabs, arrow keys), prepared illustration with fictional records; each act has a drawing, ordered events with status marks and its gate. Sequencing enforced by `check:content`. |
| Market | Coexistence strip (CAD, PLM, ERP, planning/MES, quality keep authority) and a capability landscape table with evidence status and register links, instead of a checkmark matrix. |
| Economics | Commercial entry and expansion path (four stages, only stage 1 priced), five buyer roles. Prices unchanged. |
| Impact | SDG hierarchy restated (12.5 primary, 12.2 supporting/conditional, 9.4 secondary) with one proposed mechanism and metric per layer, no double counting. |
| Research | 72 entries (was 62), new category L, layer filter with per-layer summary (credible problem, others already do, unvalidated, what would qualify), layer tags per entry. The day-by-day sprint was replaced with "Feasibility is gated by evidence, not by a calendar". |
| Navigation | Header "Five layers" replaces "Record"; act rail gains Layers and Lifecycle. |
| Finale | Full static-concept statement; closing line ties the five layers back to the record. |

## Preserved

Film, six stations, HOLD states and recheck, marker motion and collision-free roll, revision B geometry, grading table, four gates, CGR seal chain, Pattern Studio, research navigation fixes, deep links, reload, history, Studio return, reduced-motion behaviour, mobile layouts, commercial arithmetic, colour identity.

## QA (local production build, headless Chromium in the cloud container)

- `npm run build`: pass. `npm run check:content`: pass (now also checks layer names and versions, V3 module names, evidence IDs cited by layers and the landscape, duplicate IDs, story sequencing, disclosure wording, banned maturity claims and the unreconciled DMAIC figure).
- `tests/regression/marker-collisions.cjs`: 201 states, 0 intersections, modes pass. `research-navigation.cjs`: pass. New `five-layers.cjs`: pass.
- axe-core with all details opened: 0 violations at 390×844; 0 at 1440×900 after fixing one stepper label; one moderate `heading-order` at 1440 reduced motion on the pre-existing film transcript heading (only when the transcript is opened), unchanged from before.
- Horizontal overflow: none at 360, 390, 430, 768, 1024, 1280, 1440, 1920, 2560.
- Lighthouse, same container, interleaved runs: mobile performance 88, 88, 89 vs 90, 89, 89 for the 59a6eca baseline (TBT about +40–70 ms from the larger chapters chunk); accessibility, best practices and SEO 100. Desktop 100 in all four categories.
- Screenshots reviewed at 1440×900, 390×844, 1024×768, 1280×720, 1366×768 and 1920×1080.

Not done: real phones, Safari/WebKit, live-site Playwright (the cloud proxy blocks it), any independent jury review.

## Known limitations

Mobile Lighthouse performance is about 1 point lower than baseline. The plate sequence is desktop-only by design; phones get the static ring. Layers 2–5 have thin evidence by nature (see the research gaps in EVIDENCE_INVENTORY.md). The internal assessment in the final report is the implementation agent's own, not independent.
