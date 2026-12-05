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
- Drawings are hand-authored. The garment geometry is near-millimetre illustration; the labels carry the rev B values.
- Not measured: fit, waste, time saved, cost saved, tool accuracy.

## How the film is organised

`src/film/ascension.ts` maps global scroll progress `P` to the original film progress `p`. For the hold interval `p` stays at the stitched tee while `paintAscension` writes CSS custom properties for the overlay (`Ascension.tsx`, `ascension.css`). Every value is a pure function of scroll position, so jumps from the stage bar, header links and direct links land in the same state as scrolling. Reduced motion steps through the same stops with the stage buttons. The text of every scene is also in the transcript under the film.

## Checks run before release

Recorded in the pull request for the release. Lighthouse and axe numbers come from a local production build, not from the live URL.
