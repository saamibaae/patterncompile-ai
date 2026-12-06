# PatternCompile-AI 3.0 website (Project Black Label: Ascension)

Status: static frontend, prepared illustrations and modeled scenarios only. Nothing on the site runs AI, drafting, grading, verification or export logic, and there is no backend, database or network call.

## What changed from the version submitted on December 5 (`988ba9b`)

| Area | 3.0 |
| --- | --- |
| Positioning | One garment, one confirmed record, six connected capabilities: specification and revision, sample reconciliation, cost exposure, grading and measurement, fabric and consumption, pattern engineering. The pattern-engineering film is Module 06 and is unchanged. |
| Film | The pinned film now holds the finished tee for 40% of its scroll length while three new acts play: the paperwork behind one tee, the Confirmed Garment Record, and a six-station bench. The original ten beats resume afterwards at their original pace. |
| Economics | The business chapter is replaced by a modeled net-value tape (conservative, base, optimistic, adverse), an inputs drawer, the cash-versus-capacity split and pricing hypotheses (pilot BDT 25,000, Review 12,000, Full 20,000). The retired BDT 15,000 site price is gone. |
| Impact | A five-link mechanism chain (three by design, two hypotheses), an SDG plate (12.5 primary, 12.2 supporting, 9.4 secondary) and seven proposed metrics with denominators and empty needles. |
| Finale | The hem stitch on the first screen stops five stitches short. In the finale it closes, a record seal appears, and five decisions are named. A strip states what level the project is at today. |
| Evidence | Three external plates sit at the fractures in the paperwork, each with an evidence class and a "does not show" line (Anner 2016-17 survey; Cascale BBPPI 2025; one Bangladesh order). |

## Honest scope

- ST-014 is one prepared example: chest 520 ± 5 mm, body 680 to 690 mm, sleeve 200 to 205 mm, a tolerance-unit conflict, an ambiguous comment, a physical sample at 213 mm, and a grading step of +25 mm against a +20 mm rule. All values live in `src/content/prepared.ts`. The text on the plates is authored, not extracted.
- The economics are scenarios built from inputs we chose (`src/content/commercial.ts`). No customer, quote or pilot exists. `npm run check:content` recomputes every published figure and fails on retired claims.
- Drawings are hand-authored. Since the precision pass the film, Studio and plates are drawn to rev B (body 690 mm, sleeve 205 mm) rather than relabelled; the geometry is still an illustration, not drafting output.
- Not measured: fit, waste, time saved, cost saved, tool accuracy.

## Precision pass (Dec 6)

- **Marker (Impact).** Pieces are placed on a 1000 mm illustrative roll with the grain along the roll, keep at least 20 mm apart, and never cross while the nested placement plays. `tests/regression/marker-collisions.cjs` checks 201 states at 1% steps in both directions.
- **HOLD order.** The verifier's HOLD stays on through the correction; it clears only after an independent recheck of the corrected export, and the release then opens for patternmaker review. Digital checks, patternmaker review, physical sew-out and production approval are shown as four separate gates.
- **Record chain.** Five decisions close onto one Confirmed Garment Record (CGR), with the record id and an illustrative file fingerprint explained in plain words. No hash is computed and nothing is signed on the site.
- **Research & Evidence Centre** (`#research`). entries (72 as of Dec 6) in twelve categories (A–L) from `src/content/evidence.ts`, with evidence-type and verification labels, search, module and status filters, and every entry's limits. Counts on the page are computed from the data. Full inventory with merges and exclusions: [EVIDENCE_INVENTORY.md](EVIDENCE_INVENTORY.md).
- **Navigation.** Research is in the header on desktop and in the mobile menu, with the current chapter marked. Long jumps cut straight to the destination under a light wash (never a blank screen); links into chapters that have not loaded yet wait for them. `tests/regression/research-navigation.cjs` checks click, repeat, reload, back/forward, deep link and return from the Studio.
- **Names.** The six stations use the V3 module names: Specification Intelligence, Sample Verification Intelligence, Cost Intelligence, Grading and Measurement Intelligence, Fabric and Consumption Intelligence, Generalized Pattern Engineering Intelligence.

## How the film is organised

`src/film/ascension.ts` maps global scroll progress `P` to the original film progress `p`. For the hold interval `p` stays at the stitched tee while `paintAscension` writes CSS custom properties for the overlay (`Ascension.tsx`, `ascension.css`). Every value is a pure function of scroll position, so jumps from the stage bar, header links and direct links land in the same state as scrolling. Reduced motion steps through the same stops with the stage buttons. The text of every scene is also in the transcript under the film.

## Checks run before release

Recorded in the pull request for the release. Lighthouse and axe numbers come from a local production build, not from the live URL.
