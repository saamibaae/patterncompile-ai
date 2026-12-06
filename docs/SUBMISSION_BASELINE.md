# Submission baseline (canonical facts for the website, seven-slide PDF and pitch video)

Status: Round 1 preliminary submission, December 6, 2026. Where this file and the data files differ, the data files win: `src/content/layers.ts` (architecture, roles, maturity, expansion, landscape), `src/content/commercial.ts` (prices and scenarios), `src/content/evidence.ts` (research register), `src/content/prepared.ts` (ST-014). Detail lives in `FIVE_LAYER_PRODUCT_SPECIFICATION.md`, `FIVE_LAYER_ARCHITECTURE.md`, `ECONOMIC_MODEL.md`, `EVIDENCE_INVENTORY.md`, `COMPETITIVE_POSITIONING.md` and `COMPETITION_COMPLIANCE.md`.

## Identity

- **Title:** PatternCompile-AI
- **One sentence:** AI-assisted garment engineering and closed-loop production intelligence for Bangladesh's RMG sector, built on one human-confirmed garment record.
- **Hero line:** Engineer the garment. Verify the decision. Improve the factory.
- **Disclosure (verbatim):** Round 1 static concept. All workflow examples are prepared illustrations. Functional AI, compilation, verification, optimization and factory intelligence are proposed capabilities, not implemented systems.

## Architecture: layers are the scope, modules are the tools, roles are the rules

| Layer | Version family | Question |
|---|---|---|
| 1 Garment Intelligence | 3.0–4.0 | Are we engineering the correct garment? |
| 2 Production Decision Support | 5.0–8.0 | Are we making the right production decisions for that garment? |
| 3 Resource and Quality Intelligence | 9.0–12.0 | Are we using resources efficiently and containing quality failures? |
| 4 Order Lifecycle Intelligence | 13.0–15.0 | Can the whole order be fulfilled with acceptable risk and technically qualified alternatives? |
| 5 Closed-Loop Factory Intelligence | 16.0–20.0 | Can the factory learn from verified outcomes and improve future decisions? |

Version families describe capability evolution and product scope, not releases, dates or maturity. Layers are not the order an order moves through: fabric qualification and feasibility checks happen before release, completed-order knowledge arrives afterwards, and the loop carries later knowledge back into earlier decisions.

**Six V3 modules:** Specification Intelligence · Sample Verification Intelligence · Cost Intelligence · Grading and Measurement Intelligence · Fabric and Consumption Intelligence · Generalized Pattern Engineering Intelligence.

**Five execution roles:** AI proposes · deterministic software calculates · independent verification checks · people confirm and approve · physical validation establishes real-world performance.

**Confirmed Garment Record (CGR):** the human-confirmed, source-linked, revision-controlled record of one style. Later layers link their own records to it (qualified pattern, order context, material and production events, quality and resource outcomes, approved improvement knowledge) instead of copying values. It is not an ERP database.

## Maturity

| Level | Meaning | Status |
|---|---|---|
| L1 | Static concept and prepared illustrations | **Only level claimed** |
| L2 | Functional proof of concept | Not reached |
| L3 | Independently validated within a defined scope | Not reached |
| L4 | Industrially validated and deployable | Not reached |

**Initial validation scope:** one adult crew-neck knit tee, one garment block, one jersey fabric lot to be measured, and one rib material to be qualified. Nothing has been sewn, measured, run or piloted. Only Layer 1 has a static exhibit; Layers 2–5 are proposed.

**Implemented:** a static React site and Pattern Studio with three prepared cases. **Proposed, not implemented:** AI extraction or vision, pattern compilation, independent verification, optimization, file export, fingerprints, data ingestion, any Layer 2–5 capability.

## ST-014 revision B (prepared illustration)

