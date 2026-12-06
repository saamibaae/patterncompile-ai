# Economic model appendix (modeled, not measured)

Source of truth: `src/content/commercial.ts`. The website table and this appendix are generated from or checked against it; `npm run check:content` fails the build if the model drifts from the published figures. Every input is an assumption chosen by the team. No customer, quote, pilot or payment exists. Currency: BDT per site-month unless stated.

## Prices (hypotheses)

| Item | Price | Period |
|---|---|---|
| Shadow pilot | 25,000 | per site, for the whole 60-day pilot (not monthly) |
| Review tier | 12,000 | per site per month |
| Full tier | 20,000 | per site per month; the six V3 modules (Layer 1), not the five-layer vision |

Layers 2–5 are not priced and are not part of any tier.

## Equations

For each event type, time value = events × minutes saved ÷ 60 × loaded rate.

| Event type | Events per month | Module |
|---|---|---|
| Intake | styles × (1 + revisions per style) | Specification |
| Sample | styles × sample rounds per style | Sample Verification |
| Grading | styles × graded share | Grading and Measurement |
| Cost | styles × revisions per style | Cost |
| Drafting | eligible tee styles | Generalized Pattern Engineering (Full only) |

- Review value = intake + sample + grading + cost time + 0.7 × (avoided-material pool − failure cost) per style × styles.
- Full value = Review value + drafting time + 0.3 × (pool − failure cost) per style × eligible tees. Because eligible tees are a subset of styles, no style is credited with more than 100% of its pool (0.7 + 0.3).
- Net = value − tier fee − other cost K.
- Cash-like value (Full) = the two material terms only (pool − failure cost); recovered time is excluded.
- Break-even styles = (fee + K) ÷ value × styles, assuming every event scales with style volume.

## Inputs

| Input | Conservative | Base | Optimistic | Adverse |
|---|---|---|---|---|
| Styles per month | 60 | 150 | 250 | 40 |
| Eligible tee styles | 50 | 120 | 160 | 30 |
| Revisions per style | 0.5 | 1 | 1.5 | 0.3 |
| Sample rounds per style | 2 | 3 | 3 | 2 |
| Share of styles graded | 60% | 70% | 80% | 60% |
| Minutes saved per intake event | 2 | 7 | 14 | 0 |
| Minutes saved per sample round | 1 | 3 | 6 | 0.5 |
| Minutes saved per graded style | 1 | 4 | 8 | 0.5 |
| Minutes saved per costed revision | 0 | 3 | 6 | 0 |
| Minutes saved per eligible tee drafted | 3 | 8 | 16 | 0 |
| Loaded rate, BDT per hour | 300 | 450 | 600 | 300 |
| Avoided-material pool, BDT per style | 4 | 75 | 150 | 1.25 |
| Failure and review cost, BDT per style | 7 | 5 | 10 | 12 |
| Other cost K, BDT per month | 8,000 | 8,000 | 8,000 | 10,000 |

## Worked base scenario

| Term | Arithmetic | BDT |
|---|---|---|
| Intake time | 300 events × 7 min ÷ 60 × 450 | 15,750 |
| Sample time | 450 × 3 ÷ 60 × 450 | 10,125 |
| Grading time | 105 × 4 ÷ 60 × 450 | 3,150 |
| Cost time | 150 × 3 ÷ 60 × 450 | 3,375 |
| Review material | 0.7 × (11,250 − 750) | 7,350 |
| **Review value** | | **39,750** |
| Drafting time | 120 × 8 ÷ 60 × 450 | 7,200 |
| Engineering material | 0.3 × (9,000 − 600) | 2,520 |
| **Full value** | | **49,470** |
| of which recovered expert time | 15,750 + 10,125 + 3,150 + 3,375 + 7,200 | 39,600 |
| of which cash-like (material and rework) | 7,350 + 2,520 | 9,870 |
| **Net, Full** | 49,470 − 20,000 − 8,000 | **+21,470** |
| Cash-only net, Full | 9,870 − 28,000 | −18,130 |
| Break-even, Full | 28,000 ÷ 49,470 × 150 | ≈ 85 styles |
| Net, Review | 39,750 − 12,000 − 8,000 | +19,750 |

Recovered expert time becomes cash only if the freed capacity is used. At base, cash-only break-even is not reached at the BDT 20,000 Full fee.

## All scenarios (Full tier unless stated)

| Output | Conservative | Base | Optimistic | Adverse |
|---|---|---|---|---|
| Review value | 1,554 | 39,750 | 195,500 | −41 |
| Full value | 2,259 | 49,470 | 227,820 | −138 |
| of which recovered time | 2,430 | 39,600 | 196,600 | 260 |
| of which cash-like | −171 | 9,870 | 31,220 | −398 |
| Net, Review | −18,446 | +19,750 | +175,500 | −22,041 |
| **Net, Full** | **−25,741** | **+21,470** | **+199,820** | **−30,138** |
| Cash-only net, Full | −28,171 | −18,130 | +3,220 | −30,398 |
| Break-even styles, Review / Full | 772 / 744 | 75 / 85 | 26 / 31 | none |

Cash-like values can be negative where the assumed failure and review cost exceeds the avoided-material pool.

## Known limits

- Minutes saved, pools and failure costs are not measured; the pilot exists to measure them against the site's current process.
- Linear scaling with style volume is a simplification.
- The earlier tee-only concept's adverse figure (−20,322 in commercial document 02 v2) is internally inconsistent with its own gross (−322) and is not quoted. The model reproduces the v2 gross values only for comparison (base 21,900).
