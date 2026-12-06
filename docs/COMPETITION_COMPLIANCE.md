# AetherMIND 2026 Round 1 compliance

Reviewed December 5, 2026, Bangladesh time. Rules cited from the [official rulebook, §§3, 5 and 7](https://media.aethermind.bracucc.org/Aethermind%202026%20Official%20Rulebook.pdf).

| Rule | Project evidence and status |
| --- | --- |
| Public GitHub repository created on or after November 25, 2026 (§§3.2, 5.3) | GitHub reports public creation on December 4, 2026 at 17:57 UTC (11:57 PM Bangladesh time). [Project repository](https://github.com/saamibaae/patterncompile-ai) |
| Static frontend or wireframe for Round 1 (§§3.2, 5.3) | Scroll, stage buttons and case selection navigate pre-authored flats, pieces and prepared outcomes. The proposed release gate, component exhibit, and two marker layouts are illustrative. The landing page and Pattern Studio identify the Round 1 scope. |
| Functional implementation opens December 11 at 12:00 PM (§§3.2, 5.1–5.3) | The current source contains UI state and static assets. Drafting, optimization, verification computation, file processing, APIs, databases and model work are proposed in prose. |
| Public frontend link (§3.2) | [Public Vercel prototype](https://patterncompile-ai.vercel.app/) deployed from the connected GitHub `main` branch. Anonymous access and the redesigned workspace were verified. |
| Open source and AI disclosure (§§7.1–7.2) | MIT license for original source. The README, notices and artwork credit in Pattern Studio disclose AI and research-tool assistance. The files in `docs/screenshots` were recaptured on Dec 5 from a local production build of the final refinement commit (see the note in that folder). |
| Build activity rules (§5.2) | Later build requires commits on at least eight distinct authorized days and individual GitHub accounts for code-writing team members. |
| Full Round 1 submission (§3.2) | This repository covers the code and web prototype. The rulebook also requires public links for the pitch deck and video. They are outside this work. |

The preliminary technical review establishes the scope of this artifact. Team eligibility, registration, final submission and rule enforcement remain the responsibility of the competition team and organizers.

## December 6 update: extended deadline and the 3.0 static frontend

On December 5, 2026 at 23:36 (Bangladesh time), the organizers (aethermind@bracucc.org) wrote to registered teams that the preliminary deadline was extended to **December 6, 2026, 11:59 AM** and invited teams to "use this additional window to refine your work" before the portal closes. The message calls this the final extension. It does not mention the static-frontend window (§5.3, November 25 to December 5), so the rulebook text and the email do not state outright that frontend changes are allowed in the extra window.

The project owner (GitHub `saamibaae`) read the email, accepted that remaining interpretive uncertainty and, on December 6 at 03:20 (Bangladesh time), explicitly authorized the 3.0 static frontend and its deployment to the existing production site. We record both facts here rather than treat the question as closed: the interpretation is the owner's, and the organizers can still rule against it.

What the 3.0 change contains: a static website only. It adds prepared illustrations, authored copy and modeled scenario arithmetic that runs in the browser as plain functions (`src/content/commercial.ts`). It adds no backend, database, API, model call, drafting, verification or export logic, and the build has no network code (a source scan for `fetch`, `XMLHttpRequest`, `WebSocket`, storage and workers returns nothing). The rollback point is commit `988ba9b`, the version submitted before the extension.

## December 6 update 2: the five-layer product vision

On December 6 the project owner issued a written brief to evolve the existing website into the five-layer product vision. The brief asked that the deadline discrepancy not be assumed away. The basis is unchanged from the update above: the organizers' December 5 email extending the deadline to December 6, 11:59 AM and inviting teams to "use this additional window to refine your work", together with the owner's earlier written acceptance of the remaining interpretive uncertainty under rulebook §5.3. Nothing new from the organizers was found that changes this. The question remains the owner's interpretation, and the organizers can rule otherwise.

What the five-layer change contains: static frontend only. New authored copy and data (`src/content/layers.ts`), new evidence entries, a scroll-driven SVG diagram, a tabbed prepared story and filters. No backend, database, API, model, training, data pipeline, compiler, optimizer, verifier, scheduler or machine control was added, and the build still contains no network code. The site states: "Round 1 static concept. All workflow examples are prepared illustrations. Functional AI, compilation, verification, optimization and factory intelligence are proposed capabilities, not implemented systems." No commit is backdated. The rollback point is the previous production deployment of commit `59a6eca`.

Everything else in this file stands as reviewed on December 5.

## December 6 update 3: final quality-assurance pass

On December 6, before any Round 1 artifact was submitted and inside the organizer's extension window (to 11:59 AM Dhaka), the owner requested a final consistency pass. Changes are wording, disclosure and documentation only: the pilot price is stated for its whole 60-day period, the validation scope is worded as not yet qualified, the maturity scale uses one vocabulary, the economic inputs and equations are fully disclosed (`ECONOMIC_MODEL.md`), market figures are tiered from export value to unsized software revenue, and `SUBMISSION_BASELINE.md` records the canonical facts. No functional capability, backend, data store or AI was added. The basis is the same as update 2.