- Adult short-sleeve crew-neck knit tee; front and back flats; body cotton single jersey, neckband rib (never body jersey).
- Revision A → B: body length 680 → 690 mm (HPS), sleeve length 200 → 205 mm.
- Finished flat chest: target 520 mm, tolerance ±5, accepted 515–525. Prepared export 530 mm: **+10 mm from target, +5 mm beyond the upper limit** → HOLD, which persists until the corrected export (520 mm) is independently rechecked. A digital pass is not fit.
- Sample check: sleeve 213 vs 205 ± 5 → +8 mm, 3 mm over the limit, HOLD; body 692 vs 690 ± 10, within.
- Grading: S 500, M 520, L 540, XL 565, XXL 585 mm half chest; one flag, L → XL is +25 where the rule is +20.
- Pieces: four pattern components (front, back, sleeve, neckband), five physical cuts (sleeve cut 2 as a mirrored pair). Schematic geometry uses 10 mm seam allowance and a 25 mm hem.
- Abstention: if the back view is missing, the case goes to Needs review; hidden geometry is never inferred.
- Pattern Studio states: supported tee → To patternmaker; width outside tolerance → HOLD; missing back view → Needs review.

## Research register (from `evidence.ts`)

72 entries · 60 external · 17 peer-reviewed (6 of them read as abstract only) · 41 source-checked · 7 abstract-only in total · 12 carried forward · 12 project hypotheses (labelled, not evidence). 14 vendor entries stay labelled as vendor claims. Layer coverage overlaps (one source can support several layers): L1 61, L2 21, L3 13, L4 9, L5 9. No duplicate URLs or titles. The DMAIC 35% headline is excluded; Coats Digital at Azim Group is a vendor case, not a partner.

## Market (BGMEA compilation of EPB data, FY2025–26, checked December 6)

Apparel exports US$38,701.15M. Trousers 12,833.18; T-shirts and knitted shirts 8,143.24; sweaters 5,160.53; shirts and blouses 2,833.03; underwear 2,076.68. Sum US$31,046.66M = 80.22% (shown as US$31.05B, 80.2%). Knit total 20,623.83.

Interpretation, in order: industry export value → categories relevant to the long-term vision → purchasing organisations (exporters and buying houses with sample rooms, not yet counted from a checked source) → initial serviceable segment (knitwear exporters with in-house sample rooms) → software revenue (not sized; no TAM, SAM or SOM claimed).

## Commercial hypotheses (see `ECONOMIC_MODEL.md`)

- 60-day shadow pilot: BDT 25,000 per site for the whole pilot (not monthly).
- Review: BDT 12,000 per site per month. Full: BDT 20,000 per site per month = the six V3 modules (Layer 1), not the five-layer vision. Engineering add-on BDT 8,000 exists in the V3 specification only.
- Layers 2–5: not priced. No customer, quote, pilot or payment exists.
- Modeled Full net per site-month: adverse −30,138; conservative −25,741; base +21,470; optimistic +199,820.
- Base Full gross 49,470 = 39,600 recovered expert time + 9,870 cash-like. Cash-only net −18,130: cash-only break-even is not reached at base. Break-even about 85 styles a month (Full), 75 (Review).

## SDG

12.5 primary (waste prevention); 12.2 supporting and conditional (efficient resource use); 9.4 secondary (industrial resource efficiency). One proposed mechanism per layer (`layers.ts`, `sdg`). Mechanisms are not outcomes; project metrics are not official UN indicators; the same kilogram is never counted as both avoided and recovered. No kilograms, carbon or percentages are claimed.

## Competition

Complements CAD, PLM, ERP, virtual sampling, marker and planning systems. Differentiation thesis, to be validated against competent incumbent workflows: a human-confirmed garment record connected to independent artifact verification, engineering-aware production decisions, traceable operational outcomes and governed continuous improvement. Absence of public evidence is not absence of a capability.

## Never say

Operational, production-ready, industrially certified, proven, validated by factories, real-time factory intelligence, fully autonomous, deployed AI, guaranteed savings, ROI, or any customer, partner, pilot or measured result.
