# Evidence inventory (Research & Evidence Centre, five-layer edition)

This file mirrors the register shown at [patterncompile-ai.vercel.app/#research](https://patterncompile-ai.vercel.app/#research). The site reads the same data from `src/content/evidence.ts`; the counts and tables below are generated from that file by `node scripts/evidence-inventory.mjs`, not typed by hand.

**Totals:** 72 entries; 60 external sources; 17 peer-reviewed; 41 with the source opened and checked; 7 abstract only; 12 carried from earlier research rounds and not re-read; 12 project hypotheses or plans, labelled as such.

**By product layer** (one entry can support several layers and is counted once per layer): L1 Garment Intelligence 61; L2 Production Decision Support 21; L3 Resource and Quality Intelligence 13; L4 Order Lifecycle Intelligence 9; L5 Closed-Loop Factory Intelligence 9.

**Rules.** Nothing here is a measured PatternCompile-AI result. Vendor claims are vendor-reported. Project entries (status "Project hypothesis") are assumptions or plans. Every entry keeps its limits on the site.

## Status labels

- **Source checked** (`checked`): The cited passage, table or page was opened and read in the Dec 5–6 research rounds.
- **Abstract only** (`abstract`): Only the abstract or bibliographic record was read. Detailed results are not relied on.
- **Carried, not re-read** (`carried`): Read in an earlier research round and not re-opened for 3.0. Treat with more caution.
- **Project hypothesis** (`model`): Our own plan or model. Every input is assumed; nothing is measured.

## Evidence types

- `peer`: Peer-reviewed
- `preprint`: Preprint
- `institutional`: Institutional report
- `statistics`: Official statistics
- `survey`: Industry survey
- `vendor`: Vendor-reported
- `practice`: Self-reported practice
- `signal`: Market signal
- `standard`: Standard or specification
- `open`: Open-source record
- `project`: Project model or plan

## A. Bangladesh RMG industry and market (13)

| ID | Source | Type | Status | Modules | Layers | Locator | Origin |
|---|---|---|---|---|---|---|---|
| A1 | [Export Performance (EPB data compiled by BGMEA)](https://bgmea.com.bd/index.php/page/Export_Performance), BGMEA, FY2025–26 | Official statistics | Source checked | CGR | L1 | Apparel exports by broad and major category | S09 / E24 |
| A2 | [CED Annual Report 2025](https://ced.bracu.ac.bd/wp-content/uploads/2026/05/CED-Annual-Report-2025_Revised.pdf#page=69), Centre for Entrepreneurship Development, BRAC University, 2025 | Institutional report | Source checked | CGR | L1 | Printed p.67 | S11 / E25 |
| A3 | [Study on the Decline of Women Workers in the Textile Industry in Bangladesh](https://www.giz.de/sites/default/files/media/pkb-document/2025-07/giz2024-en-eti-bracu-study-decline-women-workers-textile-industry-bangladesh.pdf#page=35), Rahman, Khan, Shahrier and Akbar (BRAC University, GIZ, ETI), 2023 | Institutional report | Source checked | CGR | L1 | Table 2, printed p.32 | S12 |
| A4 | [Brief Methodology of Mapped in Bangladesh (MiB)](https://ced.bracu.ac.bd/wp-content/uploads/2025/07/MiB-Methodology-.pdf), BRAC University CED, 2017–21 | Institutional report | Source checked | CGR | L1 | pp. 1–2 | S10 |
| A5 | [Compendium of Good Management Practices in the Ready-Made Garments Sector, Practice 23](https://www.ilo.org/publications/compendium-good-management-practices-ready-made-garments-sector), International Labour Organization, 2018 | Institutional report | Carried, not re-read | M05 | L1, L3, L5 | Practice 23, printed p.57 | S03 / E06 |
| A6 | [Competency-based Learning Material: Apparel Merchandising (student guide)](https://lms.seip-fd.gov.bd/uploads/lecture/1697361175-Competency-based-Learning-Material-Apparel-Merchandising-Student-Guide.pdf#page=121), Bangladesh Finance Division, SEIP, n.d. | Institutional report | Carried, not re-read | M01, M02 | L1 | p.121 | E12 |
| A7 | [Quality Manual](https://clt-bd.com/wp-content/uploads/2022/07/QUALITY-MANUAL-BOOK.pdf#page=6), CLT BD, 2022 | Self-reported practice | Carried, not re-read | M02, M06 | L1 | Procedures 6–8 | E13 |
| A8 | [Trim Wear Ltd company website](https://trimwearltd.com/), Trim Wear Ltd, 2026 | Self-reported practice | Source checked | CGR, M01, M02 | L1 | Home page | E15 |
| A9 | [Cloths R Us Ltd implements Skylark Soft Limited’s buying-house ERP](https://textilefocus.com/cloths-r-us-ltd-implements-skylark-soft-limiteds-buying-house-erp-to-advance-sustainable-fashion-practices/), Textile Focus, 2024 | Self-reported practice | Source checked | CGR | L1 | Article body | E14 |
| A10 | [Customer Story: Urmi Group](https://www.lectra.com/sites/default/files/2021-12/customer-story-urmi-en_0.pdf#page=5), Lectra, 2021 | Vendor-reported | Source checked | M05, M06 | L1 | PDF pp. 2, 5–6 | S13 / E09 |
| A11 | [Pattern Master – Knitwear (job posting)](https://bdjobs.com/h/details/1550733?ln=1), JK Group via Bdjobs, 2026 | Market signal | Carried, not re-read | M03, M06 | L1 | Requirements | S14 / E10 |
| A12 | [Pattern/CAD Master (job posting)](https://bdjobs.com/h/details/1553943?ln=1), Vero Style Ltd via Bdjobs, 2026 | Market signal | Carried, not re-read | M01, M02, M05, M06 | L1 | Requirements | S15 / E11 |
| A13 | [Implementation of 5S in Product Development Section of Apparel Industry in Bangladesh](https://publications.rwth-aachen.de/record/1033418/files/1033418.pdf), Habib et al., 2026 | Institutional report | Source checked | CGR, M01 | L1, L5 | Case methods and results | S06 |

## B. Problem validation (6)

| ID | Source | Type | Status | Modules | Layers | Locator | Origin |
|---|---|---|---|---|---|---|---|
| B1 | [Squeezing workers’ rights in global supply chains: purchasing practices in the Bangladesh garment export sector in comparative perspective](https://doi.org/10.1080/09692290.2019.1625426), Mark Anner, Review of International Political Economy 27(2) 320–347, 2020 | Peer-reviewed | Source checked | CGR, M01 | L1 | Author version p.16, “Survey findings: sourcing squeeze” | 3.0 audit §1.1 |
| B2 | [Better Buying Purchasing Practices Index Report 2025](https://cascale.org/wp-content/uploads/2025/11/Cascale-BBPPI-Report-11-2025.pdf), Cascale (Better Buying), 2025 | Industry survey | Source checked | M01 | L1, L4 | §2.2, p.15, Figure 6; Table A4 | 3.0 audit §1.2 |
| B3 | [Study on Factors Delaying Lead Time in the Apparel Supply Chain Management: A Case Study on the Order of Execution Strategies of a Garment Factory in Bangladesh](https://doi.org/10.19044/esj.2020.v16n3p244), Sabbir Ahmed Abir, European Scientific Journal, 2020 | Peer-reviewed | Source checked | M02, M03 | L1, L4 | Table 3 p.248; §3.2 p.249 | S04 / E07 |
| B4 | [Technology adoption in the apparel industry of Bangladesh: a qualitative study](https://doi.org/10.1108/rjta-08-2024-0143), Iqbal and Su, Research Journal of Textile and Apparel, 2026 | Peer-reviewed | Abstract only | CGR | L1, L5 | Abstract and methods | S07 |
| B5 | [3D Virtual Technology Adoption in Apparel Manufacturing: A TOE Framework Approach](https://doi.org/10.31274/itaa.18651), Iqbal and Ferdous, ITAA Proceedings, 2024 | Peer-reviewed | Abstract only | CGR, M06 | L1 | Extended abstract | S08 |
| B6 | [Virtual Fit vs. Physical Fit: How Well Does 3D Simulation Represent the Physical Reality?](https://doi.org/10.15221/20.21), Zangue, Pirch, Klepser and Morlock, 3DBODY.TECH, 2020 | Peer-reviewed | Source checked | M02, M06 | L1 | §§2–4 | S26 |

## C. Specification and revision intelligence (2)

| ID | Source | Type | Status | Modules | Layers | Locator | Origin |
|---|---|---|---|---|---|---|---|
| C1 | Search for a public benchmark of buyer tech-pack measurement extraction, PatternCompile-AI research round, 2026 | Project model or plan | Project hypothesis | M01 | L1 | One web search plus the earlier dataset matrix | E29 |
| C2 | AI capability cards A1–A4: tables, OCR, measurement names, buyer comments, PatternCompile-AI 3.0 product specification, 2026 | Project model or plan | Project hypothesis | M01 | L1 | 03_PRODUCT_SPECIFICATION_V3 §5.1 | Spec §5.1 |

## D. Sample measurement reconciliation (2)

| ID | Source | Type | Status | Modules | Layers | Locator | Origin |
|---|---|---|---|---|---|---|---|
| D1 | [ASTM D2594/D2594M-21: Standard Test Method for Stretch Properties of Knitted Fabrics Having Low Power](https://store.astm.org/d2594_d2594m-21.html), ASTM International, 2021 | Standard or specification | Source checked | M02, M06 | L1, L4 | Scope | S35 |
| D2 | Module 02 measurement protocol, PatternCompile-AI 3.0 product specification, 2026 | Project model or plan | Project hypothesis | M02 | L1 | 03_PRODUCT_SPECIFICATION_V3 §4.2 | Spec §4.2 |

## E. Revision cost and commercial intelligence (2)

| ID | Source | Type | Status | Modules | Layers | Locator | Origin |
|---|---|---|---|---|---|---|---|
| E1 | PatternCompile-AI 3.0 commercial feasibility model, PatternCompile-AI team, 2026 | Project model or plan | Project hypothesis | M03 | L1 | 02_COMMERCIAL_FEASIBILITY_V3 §§5–6 | E32 / doc 02 |
| E2 | Paid shadow pilot and its measures, PatternCompile-AI 3.0 commercial and validation plans, 2026 | Project model or plan | Project hypothesis | CGR, M01, M02, M03 | L1 | 02_COMMERCIAL_FEASIBILITY_V3 stage 1; 06_VALIDATION_MASTERPLAN | doc 02 / doc 06 |

## F. Grading and measurement intelligence (1)

| ID | Source | Type | Status | Modules | Layers | Locator | Origin |
|---|---|---|---|---|---|---|---|
| F1 | Module 04 grading audit design, PatternCompile-AI 3.0 product specification, 2026 | Project model or plan | Project hypothesis | M04 | L1 | 03_PRODUCT_SPECIFICATION_V3 §4.4 and §5 (A6) | Spec §4.4 |

## G. Fabric and consumption intelligence (4)

| ID | Source | Type | Status | Modules | Layers | Locator | Origin |
|---|---|---|---|---|---|---|---|
| G1 | [ESICUP 2D irregular packing datasets](https://github.com/ESICUP/datasets), EURO Special Interest Group on Cutting and Packing, n.d. | Open-source record | Carried, not re-read | M05 | L1, L2, L3 | 2D irregular instances (Albano, Mao) | E30 |
| G2 | [From sketch to garment: a digital-first workflow for women’s trouser development utilizing CLO3D](https://medcraveonline.com/JTEFT/JTEFT-12-00459.pdf), Habib, Sayeed and Akter, Journal of Textile Engineering & Fashion Technology, 2026 | Peer-reviewed | Carried, not re-read | M05, M06 | L1 | Results | existing site |
| G3 | Module 05 scope: check and estimate, not predict, PatternCompile-AI 3.0 product specification, 2026 | Project model or plan | Project hypothesis | M05 | L1, L2, L3 | 03_PRODUCT_SPECIFICATION_V3 §4.5, A7–A8 | Spec §4.6 / §5 |
| G4 | [Marker planning problem in the apparel industry: Hybrid PSO-based heuristics](https://doi.org/10.1016/j.asoc.2022.108928), Tsao, Delicia and Vu, Applied Soft Computing 123, 108928, 2022 | Peer-reviewed | Abstract only | M05 | L2, L3 | Bibliographic record | Five-layer audit §17.6 |

## H. Pattern engineering and garment generation (9)

| ID | Source | Type | Status | Modules | Layers | Locator | Origin |
|---|---|---|---|---|---|---|---|
| H1 | [GarmentCode: Programming Parametric Sewing Patterns](https://doi.org/10.1145/3618351), Korosteleva and Sorkine-Hornung, ACM Transactions on Graphics, 2023 | Peer-reviewed | Source checked | M06 | L1 | §3, seam interfaces | S23 |
| H2 | [GarmentCodeData: A Dataset of 3D Made-to-Measure Garments With Sewing Patterns](https://doi.org/10.3929/ethz-b-000690432), Korosteleva et al., ETH Zürich, 2024 | Peer-reviewed | Source checked | M06 | L1 | Repository overview | S24 |
| H3 | [Design2GarmentCode: Turning Design Concepts to Tangible Garments Through Program Synthesis](https://openaccess.thecvf.com/content/CVPR2025/papers/Zhou_Design2GarmentCode_Turning_Design_Concepts_to_Tangible_Garments_Through_Program_Synthesis_CVPR_2025_paper.pdf), Zhou et al., CVPR, 2025 | Peer-reviewed | Carried, not re-read | M06 | L1 | Results | existing site |
| H4 | [PatternGSL: A Structured Specification Language for Template-Free and Simulation-Ready 3D Garments](https://arxiv.org/abs/2606.24564), Li et al., 2026 | Preprint | Abstract only | M06 | L1 | Abstract | S25 |
| H5 | [Development of AI-based garment design process integrating flat sketch and pattern making](https://doi.org/10.1108/IJCST-03-2025-0048), Lee and Kim, International Journal of Clothing Science and Technology, 2026 | Peer-reviewed | Abstract only | M06 | L1 | Publisher abstract | S22 |
| H6 | [GarmentDiffusion (IJCAI 2025 proceedings)](https://www.ijcai.org/proceedings/2025/0163.pdf), IJCAI 2025 proceedings, 2025 | Peer-reviewed | Carried, not re-read | M06 | L1 | Paper | competitive notes |
| H7 | [The Benefits of using Computerized System over Manual System in Apparel Production](https://doi.org/10.3329/gubjse.v8i1.62330), Datta, Uddiin, Rahman and Helal, GUB Journal of Science and Engineering, 2022 | Peer-reviewed | Source checked | M06 | L1 | Figure 6 | S05 / E08 |
| H8 | [Scalable Vector Graphics (SVG) 2: Coordinate Systems, Transformations and Units](https://www.w3.org/TR/SVG2/coords.html), W3C, 2018– | Standard or specification | Source checked | M06 | L1 | §§8.6, 8.9 | S33 |
| H9 | [ASTM D6673-10: Sewn Products Pattern Data Interchange, Data Format](https://store.astm.org/d6673-10.html), ASTM International, 2010 (withdrawn 2019) | Standard or specification | Source checked | M06 | L1 | Scope and status | S34 |

## I. Competitive intelligence (16)

| ID | Source | Type | Status | Modules | Layers | Locator | Origin |
|---|---|---|---|---|---|---|---|
| I1 | [AI for Fashion PLM and ERP: AI Techpack Reader](https://www.worldfashionexchange.com/ai-for-fashion-plm-erp), World Fashion Exchange (WFX), 2026 | Vendor-reported | Source checked | M01 | L1, L2 | Product page | E16 |
| I2 | [Sample management software](https://www.worldfashionexchange.com/fashion-plm-software/sample-management-software), World Fashion Exchange (WFX), 2026 | Vendor-reported | Source checked | M02 | L1, L2 | Product page | E17 |
| I3 | [Techpacker pricing and fit-sheet QA](https://techpacker.com/pricing/), Techpacker, 2026 | Vendor-reported | Source checked | M02, M03, M04 | L1, L2 | Pricing and QA pages | E18 |
| I4 | [Optitex O/26 release](https://optitex.com/optitex-o26-release/), Optitex, 2026 | Vendor-reported | Source checked | M04, M05, M06 | L1, L2 | Dynamic Measurement Chart; Nest++ Pro | S17 / E19 |
| I5 | [VS Auto Grading Plugin](https://help.browzwear.com/en/articles/16977038-vs-auto-grading-plugin), Browzwear, 2026 | Vendor-reported | Source checked | M01, M04 | L1, L2 | Tech Pack PDF path | S19 / E21 |
| I6 | [POM (Points of Measure)](https://help.browzwear.com/en/articles/17748295-pom-points-of-measure), Browzwear, 2026 | Vendor-reported | Source checked | M02, M06 | L1, L2 | POM Target and Apply Changes | S18 |
| I7 | [TUKA APM: Automated Pattern Making](https://tukatech.com/products/tuka-apm), Tukatech, 2026 | Vendor-reported | Source checked | M06 | L1, L2 | Product workflow | S16 / E22 |
| I8 | [AccuMark Walk Pieces](https://gerber-help.lectra.com/AccuMark/PDS/Function_Walk_Pieces.htm), Lectra (Gerber AccuMark), 2026 | Vendor-reported | Source checked | M06 | L1, L2 | Walk results and notches | S20 / E23 |
| I9 | [CLO: 2D Pattern (DXF) Import/Export, Check Sewing Length, pricing](https://support.clo3d.com/hc/en-us/articles/115000493067-2D-Pattern-DXF-Import-Export), CLO Virtual Fashion, 2026 | Vendor-reported | Source checked | M06 | L1, L2 | Import/export options | S21 |
| I10 | [Style3D Studio release notes](https://help.style3d.com/studio/en/1f8f/120a2), Style3D, 2026 | Vendor-reported | Carried, not re-read | M06 | L1, L2 | V9.0 release notes | competitive notes |
| I11 | [Modaris V8R5 release note](https://go.lectra.com/rs/448-ANF-726/images/modaris-V8R5_release-note_en.pdf#page=3), Lectra, 2023 | Vendor-reported | Carried, not re-read | M04, M06 | L1, L2 | p.3 | S13 + notes |
| I12 | [FreeSewing (including the Teagan T-shirt pattern)](https://github.com/freesewing/freesewing), FreeSewing project, 2026 | Open-source record | Source checked | M06 | L1, L2 | Repository licence | E27 + notes |
| I13 | [Seamly2D](https://github.com/fashionfreedom/seamly2d), Fashion Freedom, 2026 | Open-source record | Carried, not re-read | M06 | L1, L2 | Releases | E27 + notes |
| I14 | fashionINSTA and Bangladesh-specific providers, PatternCompile-AI research, 2026 | Project model or plan | Project hypothesis | CGR | L1, L2 | 08_COMPETITIVE_INTELLIGENCE_V3 §4 | qualification CSV |
| I15 | [Valia Fashion: cutting-room and production workflow platform](https://www.lectra.com/en/fashion/products/valia-fashion), Lectra, 2026 | Vendor-reported | Source checked | M05 | L2, L4 | Product page | Five-layer audit §17.5 |
| I16 | [FastReactPlan case study: Azim Group](https://www.coatsdigital.com/wp-content/uploads/2022/01/Coats_Digital_Case_Study_FastReactPlan_Azim-Group_English.pdf), Coats Digital, undated (file dated 2022) | Vendor-reported | Source checked | CGR | L2, L4 | Case study text | Five-layer audit §17.9 |

## J. Sustainability and SDG evidence (5)

| ID | Source | Type | Status | Modules | Layers | Locator | Origin |
|---|---|---|---|---|---|---|---|
| J1 | [Goal 12: Ensure sustainable consumption and production patterns (Target 12.5, indicator 12.5.1)](https://sdgs.un.org/goals/goal12), United Nations DESA, 2030 Agenda | Institutional report | Source checked | M02, M05 | L1, L3 | Target 12.5; 12.2 | S27 / E26 |
| J2 | [Goal 9: Industry, innovation and infrastructure (Target 9.4, indicator 9.4.1)](https://sdgs.un.org/goals/goal9), United Nations DESA, 2030 Agenda | Institutional report | Source checked | CGR | L1, L3 | Target 9.4 | S28 / E26 |
| J3 | [The Fragmentation of Material Flows: Mapping Barriers to Circular Economy Adoption in Bangladesh’s Ready-Made Garment Sector](https://doi.org/10.1002/bse.71711), Chowdhury, Islam, Tan, Van Amber and Rahman, Business Strategy and the Environment, 2026 | Peer-reviewed | Source checked | M05 | L3, L4 | §3.1, Table 1; §§4.1, 4.2.4 | S29 |
| J4 | SDG and impact validation plan, PatternCompile-AI qualification research, 2026 | Project model or plan | Project hypothesis | M02, M05 | L1, L3 | Qualification pack, SDG note | SDG validation note |
| J5 | [Implementing circular economy principles in the apparel production process: Reusing pre-consumer waste for sustainability of environment and economy](https://doi.org/10.1016/j.clwas.2023.100108), Haq and Alam, Cleaner Waste Systems 6, 100108, 2023 | Peer-reviewed | Abstract only | M05 | L3 | Abstract | Five-layer audit §17.7 |

## K. Engineering feasibility and validation (6)

| ID | Source | Type | Status | Modules | Layers | Locator | Origin |
|---|---|---|---|---|---|---|---|
| K1 | [Licence check of candidate models](https://huggingface.co/models), Hugging Face and GitHub model records, 2026 | Open-source record | Source checked | M01, M06 | L1 | Licence fields | E28 |
| K2 | [Licence check of geometry code](https://github.com/maria-korosteleva/GarmentCode), GitHub repository records, 2026 | Open-source record | Source checked | M06 | L1 | Licence field | E27 |
| K3 | Build hardware and budget, PatternCompile-AI team, 2026 | Project model or plan | Project hypothesis | CGR | L1 | Project brief | E35 |
| K4 | Ten-day authorised build masterplan, PatternCompile-AI team, 2026 | Project model or plan | Project hypothesis | CGR, M01, M02, M03, M04, M05, M06 | L1 | 05_TEN_DAY_BUILD_MASTERPLAN §3 | doc 05 |
| K5 | Validation masterplan, PatternCompile-AI team, 2026 | Project model or plan | Project hypothesis | CGR, M01, M02, M03, M04, M05, M06 | L1, L5 | 06_VALIDATION_MASTERPLAN | doc 06 |
| K6 | [AetherMIND 2026 Official Rulebook and website](https://media.aethermind.bracucc.org/Aethermind%202026%20Official%20Rulebook.pdf), BRAC University Computer Club, 2026 | Institutional report | Source checked | CGR | L1 | §§1–7; §5.3 | S01 / E02–E05 |

## L. Lifecycle traceability and continuous improvement (6)

| ID | Source | Type | Status | Modules | Layers | Locator | Origin |
|---|---|---|---|---|---|---|---|
| L1 | [A Case Study of Six Sigma Define-Measure-Analyze-Improve-Control (DMAIC) Methodology in Garment Sector](https://doi.org/10.14807/ijmp.v8i4.650), Rahman, Shaju, Sarkar, Hashem, Hasan, Mandal and Islam, Independent Journal of Management & Production 8(4), 2017 | Peer-reviewed | Source checked | M02 | L3, L5 | Abstract; Fig. 3; pp.1309–1323 | Five-layer audit §17.10 |
| L2 | [Implementation of the Factory Improvement Toolset in the Asian garment sector: Final report](https://www.ilo.org/publications/implementation-factory-improvement-toolset-asian-garment-sector-final), International Labour Organization, 2023 | Institutional report | Source checked | CGR | L5 | Publication page and summary | Five-layer audit §17.11 |
| L3 | [Factory Improvement Toolset case studies: Bangladesh](https://www.ilo.org/publications/factory-improvement-toolset-case-studies-bangladesh), International Labour Organization, 2023 | Institutional report | Source checked | CGR | L5 | Publication page | Five-layer audit §17.11 |
| L4 | [Using graphs to link data across the product lifecycle for enabling smart manufacturing digital threads](https://www.nist.gov/publications/using-graphs-link-data-across-product-lifecycle-enabling-smart-manufacturing-digital), Hedberg, Bajaj and Camelio, ASME J. Computing and Information Science in Engineering 20(1), 2019 | Peer-reviewed | Abstract only | CGR | L2, L3, L4, L5 | NIST publication record; DOI 10.1115/1.4044921 | Five-layer audit §17.4 |
| L5 | [Digital Thread for Smart Manufacturing (programme)](https://www.nist.gov/programs-projects/digital-thread-smart-manufacturing), National Institute of Standards and Technology, concluded 2018 | Institutional report | Source checked | CGR | L2, L3, L4, L5 | Project page | Five-layer audit §17.4 |
| L6 | [EPCIS and Core Business Vocabulary, Release 2.0](https://ref.gs1.org/standards/epcis), GS1, ratified June 2022 | Standard or specification | Source checked | M05 | L3, L4 | Standard, §§7.3.3–7.3.7 | Five-layer audit §17.8 |

## Reconciliation with the research registers

Origin codes: `S01–S35` are rows of the qualification source register, `E01–E35` rows of `07_VERIFIED_EVIDENCE_REGISTER.csv` (3.0 research round), "doc 02/05/06" and "Spec" the 3.0 commercial, build, validation and product documents. Every row of both registers is either on the site, merged into another entry, or excluded below.

### Merged

| Register rows | Merged into | Why |
|---|---|---|
| E01, E03, E04, S02 | K6 | Competition dates, rubric and judging weights come from the organiser's website and rulebook; one entry carries them. |
| E02, E05 | K6 | Static-frontend window and build dates, same source. |
| E26 | J1, J2 | One UN register row split into Goal 12 and Goal 9 entries. |
| E27 | I12, I13, K2 | Code licences split per project. |
| E08, S05 | H7 | Same Datta et al. drafting-time exercise, listed once. |
| E25 | A2 | CED screening frame (3,320 units, 1,714 knit or mixed) sits with the CED annual report. |

### Excluded

| Register row | Claim | Reason |
|---|---|---|
| E20 | Inspectorio QRM auto-calculates AQL sample sizes and tolerances | Seen only in search snippets; the vendor page was not opened. Low confidence, so not shown. |
| E31 | v2 break-even 107 / 178 / 267 styles and stress cases | Retired v2 pricing (BDT 15,000 site licence). Superseded by the 3.0 model (E1). |
| E33 | Padma Textiles digital quality-management lead | Unverified lead; no checked source. |
| E34 | Team Group recruitment lead | Unverified lead; posting not confirmed. |
| S30, S31, S32 | Our own proposal PDF, repository and pitch film | Project artefacts, not evidence for a claim. |

### Five-layer audit, December 6 (seed register §17 of the five-layer brief)

Each seed was opened on December 6 and checked against the register before anything was added. Ten entries were added; three seeds were already present and were merged; one figure was deliberately left out.

| Seed | Outcome | Entry | What was checked |
|---|---|---|---|
| GarmentCodeData | Merged (already H2) | H2 | ETH research collection record: 115,000 data points, CC BY 4.0, published 2024-05-29. The brief's DOI (ethz-b-000673889) and the register's DOI (ethz-b-000690432) both point to ETH records for this work; one entry is kept. |
| Design2GarmentCode (CVPR 2025) | Merged (already H3) | H3 | Existing entry kept as is (status: carried). |
| GarmentCode, PatternGSL | Merged (already H1, H4) | H1, H4 | Existing entries kept. SewFormer is named in earlier research but has no entry; it is listed below as not added, because it was not re-opened. |
| NIST, Hedberg, Bajaj and Camelio 2019 | Added | L4 | NIST publication record: ASME JCISE 20(1), DOI 10.1115/1.4044921. Abstract level. |
| NIST Digital Thread programme | Added | L5 | Project page; the programme concluded in 2018. |
| Lectra Valia Fashion | Added | I15 | Product page (vendor description). |
| Tsao, Delicia and Vu 2022, marker planning | Added | G4 | Crossref record: Applied Soft Computing 123, 108928. Abstract not read; results not used. |
| Haq and Alam 2023 | Added | J5 | Crossref record (Cleaner Waste Systems 6, 100108) and abstract: one boys' T-shirt style at a Dhaka factory; about 2,238 secondary products from 218.6 kg surplus fabric, 212.13 kg reusable cutting waste and 210 rejected panels. Potential output, not measured recovery. |
| GS1 EPCIS | Added | L6 | Standard reference page: Release 2.0, ratified June 2022; what, when, where, why, how. Design reference only. |
| Coats Digital, Azim Group | Added | I16 | Vendor PDF: planning efficiency (plan vs actual) +15% in the first year; order confirmation 97% faster; reports 68% faster; document undated. Vendor-reported. |
| DMAIC in garment sector (IJMP 8(4) 2017) | Added, figure excluded | L1 | Full text: Bangladesh garment manufacturer. The abstract reports "about 35%" defect reduction, but the paper also reports defect rates of 43% falling to 2%, which do not reconcile. The entry is kept as process precedent; the 35% figure is not used anywhere. |
| ILO Factory Improvement Toolset, final report | Added | L2 | 27 enterprises in Cambodia, Bangladesh and Pakistan (not Bangladesh alone), March 2021 to February 2022. |
| ILO FIT case studies, Bangladesh | Added | L3 | Four Bangladesh factories, qualitative. |

**Not added (and why).** SewFormer, MobileNetV3 and DINOv2 papers: named in earlier research, not re-opened on December 6, so no new entry (model licences remain under K1). No other new sources were added to fill the gap list below; where evidence was not checked, the gap is recorded instead.

**Research gaps (open, labelled as gaps rather than filled with loosely related papers).** Apparel-specific digital-thread evidence; Bangladesh factory data fragmentation beyond J3; order-readiness decision studies; fabric substitute qualification practice in Bangladesh knit; lot-to-lot variability data; cross-factory transfer and domain shift for garment documents; industrial anomaly detection and root-cause evidence in apparel; controlled experiments in garment factories; human governance of industrial AI; model monitoring in production; factory data security; interoperability with CAD, PLM, ERP and quality tools. Each is a reason Layers 2 to 5 are labelled proposed capabilities.

### Known inconsistency carried from the commercial document

`02_COMMERCIAL_FEASIBILITY_V3` lists the earlier tee-only (v2) adverse case as a net of BDT −20,322; recomputing its own inputs gives a gross of −322 before fees. The site shows only the base v2 figure (BDT 21,900 gross) and the 3.0 scenarios, which `npm run check:content` recomputes on every check.
