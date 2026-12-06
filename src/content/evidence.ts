/**
 * Research & Evidence Centre: one structured register for every source the site relies on.
 * Compiled from the project's research rounds (Dec 5 qualification register S01–S35, the 3.0
 * evidence register E01–E35, the 3.0 claim audit and the competitive-intelligence notes).
 * Nothing here is new research: each entry restates what those rounds recorded, with its limits.
 * `ref` keeps the original register IDs so every entry can be traced back.
 */

export type Category = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J' | 'K' | 'L'
export type Kind = 'peer' | 'preprint' | 'institutional' | 'statistics' | 'survey' | 'vendor' | 'practice' | 'signal' | 'standard' | 'open' | 'project'
export type Status = 'checked' | 'abstract' | 'carried' | 'model'

export interface Evidence {
  id: string
  ref: string
  cat: Category
  also?: Category[]
  title: string
  by: string
  year: string
  kind: Kind
  status: Status
  url?: string
  locator?: string
  finding: string
  relevance: string
  limits: string
  /** 0 = the Confirmed Garment Record itself, 1–6 = modules. */
  modules: number[]
  /** Strategic product layers 1–5 the entry supports. When absent, derived from the category (see layersOf). */
  layers?: number[]
}

export const categories: Record<Category, { name: string; short: string }> = {
  A: { name: 'Bangladesh RMG industry and market', short: 'Industry' },
  B: { name: 'Problem validation', short: 'Problem' },
  C: { name: 'Specification and revision intelligence', short: 'Specification' },
  D: { name: 'Sample measurement reconciliation', short: 'Samples' },
  E: { name: 'Revision cost and commercial intelligence', short: 'Commercial' },
  F: { name: 'Grading and measurement intelligence', short: 'Grading' },
  G: { name: 'Fabric and consumption intelligence', short: 'Fabric' },
  H: { name: 'Pattern engineering and garment generation', short: 'Pattern' },
  I: { name: 'Competitive intelligence', short: 'Competition' },
  J: { name: 'Sustainability and SDG evidence', short: 'SDG' },
  K: { name: 'Engineering feasibility and validation', short: 'Feasibility' },
  L: { name: 'Lifecycle traceability and continuous improvement', short: 'Lifecycle' },
}

export const kinds: Record<Kind, string> = {
  peer: 'Peer-reviewed',
  preprint: 'Preprint',
  institutional: 'Institutional report',
  statistics: 'Official statistics',
  survey: 'Industry survey',
  vendor: 'Vendor-reported',
  practice: 'Self-reported practice',
  signal: 'Market signal',
  standard: 'Standard or specification',
  open: 'Open-source record',
  project: 'Project model or plan',
}

export const statuses: Record<Status, { name: string; note: string }> = {
  checked: { name: 'Source checked', note: 'The cited passage, table or page was opened and read in the Dec 5–6 research rounds.' },
  abstract: { name: 'Abstract only', note: 'Only the abstract or bibliographic record was read. Detailed results are not relied on.' },
  carried: { name: 'Carried, not re-read', note: 'Read in an earlier research round and not re-opened for 3.0. Treat with more caution.' },
  model: { name: 'Project hypothesis', note: 'Our own plan or model. Every input is assumed; nothing is measured.' },
}

/** V3 product specification names (03_PRODUCT_SPECIFICATION_V3 §2). Index 0 is the shared record. */
export const moduleNames = ['Confirmed Garment Record', 'Specification Intelligence', 'Sample Verification Intelligence', 'Cost Intelligence', 'Grading and Measurement Intelligence', 'Fabric and Consumption Intelligence', 'Generalized Pattern Engineering Intelligence']

export const evidence: Evidence[] = [
  // ---------- A. Bangladesh RMG industry and market ----------
  { id: 'A1', ref: 'S09 / E24', cat: 'A', title: 'Export Performance (EPB data compiled by BGMEA)', by: 'BGMEA', year: 'FY2025–26', kind: 'statistics', status: 'checked', url: 'https://bgmea.com.bd/index.php/page/Export_Performance', locator: 'Apparel exports by broad and major category',
    finding: 'Apparel exports US$38.70 bn; knitwear US$20.62 bn; T-shirts and knitted shirts US$8.14 bn.',
    relevance: 'Shows why a knit tee is a sensible first garment for a Bangladesh pilot.',
    limits: 'Trade value is not a software market. Factory revenue, export value and what a factory would pay for software are different numbers.', modules: [0] },
  { id: 'A2', ref: 'S11 / E25', cat: 'A', title: 'CED Annual Report 2025', by: 'Centre for Entrepreneurship Development, BRAC University', year: '2025', kind: 'institutional', status: 'checked', url: 'https://ced.bracu.ac.bd/wp-content/uploads/2026/05/CED-Annual-Report-2025_Revised.pdf#page=69', locator: 'Printed p.67',
    finding: '3,320 export-oriented factories mapped (at least 80% of output exported).',
    relevance: 'A broad screening frame for pilot sites.',
    limits: 'Says nothing about sample rooms, repeat tee styles, CAD use or willingness to pay.', modules: [0] },
  { id: 'A3', ref: 'S12', cat: 'A', title: 'Study on the Decline of Women Workers in the Textile Industry in Bangladesh', by: 'Rahman, Khan, Shahrier and Akbar (BRAC University, GIZ, ETI)', year: '2023', kind: 'institutional', status: 'checked', url: 'https://www.giz.de/sites/default/files/media/pkb-document/2025-07/giz2024-en-eti-bracu-study-decline-women-workers-textile-industry-bangladesh.pdf#page=35', locator: 'Table 2, printed p.32',
    finding: 'The historical mapped frame lists 1,571 knit and 406 mixed factory sites in four study geographies.',
    relevance: 'Sanity check on the number of knit sites a pilot could draw from.',
    limits: 'Older frame, different from the 2025 count. Tee eligibility unknown.', modules: [0] },
  { id: 'A4', ref: 'S10', cat: 'A', title: 'Brief Methodology of Mapped in Bangladesh (MiB)', by: 'BRAC University CED', year: '2017–21', kind: 'institutional', status: 'checked', url: 'https://ced.bracu.ac.bd/wp-content/uploads/2025/07/MiB-Methodology-.pdf', locator: 'pp. 1–2',
    finding: 'Explains how factories were censused, de-duplicated and screened; the initial census excluded EPZs.',
    relevance: 'Tells us what the factory counts above do and do not cover.',
    limits: 'Coverage and vintage differ from today. Not a count of buyer-ready sample rooms.', modules: [0] },
  { id: 'A5', ref: 'S03 / E06', cat: 'A', also: ['G'], title: 'Compendium of Good Management Practices in the Ready-Made Garments Sector, Practice 23', by: 'International Labour Organization', year: '2018', kind: 'institutional', status: 'carried', url: 'https://www.ilo.org/publications/compendium-good-management-practices-ready-made-garments-sector', locator: 'Practice 23, printed p.57',
    finding: 'One Bangladesh women’s-top sample unit bought CAD, trained its sampling staff and standardised its process, and reported an average sample-marker fabric saving above 5% over two months.',
    relevance: 'Evidence that investment in sample-room engineering is already being made, and that material effects can be measured.',
    limits: 'Bundled intervention (software, training and procedures together), no control group, marker count not given. Read in the qualification round; not re-opened for 3.0. Not a result for this project.', modules: [5] },
  { id: 'A6', ref: 'E12', cat: 'A', also: ['D'], title: 'Competency-based Learning Material: Apparel Merchandising (student guide)', by: 'Bangladesh Finance Division, SEIP', year: 'n.d.', kind: 'institutional', status: 'carried', url: 'https://lms.seip-fd.gov.bd/uploads/lecture/1697361175-Competency-based-Learning-Material-Apparel-Merchandising-Student-Guide.pdf#page=121', locator: 'p.121',
    finding: 'National training material teaches measurement sheets and the distinct sample types (fit, size set, pre-production).',
    relevance: 'Confirms the workflow the record and sample check are designed around.',
    limits: 'Curriculum description. No adoption or error rates.', modules: [1, 2] },
  { id: 'A7', ref: 'E13', cat: 'A', also: ['D'], title: 'Quality Manual', by: 'CLT BD', year: '2022', kind: 'practice', status: 'carried', url: 'https://clt-bd.com/wp-content/uploads/2022/07/QUALITY-MANUAL-BOOK.pdf#page=6', locator: 'Procedures 6–8',
    finding: 'A Bangladesh manufacturer’s manual lists size-set pattern rectification and test cutting as steps.',
    relevance: 'The correction loop PatternCompile-AI targets is written into real procedures.',
    limits: 'A procedure document. No compliance or error data.', modules: [2, 6] },
  { id: 'A8', ref: 'E15', cat: 'A', title: 'Trim Wear Ltd company website', by: 'Trim Wear Ltd', year: '2026', kind: 'practice', status: 'checked', url: 'https://trimwearltd.com/', locator: 'Home page',
    finding: 'A Dhaka buying house (since 2012, 35+ partner factories) describes a sample, measurement, revision and approval workflow with stated lead times.',
    relevance: 'Buying houses are a plausible second user of a shared, confirmed record.',
    limits: 'Marketing page. No error or cost data.', modules: [0, 1, 2] },
  { id: 'A9', ref: 'E14', cat: 'A', also: ['I'], title: 'Cloths R Us Ltd implements Skylark Soft Limited’s buying-house ERP', by: 'Textile Focus', year: '2024', kind: 'practice', status: 'checked', url: 'https://textilefocus.com/cloths-r-us-ltd-implements-skylark-soft-limiteds-buying-house-erp-to-advance-sustainable-fashion-practices/', locator: 'Article body',
    finding: 'A Bangladesh buying house adopted a local ERP with sample, time-and-action, inspection and merchandising modules.',
    relevance: 'Local firms do buy workflow software. PatternCompile-AI would sit beside an ERP, not replace it.',
    limits: 'Press release. Adjacent software adoption is not demand for this product.', modules: [0] },
  { id: 'A10', ref: 'S13 / E09', cat: 'A', also: ['I'], title: 'Customer Story: Urmi Group', by: 'Lectra', year: '2021', kind: 'vendor', status: 'checked', url: 'https://www.lectra.com/sites/default/files/2021-12/customer-story-urmi-en_0.pdf#page=5', locator: 'PDF pp. 2, 5–6',
    finding: 'A named Bangladesh group runs Modaris pattern CAD, cloud nesting and VectorFashion cutting.',
    relevance: 'Established CAD is already installed in large groups. PatternCompile-AI must complement it.',
    limits: 'Vendor case study. Benefits are bundled and not independently attributed.', modules: [5, 6] },
  { id: 'A11', ref: 'S14 / E10', cat: 'A', also: ['E'], title: 'Pattern Master – Knitwear (job posting)', by: 'JK Group via Bdjobs', year: '2026', kind: 'signal', status: 'carried', url: 'https://bdjobs.com/h/details/1550733?ln=1', locator: 'Requirements',
    finding: 'Advertises BDT 55,000–65,000 per month for a pattern master with Gerber CAD, grading and buyer-spec correction duties.',
    relevance: 'One indication of what expert pattern time costs a knit factory.',
    limits: 'One advertised range. Not a wage distribution, a hire or a software budget.', modules: [3, 6] },
  { id: 'A12', ref: 'S15 / E11', cat: 'A', title: 'Pattern/CAD Master (job posting)', by: 'Vero Style Ltd via Bdjobs', year: '2026', kind: 'signal', status: 'carried', url: 'https://bdjobs.com/h/details/1553943?ln=1', locator: 'Requirements',
    finding: 'A buying house asks for Optitex skills, sample corrections, specification and consumption duties in one role.',
    relevance: 'The six modules map onto tasks one person already does by hand.',
    limits: 'One posting. No proof of software purchase.', modules: [1, 2, 5, 6] },
  { id: 'A13', ref: 'S06', cat: 'A', also: ['B'], title: 'Implementation of 5S in Product Development Section of Apparel Industry in Bangladesh', by: 'Habib et al.', year: '2026', kind: 'institutional', status: 'checked', url: 'https://publications.rwth-aachen.de/record/1033418/files/1033418.pdf', locator: 'Case methods and results',
    finding: 'In one sample section, mixed patterns, materials and file practices were documented before a 5S intervention.',
    relevance: 'Shows how loose file and revision control looks in a real product-development room.',
    limits: 'One organisation, multi-part intervention. No isolated benefit or prevalence.', modules: [0, 1] },

  // ---------- B. Problem validation ----------
  { id: 'B1', ref: '3.0 audit §1.1', cat: 'B', title: 'Squeezing workers’ rights in global supply chains: purchasing practices in the Bangladesh garment export sector in comparative perspective', by: 'Mark Anner, Review of International Political Economy 27(2) 320–347', year: '2020', kind: 'peer', status: 'checked', url: 'https://doi.org/10.1080/09692290.2019.1625426', locator: 'Author version p.16, “Survey findings: sourcing squeeze”',
    finding: '26% of suppliers said buyers often change order specifications after production starts, 55% sometimes, 19% never. 223 factory owners and managers, surveyed March 2016 to March 2017.',
    relevance: 'Specification change is routine, which is why a revision-tracked record matters.',
    limits: 'Survey is 9–10 years old and centred on Gazipur and Mirpur. “Order specifications” is broader than measurements. Not a rate of affected orders and not a cost. Do not add 26 + 55 into a headline.', modules: [0, 1] },
  { id: 'B2', ref: '3.0 audit §1.2', cat: 'B', also: ['C'], title: 'Better Buying Purchasing Practices Index Report 2025', by: 'Cascale (Better Buying)', year: '2025', kind: 'survey', status: 'checked', url: 'https://cascale.org/wp-content/uploads/2025/11/Cascale-BBPPI-Report-11-2025.pdf', locator: '§2.2, p.15, Figure 6; Table A4',
    finding: 'Across 1,340 supplier ratings of 35 buyers, tech-pack accuracy is called “a particularly critical factor”; inaccurate or changing specifications cause delays or additional costs.',
    relevance: 'Independent, current evidence that tech-pack accuracy is a recognised cost driver.',
    limits: 'Global sample. Bangladesh is 6.5% of supplier headquarters, and South Asia reads above the industry average on tech-pack accuracy. No Bangladesh figure and no magnitude in the text.', modules: [1] },
  { id: 'B3', ref: 'S04 / E07', cat: 'B', also: ['D'], title: 'Study on Factors Delaying Lead Time in the Apparel Supply Chain Management: A Case Study on the Order of Execution Strategies of a Garment Factory in Bangladesh', by: 'Sabbir Ahmed Abir, European Scientific Journal', year: '2020', kind: 'peer', status: 'checked', url: 'https://doi.org/10.19044/esj.2020.v16n3p244', locator: 'Table 3 p.248; §3.2 p.249',
    finding: 'In one 73,890-piece order, the size-set and lab-dip samples “did not get approval for the first time due to incorrect measurements”. The size set took 25 days against a usual 14, and the shipment needed a 45-day extension.',
    relevance: 'A documented Bangladesh case of a measurement problem costing days of lead time.',
    limits: 'One order. Several causes contributed to the delay, and the drafting root cause is not traced. No unit cost.', modules: [2, 3] },
  { id: 'B4', ref: 'S07', cat: 'B', title: 'Technology adoption in the apparel industry of Bangladesh: a qualitative study', by: 'Iqbal and Su, Research Journal of Textile and Apparel', year: '2026', kind: 'peer', status: 'abstract', url: 'https://doi.org/10.1108/rjta-08-2024-0143', locator: 'Abstract and methods',
    finding: 'Interviewed managers name cost, compatibility, support and training as adoption factors.',
    relevance: 'Shapes the pilot: complement existing tools, keep onboarding light.',
    limits: 'Small interview sample. Not product-specific demand or pricing.', modules: [0] },
  { id: 'B5', ref: 'S08', cat: 'B', also: ['I'], title: '3D Virtual Technology Adoption in Apparel Manufacturing: A TOE Framework Approach', by: 'Iqbal and Ferdous, ITAA Proceedings', year: '2024', kind: 'peer', status: 'abstract', url: 'https://doi.org/10.31274/itaa.18651', locator: 'Extended abstract',
    finding: 'Practitioners cite accuracy, training and buyer influence as considerations for 3D sampling.',
    relevance: 'Buyer acceptance is a gate. The record must be readable by the buyer’s own people.',
    limits: 'Adjacent use case (3D sampling). Proceedings abstract only.', modules: [0, 6] },
  { id: 'B6', ref: 'S26', cat: 'B', also: ['D', 'H'], title: 'Virtual Fit vs. Physical Fit: How Well Does 3D Simulation Represent the Physical Reality?', by: 'Zangue, Pirch, Klepser and Morlock, 3DBODY.TECH', year: '2020', kind: 'peer', status: 'checked', url: 'https://doi.org/10.15221/20.21', locator: '§§2–4',
    finding: 'A virtual fit could look acceptable while the physically sewn jacket could not close.',
    relevance: 'Why a digital pass is never treated as proof of fit, and why the sew-out gate stays.',
    limits: 'One jacket case and specific simulators. No transferable error rate.', modules: [2, 6] },

  // ---------- C. Specification and revision intelligence ----------
  { id: 'C1', ref: 'E29', cat: 'C', title: 'Search for a public benchmark of buyer tech-pack measurement extraction', by: 'PatternCompile-AI research round', year: '2026', kind: 'project', status: 'model', locator: 'One web search plus the earlier dataset matrix',
    finding: 'We found no public benchmark for extracting measurements from buyer tech packs.',
    relevance: 'Module 01 will need its own labelled set, built by two annotators, before any accuracy claim.',
    limits: 'Limited search. “We found none” is supported; “none exists” is not.', modules: [1] },
  { id: 'C2', ref: 'Spec §5.1', cat: 'C', also: ['K'], title: 'AI capability cards A1–A4: tables, OCR, measurement names, buyer comments', by: 'PatternCompile-AI 3.0 product specification', year: '2026', kind: 'project', status: 'model', locator: '03_PRODUCT_SPECIFICATION_V3 §5.1',
    finding: 'Document models are proposed only where they beat template and regex baselines: at least 20% less interpretation-plus-correction time at matched coverage, with zero critical wrong confirmations. Otherwise the module ships with templates.',
    relevance: 'Defines where AI earns its place and where deterministic code is enough.',
    limits: 'Thresholds are design targets. Nothing has been trained or measured.', modules: [1] },

  // ---------- D. Sample measurement reconciliation ----------
  { id: 'D1', ref: 'S35', cat: 'D', title: 'ASTM D2594/D2594M-21: Standard Test Method for Stretch Properties of Knitted Fabrics Having Low Power', by: 'ASTM International', year: '2021', kind: 'standard', status: 'checked', url: 'https://store.astm.org/d2594_d2594m-21.html', locator: 'Scope',
    finding: 'A recognised method exists for measuring knit stretch behaviour.',
    relevance: 'Fabric behaviour is measured, never inferred from a drawing.',
    limits: 'Scope only. We do not claim compliance with the standard.', modules: [2, 6] },
  { id: 'D2', ref: 'Spec §4.2', cat: 'D', title: 'Module 02 measurement protocol', by: 'PatternCompile-AI 3.0 product specification', year: '2026', kind: 'project', status: 'model', locator: '03_PRODUCT_SPECIFICATION_V3 §4.2',
    finding: 'A QC person measures flat with a stated method and landmarks; a second reader repeats a subset. A pattern-export dimension is a different object from a sewn-sample measurement and is labelled so.',
    relevance: 'The tolerance check is exact arithmetic; the hard part is honest measurement.',
    limits: 'Proposed protocol. Not yet run.', modules: [2] },

  // ---------- E. Revision cost and commercial intelligence ----------
  { id: 'E1', ref: 'E32 / doc 02', cat: 'E', title: 'PatternCompile-AI 3.0 commercial feasibility model', by: 'PatternCompile-AI team', year: '2026', kind: 'project', status: 'model', locator: '02_COMMERCIAL_FEASIBILITY_V3 §§5–6',
    finding: 'Three scenarios (base, conservative, adverse) with visible formulas. Capacity freed and cash saved are kept separate. Pricing hypotheses: 60-day pilot BDT 25,000 per site for the whole period; Review BDT 12,000 and Full BDT 20,000 per site-month.',
    relevance: 'The basis for every figure in the Economics chapter.',
    limits: 'Every input is assumed. No customer, quote, payment or pilot exists. Conservative and adverse cases do not pay back.', modules: [3] },
  { id: 'E2', ref: 'doc 02 / doc 06', cat: 'E', also: ['K'], title: 'Paid shadow pilot and its measures', by: 'PatternCompile-AI 3.0 commercial and validation plans', year: '2026', kind: 'project', status: 'model', locator: '02_COMMERCIAL_FEASIBILITY_V3 stage 1; 06_VALIDATION_MASTERPLAN',
    finding: 'A 60-day, BDT 25,000 pilot runs the review modules in shadow mode on up to about 100 pack versions, while the site’s normal QA still controls releases. It measures net active minutes after confirmation, critical false accepts, false HOLDs, re-keys per style, first-pass acceptance and attributable recuts.',
    relevance: 'How economic benefit would be measured instead of assumed, and when to stop.',
    limits: 'Proposed. No pilot site has agreed.', modules: [0, 1, 2, 3] },

  // ---------- F. Grading and measurement ----------
  { id: 'F1', ref: 'Spec §4.4', cat: 'F', title: 'Module 04 grading audit design', by: 'PatternCompile-AI 3.0 product specification', year: '2026', kind: 'project', status: 'model', locator: '03_PRODUCT_SPECIFICATION_V3 §4.4 and §5 (A6)',
    finding: 'Size progression and unit checks are deterministic rules plus robust statistics, not AI. Monte Carlo appears only as a labelled scenario with stated distributions.',
    relevance: 'Explains the L→XL +25 mm flag in the prepared size table.',
    limits: 'Seeded-fault recall and false-alarm rate are to be measured in the build window. It audits a document; it is not geometric grading.', modules: [4] },

  // ---------- G. Fabric and consumption ----------
  { id: 'G1', ref: 'E30', cat: 'G', title: 'ESICUP 2D irregular packing datasets', by: 'EURO Special Interest Group on Cutting and Packing', year: 'n.d.', kind: 'open', status: 'carried', url: 'https://github.com/ESICUP/datasets', locator: '2D irregular instances (Albano, Mao)',
    finding: 'Public nesting benchmarks include textile-derived instances.',
    relevance: 'An independent marker checker can be tested against known instances.',
    limits: 'Per-instance terms not checked. Not knit tees.', modules: [5] },
  { id: 'G2', ref: 'existing site', cat: 'G', also: ['H'], title: 'From sketch to garment: a digital-first workflow for women’s trouser development utilizing CLO3D', by: 'Habib, Sayeed and Akter, Journal of Textile Engineering & Fashion Technology', year: '2026', kind: 'peer', status: 'carried', url: 'https://medcraveonline.com/JTEFT/JTEFT-12-00459.pdf', locator: 'Results',
    finding: 'One Bangladesh trouser was sewn successfully without a preliminary toile; material savings were estimated for that case.',
    relevance: 'Material effects should be measured under matched pilot conditions before anyone extrapolates.',
    limits: 'One garment, one workflow, estimated savings. Publisher blocks automated checks.', modules: [5, 6] },
  { id: 'G3', ref: 'Spec §4.6 / §5', cat: 'G', title: 'Module 05 scope: check and estimate, not predict', by: 'PatternCompile-AI 3.0 product specification', year: '2026', kind: 'project', status: 'model', locator: '03_PRODUCT_SPECIFICATION_V3 §4.5, A7–A8',
    finding: 'Consumption prediction is out of scope until factory marker history exists. Nesting stays with deterministic heuristics; learning is used only if it beats the strongest baseline.',
    relevance: 'Why the marker scene is a prepared comparison and claims no saving.',
    limits: 'Design decision, not a result.', modules: [5] },
  { id: 'G4', ref: 'Five-layer audit §17.6', cat: 'G', also: ['L'], layers: [2, 3], title: 'Marker planning problem in the apparel industry: Hybrid PSO-based heuristics', by: 'Tsao, Delicia and Vu, Applied Soft Computing 123, 108928', year: '2022', kind: 'peer', status: 'abstract', url: 'https://doi.org/10.1016/j.asoc.2022.108928', locator: 'Bibliographic record',
    finding: 'Treats apparel marker planning as a hard irregular-packing and planning problem and proposes hybrid particle-swarm heuristics for it.',
    relevance: 'Marker decisions are a recognised optimisation problem with real constraints, which is why Layer 2 checks alternatives instead of trusting any optimizer.',
    limits: 'Bibliographic record only; results not relied on. Research results under specific conditions say nothing about our performance, and the site’s marker is an illustration, not an executed optimisation.', modules: [5] },

  // ---------- H. Pattern engineering and garment generation ----------
  { id: 'H1', ref: 'S23', cat: 'H', title: 'GarmentCode: Programming Parametric Sewing Patterns', by: 'Korosteleva and Sorkine-Hornung, ACM Transactions on Graphics', year: '2023', kind: 'peer', status: 'checked', url: 'https://doi.org/10.1145/3618351', locator: '§3, seam interfaces',
    finding: 'A programming language composes parametric sewing patterns from reusable components with explicit seam interfaces. Code is MIT-licensed.',
    relevance: 'A candidate deterministic engine for Module 06, evaluated before a typed fallback.',
    limits: 'No buyer measurement contract or industrial compatibility shown.', modules: [6] },
  { id: 'H2', ref: 'S24', cat: 'H', title: 'GarmentCodeData: A Dataset of 3D Made-to-Measure Garments With Sewing Patterns', by: 'Korosteleva et al., ETH Zürich', year: '2024', kind: 'peer', status: 'checked', url: 'https://doi.org/10.3929/ethz-b-000690432', locator: 'Repository overview',
    finding: '115,000 synthetic garment specifications with patterns and simulations; repository listed under CC BY 4.0.',
    relevance: 'Possible geometry test fixtures after a rights review.',
    limits: 'Synthetic. No real tech-pack ground truth, and access to it establishes no model accuracy. ETH research collection lists 115,000 data points under CC BY 4.0 (checked Dec 6).', modules: [6] },
  { id: 'H3', ref: 'existing site', cat: 'H', title: 'Design2GarmentCode: Turning Design Concepts to Tangible Garments Through Program Synthesis', by: 'Zhou et al., CVPR', year: '2025', kind: 'peer', status: 'carried', url: 'https://openaccess.thecvf.com/content/CVPR2025/papers/Zhou_Design2GarmentCode_Turning_Design_Concepts_to_Tangible_Garments_Through_Program_Synthesis_CVPR_2025_paper.pdf', locator: 'Results',
    finding: 'Multimodal models write pattern programs that a separate engine executes; structured generation improved simulation success against the study’s baselines.',
    relevance: 'Supports the split between AI that proposes and deterministic code that executes.',
    limits: 'Evaluated in simulation. Not audited against buyer measurements or sewn.', modules: [6] },
  { id: 'H4', ref: 'S25', cat: 'H', title: 'PatternGSL: A Structured Specification Language for Template-Free and Simulation-Ready 3D Garments', by: 'Li et al.', year: '2026', kind: 'preprint', status: 'abstract', url: 'https://arxiv.org/abs/2606.24564', locator: 'Abstract',
    finding: 'A learned structured representation with deterministic decoding; JSON, sewing topology and simulation are separate stages.',
    relevance: 'Why the verifier re-reads the serialized file rather than trusting the model.',
    limits: 'Preprint, abstract only. No shop-floor or physical-fit result.', modules: [6] },
  { id: 'H5', ref: 'S22', cat: 'H', also: ['C'], title: 'Development of AI-based garment design process integrating flat sketch and pattern making', by: 'Lee and Kim, International Journal of Clothing Science and Technology', year: '2026', kind: 'peer', status: 'abstract', url: 'https://doi.org/10.1108/IJCST-03-2025-0048', locator: 'Publisher abstract',
    finding: 'The authors report about 0.849 mAP50 for detecting garment components in flat sketches.',
    relevance: 'Supports testing a learned reader for visible cues on technical flats.',
    limits: 'A detection metric in the authors’ setting. Says nothing about fit or buyer acceptance, and is not our expected performance.', modules: [6] },
  { id: 'H6', ref: 'competitive notes', cat: 'H', title: 'GarmentDiffusion (IJCAI 2025 proceedings)', by: 'IJCAI 2025 proceedings', year: '2025', kind: 'peer', status: 'carried', url: 'https://www.ijcai.org/proceedings/2025/0163.pdf', locator: 'Paper',
    finding: 'Multimodal learned generation of sewing-pattern panels.',
    relevance: 'Learned garment generation is an active field, so no broad originality claim is made.',
    limits: 'Research benchmark. Licensing, inference cost and factory use unknown.', modules: [6] },
  { id: 'H7', ref: 'S05 / E08', cat: 'H', also: ['I'], title: 'The Benefits of using Computerized System over Manual System in Apparel Production', by: 'Datta, Uddiin, Rahman and Helal, GUB Journal of Science and Engineering', year: '2022', kind: 'peer', status: 'checked', url: 'https://doi.org/10.3329/gubjse.v8i1.62330', locator: 'Figure 6',
    finding: 'Drafting a short-sleeve tee took 83.11 min by hand and 27.35 min in Lectra Modaris in one exercise.',
    relevance: 'The fair baseline is a competent patternmaker with existing CAD, not hand drafting.',
    limits: 'One exercise, repeats not established. Not a return estimate for this project.', modules: [6] },
  { id: 'H8', ref: 'S33', cat: 'H', title: 'Scalable Vector Graphics (SVG) 2: Coordinate Systems, Transformations and Units', by: 'W3C', year: '2018–', kind: 'standard', status: 'checked', url: 'https://www.w3.org/TR/SVG2/coords.html', locator: '§§8.6, 8.9',
    finding: 'Defines viewBox and unit rules that a file must follow to print at true scale.',
    relevance: 'The verifier checks scale from the exported bytes, plus a printed 100 mm square.',
    limits: 'Physical print scale still needs a measured test.', modules: [6] },
  { id: 'H9', ref: 'S34', cat: 'H', title: 'ASTM D6673-10: Sewn Products Pattern Data Interchange, Data Format', by: 'ASTM International', year: '2010 (withdrawn 2019)', kind: 'standard', status: 'checked', url: 'https://store.astm.org/d6673-10.html', locator: 'Scope and status',
    finding: 'The historical DXF pattern-exchange practice omits some production semantics.',
    relevance: 'Any CAD round-trip must test units, notches, grain and piece quantity explicitly.',
    limits: 'Withdrawn standard; historical context only.', modules: [6] },

  // ---------- I. Competitive intelligence (vendor-described capability, not measured outcomes) ----------
  { id: 'I1', ref: 'E16', cat: 'I', also: ['C'], title: 'AI for Fashion PLM and ERP: AI Techpack Reader', by: 'World Fashion Exchange (WFX)', year: '2026', kind: 'vendor', status: 'checked', url: 'https://www.worldfashionexchange.com/ai-for-fashion-plm-erp', locator: 'Product page',
    finding: 'Extracts fabrics, BOM, trims and measurements from buyer PDFs and flags missing data.',
    relevance: 'The closest comparable for Module 01. PatternCompile-AI must be measurably better or simpler for sample rooms without a full PLM.',
    limits: 'No accuracy figures published. Tied to the WFX platform.', modules: [1] },
  { id: 'I2', ref: 'E17', cat: 'I', also: ['D'], title: 'Sample management software', by: 'World Fashion Exchange (WFX)', year: '2026', kind: 'vendor', status: 'checked', url: 'https://www.worldfashionexchange.com/fashion-plm-software/sample-management-software', locator: 'Product page',
    finding: 'Sample feedback and approval with revised measurements and approval hit-rate analytics.',
    relevance: 'Module 02 overlaps; its difference must be revision binding and an exact-file approval.',
    limits: 'Brand-side PLM. Feature list only.', modules: [2] },
  { id: 'I3', ref: 'E18', cat: 'I', also: ['D', 'E', 'F'], title: 'Techpacker pricing and fit-sheet QA', by: 'Techpacker', year: '2026', kind: 'vendor', status: 'checked', url: 'https://techpacker.com/pricing/', locator: 'Pricing and QA pages',
    finding: 'US$35, 95 and 125 per user per month (yearly billing). Fit sheets have a difference column that checks tolerance; Professional adds automated grading rules.',
    relevance: 'Tolerance checks alone are not novel. A price reference for per-user tools.',
    limits: 'Prices change. Brand-side, per-user tool.', modules: [2, 3, 4] },
  { id: 'I4', ref: 'S17 / E19', cat: 'I', also: ['F', 'G'], title: 'Optitex O/26 release', by: 'Optitex', year: '2026', kind: 'vendor', status: 'checked', url: 'https://optitex.com/optitex-o26-release/', locator: 'Dynamic Measurement Chart; Nest++ Pro',
    finding: 'Imports Excel measurement data to create pattern files automatically; enhanced Nest++ Pro nesting.',
    relevance: 'Structured measurements to pattern already exist in CAD. Module 06 adds an independent check, not a replacement.',
    limits: 'No performance data. Edition and version matter.', modules: [4, 5, 6] },
  { id: 'I5', ref: 'S19 / E21', cat: 'I', also: ['C', 'F'], title: 'VS Auto Grading Plugin', by: 'Browzwear', year: '2026', kind: 'vendor', status: 'checked', url: 'https://help.browzwear.com/en/articles/16977038-vs-auto-grading-plugin', locator: 'Tech Pack PDF path',
    finding: 'A beta plugin reads a CSV or tech-pack PDF, with optional user model credentials, into an editable grading table.',
    relevance: 'AI extraction of measurements is reaching CAD vendors. No uniqueness is claimed.',
    limits: 'Beta. An exact-revision audit is not described.', modules: [1, 4] },
  { id: 'I6', ref: 'S18', cat: 'I', also: ['D'], title: 'POM (Points of Measure)', by: 'Browzwear', year: '2026', kind: 'vendor', status: 'checked', url: 'https://help.browzwear.com/en/articles/17748295-pom-points-of-measure', locator: 'POM Target and Apply Changes',
    finding: 'Points of measure with targets and tolerance-aware reshaping in VStitcher.',
    relevance: 'Tolerance logic exists in 3D tools; the record and its revision history are the difference.',
    limits: 'Licensed, phased rollout.', modules: [2, 6] },
  { id: 'I7', ref: 'S16 / E22', cat: 'I', also: ['E'], title: 'TUKA APM: Automated Pattern Making', by: 'Tukatech', year: '2026', kind: 'vendor', status: 'checked', url: 'https://tukatech.com/products/tuka-apm', locator: 'Product workflow',
    finding: 'Creates patterns from templates plus spec-sheet measurements and grade rules; listed at about US$299–399 per month.',
    relevance: 'Direct overlap with Module 06 compilation. Our proposal is an independent re-read of the exported file.',
    limits: 'Price carried from an earlier round. No independent release audit described.', modules: [6] },
  { id: 'I8', ref: 'S20 / E23', cat: 'I', title: 'AccuMark Walk Pieces', by: 'Lectra (Gerber AccuMark)', year: '2026', kind: 'vendor', status: 'checked', url: 'https://gerber-help.lectra.com/AccuMark/PDS/Function_Walk_Pieces.htm', locator: 'Walk results and notches',
    finding: 'Walks seam lengths and compares notch positions between pieces.',
    relevance: 'Seam and notch checks are standard. Any comparison must include this baseline.',
    limits: 'Requires the named CAD. No head-to-head results.', modules: [6] },
  { id: 'I9', ref: 'S21', cat: 'I', title: 'CLO: 2D Pattern (DXF) Import/Export, Check Sewing Length, pricing', by: 'CLO Virtual Fashion', year: '2026', kind: 'vendor', status: 'checked', url: 'https://support.clo3d.com/hc/en-us/articles/115000493067-2D-Pattern-DXF-Import-Export', locator: 'Import/export options',
    finding: 'ASTM/AAMA DXF profiles with unit and scale choices; sewing-length mismatches flagged at a 5 mm default; public individual plan about US$50 per month.',
    relevance: 'A named CAD round-trip is a gate before any export claim.',
    limits: 'Metadata preservation is not universal. Business pricing differs.', modules: [6] },
  { id: 'I10', ref: 'competitive notes', cat: 'I', title: 'Style3D Studio release notes', by: 'Style3D', year: '2026', kind: 'vendor', status: 'carried', url: 'https://help.style3d.com/studio/en/1f8f/120a2', locator: 'V9.0 release notes',
    finding: 'Describes text and image design generation with pattern pieces, sewing relationships and automatic digital garment construction.',
    relevance: 'Generative pattern creation is arriving in commercial tools, so Module 06 is positioned as verification and record-keeping.',
    limits: 'Not re-checked page by page for 3.0. Buyer-measurement interpretation unknown.', modules: [6] },
  { id: 'I11', ref: 'S13 + notes', cat: 'I', also: ['F'], title: 'Modaris V8R5 release note', by: 'Lectra', year: '2023', kind: 'vendor', status: 'carried', url: 'https://go.lectra.com/rs/448-ANF-726/images/modaris-V8R5_release-note_en.pdf#page=3', locator: 'p.3',
    finding: 'Linked pattern pieces update across sizes; dynamic measurement charts and seam-value dependencies are documented.',
    relevance: 'Grading inside CAD is mature. Module 04 audits the document, not the CAD.',
    limits: 'Configuration-dependent; not re-read for 3.0.', modules: [4, 6] },
  { id: 'I12', ref: 'E27 + notes', cat: 'I', also: ['H'], title: 'FreeSewing (including the Teagan T-shirt pattern)', by: 'FreeSewing project', year: '2026', kind: 'open', status: 'checked', url: 'https://github.com/freesewing/freesewing', locator: 'Repository licence',
    finding: 'An open, MIT-licensed JavaScript parametric drafting engine with a T-shirt pattern.',
    relevance: 'A direct precedent for deterministic tee drafting from measurements.',
    limits: 'Body measurements and fit preferences, not a buyer’s points-of-measure contract. Project moved to Codeberg.', modules: [6] },
  { id: 'I13', ref: 'E27 + notes', cat: 'I', also: ['H'], title: 'Seamly2D', by: 'Fashion Freedom', year: '2026', kind: 'open', status: 'carried', url: 'https://github.com/fashionfreedom/seamly2d', locator: 'Releases',
    finding: 'GPLv3+ desktop pattern software with formula- and measurement-driven patterns and DXF export.',
    relevance: 'Open alternatives exist for drafting. Verification and release records are the gap examined.',
    limits: 'Tolerance engine and release records not verified.', modules: [6] },
  { id: 'I14', ref: 'qualification CSV', cat: 'I', title: 'fashionINSTA and Bangladesh-specific providers', by: 'PatternCompile-AI research', year: '2026', kind: 'project', status: 'model', locator: '08_COMPETITIVE_INTELLIGENCE_V3 §4',
    finding: 'fashionINSTA and Bangladesh ERP vendors other than Skylark Soft were listed but not page-checked.',
    relevance: 'Recorded as a gap, so no claim is made about them.',
    limits: 'Open research item.', modules: [0] },
  { id: 'I15', ref: 'Five-layer audit §17.5', cat: 'I', also: ['L'], layers: [2, 4], title: 'Valia Fashion: cutting-room and production workflow platform', by: 'Lectra', year: '2026', kind: 'vendor', status: 'checked', url: 'https://www.lectra.com/en/fashion/products/valia-fashion', locator: 'Product page',
    finding: 'Cloud platform described as connecting the steps “from order to cut”, with fabric estimation for purchasing, cutting-room equipment dashboards and sustainability KPIs, working with spreaders, plotters and cutters from any vendor.',
    relevance: 'Connected cutting-room workflows already exist. Demand is real, and so is the overlap with Layers 2 and 4.',
    limits: 'Vendor description, not an independent evaluation. It does not mean PatternCompile-AI offers anything equivalent.', modules: [5] },
  { id: 'I16', ref: 'Five-layer audit §17.9', cat: 'I', also: ['A', 'L'], layers: [2, 4], title: 'FastReactPlan case study: Azim Group', by: 'Coats Digital', year: 'undated (file dated 2022)', kind: 'vendor', status: 'checked', url: 'https://www.coatsdigital.com/wp-content/uploads/2022/01/Coats_Digital_Case_Study_FastReactPlan_Azim-Group_English.pdf', locator: 'Case study text',
    finding: 'Vendor-reported for Azim Group, Bangladesh: planning efficiency (plan vs actual) improved 15% in the first year; order confirmation 97% faster; report generation time down 68%; project completed within six months.',
    relevance: 'Bangladesh exporters already buy planning software. Evidence of local adoption and of direct competition for Layers 2 and 4.',
    limits: 'Vendor-reported, no method or baseline published, document undated. Not our projection, and Azim Group has no relationship with this project.', modules: [0] },

  // ---------- J. Sustainability and SDG ----------
  { id: 'J1', ref: 'S27 / E26', cat: 'J', title: 'Goal 12: Ensure sustainable consumption and production patterns (Target 12.5, indicator 12.5.1)', by: 'United Nations DESA', year: '2030 Agenda', kind: 'institutional', status: 'checked', url: 'https://sdgs.un.org/goals/goal12', locator: 'Target 12.5; 12.2',
    finding: 'Target 12.5: substantially reduce waste generation through prevention, reduction, recycling and reuse. Target 12.2: sustainable management and efficient use of natural resources.',
    relevance: 'Primary alignment is 12.5 (preventing avoidable recuts and discarded samples). 12.2 is supporting and conditional on Module 05.',
    limits: 'Official indicators are national (for example the recycling rate). Project metrics such as discarded fabric per accepted sample are proxies, not SDG indicators. No impact is measured at Round 1.', modules: [2, 5] },
  { id: 'J2', ref: 'S28 / E26', cat: 'J', title: 'Goal 9: Industry, innovation and infrastructure (Target 9.4, indicator 9.4.1)', by: 'United Nations DESA', year: '2030 Agenda', kind: 'institutional', status: 'checked', url: 'https://sdgs.un.org/goals/goal9', locator: 'Target 9.4',
    finding: 'Target 9.4 covers resource-use efficiency in industry; its indicator is CO₂ per unit of value added.',
    relevance: 'A secondary relationship only: fewer remakes could improve resource efficiency.',
    limits: 'No project emissions or value-added evidence exists.', modules: [0] },
  { id: 'J3', ref: 'S29', cat: 'J', title: 'The Fragmentation of Material Flows: Mapping Barriers to Circular Economy Adoption in Bangladesh’s Ready-Made Garment Sector', by: 'Chowdhury, Islam, Tan, Van Amber and Rahman, Business Strategy and the Environment', year: '2026', kind: 'peer', status: 'checked', url: 'https://doi.org/10.1002/bse.71711', locator: '§3.1, Table 1; §§4.1, 4.2.4',
    finding: 'Interviews with 13 organisations found material traceability is often weak past the factory gate.',
    relevance: 'Waste must be weighed and recorded on site; it cannot be inferred.',
    limits: 'Qualitative. No baseline for sample-room discarded fabric.', modules: [5] },
  { id: 'J4', ref: 'SDG validation note', cat: 'J', title: 'SDG and impact validation plan', by: 'PatternCompile-AI qualification research', year: '2026', kind: 'project', status: 'model', locator: 'Qualification pack, SDG note',
    finding: 'Proposed project measures: first-pass sample acceptance, physical revisions, attributable recuts, discarded fabric mass per accepted sample, and marker utilisation tracked separately.',
    relevance: 'How a 12.5 contribution would be shown with data rather than asserted.',
    limits: 'Proposed. Nothing measured yet.', modules: [2, 5] },
  { id: 'J5', ref: 'Five-layer audit §17.7', cat: 'J', also: ['A', 'L'], layers: [3], title: 'Implementing circular economy principles in the apparel production process: Reusing pre-consumer waste for sustainability of environment and economy', by: 'Haq and Alam, Cleaner Waste Systems 6, 100108', year: '2023', kind: 'peer', status: 'abstract', url: 'https://doi.org/10.1016/j.clwas.2023.100108', locator: 'Abstract',
    finding: 'One boys’ single-jersey T-shirt style at a factory in Dhaka: about 2,238 secondary (toddler) T-shirts could be produced from 218.6 kg of surplus fabric, 212.13 kg of reusable cutting waste and 210 reusable rejected cut panels.',
    relevance: 'Shows that some cutting waste can be classified and reused, which is the basis for Layer 3 remnant recovery and SDG 12.5.',
    limits: 'One style at one factory, and a potential output, not a measured recovery. Not a Bangladesh-wide rate and not a PatternCompile-AI result. Read from the abstract.', modules: [5] },

  // ---------- K. Engineering feasibility and validation ----------
  { id: 'K1', ref: 'E28', cat: 'K', also: ['C'], title: 'Licence check of candidate models', by: 'Hugging Face and GitHub model records', year: '2026', kind: 'open', status: 'checked', url: 'https://huggingface.co/models', locator: 'Licence fields',
    finding: 'Qwen2.5-VL-7B Apache-2.0; Table Transformer MIT; DINOv2-small Apache-2.0; timm MobileNetV3 Apache-2.0; Florence-2-base MIT; Granite-Docling-258M Apache-2.0; PaddleOCR Apache-2.0; Docling MIT.',
    relevance: 'Candidate models can be used commercially without a paid licence.',
    limits: 'Qwen2.5-VL-3B licence field was blank and must be read on its model card. Licences can change.', modules: [1, 6] },
  { id: 'K2', ref: 'E27', cat: 'K', title: 'Licence check of geometry code', by: 'GitHub repository records', year: '2026', kind: 'open', status: 'checked', url: 'https://github.com/maria-korosteleva/GarmentCode', locator: 'Licence field',
    finding: 'GarmentCode and FreeSewing are MIT; Seamly2D is GPLv3+ (earlier round).',
    relevance: 'Shapes which code can be reused in a commercial product.',
    limits: 'GarmentCodeData terms need their own check before use.', modules: [6] },
  { id: 'K3', ref: 'E35', cat: 'K', title: 'Build hardware and budget', by: 'PatternCompile-AI team', year: '2026', kind: 'project', status: 'model', locator: 'Project brief',
    finding: 'Ryzen 7, 16 GB RAM, RTX 3050 with 4 GB VRAM, Colab Pro; no required cloud GPU. Prototype validation target BDT 2,000, ceiling BDT 3,000.',
    relevance: 'Every model choice has to run on this machine.',
    limits: 'A constraint, not a capability result.', modules: [0] },
  { id: 'K4', ref: 'doc 05', cat: 'K', title: 'Ten-day authorised build masterplan', by: 'PatternCompile-AI team', year: '2026', kind: 'project', status: 'model', locator: '05_TEN_DAY_BUILD_MASTERPLAN §3',
    finding: 'Dec 11–20: deterministic cores first, a vertical slice by day 3 (pack → proposals → confirmation → record → sample HOLD), all six modules at smoke level by day 6, printed-scale and sew-out gates, feature freeze day 8.',
    relevance: 'Maturity levels are assigned from evidence at the end, not claimed in advance.',
    limits: 'An earlier V3 plan, kept as a record. Allowed only after Round 1, from Dec 11 at noon; the actual build scope will be decided after Round 1 and the five layers are not a build commitment.', modules: [0, 1, 2, 3, 4, 5, 6] },
  { id: 'K5', ref: 'doc 06', cat: 'K', title: 'Validation masterplan', by: 'PatternCompile-AI team', year: '2026', kind: 'project', status: 'model', locator: '06_VALIDATION_MASTERPLAN',
    finding: 'Each module is compared with a simpler baseline (templates, spreadsheet, existing CAD) on held-out data, with seeded faults and an independent reference built by a different person.',
    relevance: 'Research benchmarks are not treated as our performance; our numbers come from these tests.',
    limits: 'Not yet run.', modules: [0, 1, 2, 3, 4, 5, 6] },
  { id: 'K6', ref: 'S01 / E02–E05', cat: 'K', title: 'AetherMIND 2026 Official Rulebook and website', by: 'BRAC University Computer Club', year: '2026', kind: 'institutional', status: 'checked', url: 'https://media.aethermind.bracucc.org/Aethermind%202026%20Official%20Rulebook.pdf', locator: '§§1–7; §5.3',
    finding: 'Round 1 is a static concept; backend, database, API and AI code are allowed only from Dec 11 at noon. Build window Dec 11–20, Demo Day Dec 21.',
    relevance: 'Why this site shows prepared illustrations and runs no model.',
    limits: 'Read from the public PDF and site; organiser communications are recorded separately in the repository.', modules: [0] },

  // ---------- L. Lifecycle traceability and continuous improvement ----------
  { id: 'L1', ref: 'Five-layer audit §17.10', cat: 'L', also: ['A'], layers: [3, 5], title: 'A Case Study of Six Sigma Define-Measure-Analyze-Improve-Control (DMAIC) Methodology in Garment Sector', by: 'Rahman, Shaju, Sarkar, Hashem, Hasan, Mandal and Islam, Independent Journal of Management & Production 8(4)', year: '2017', kind: 'peer', status: 'checked', url: 'https://doi.org/10.14807/ijmp.v8i4.650', locator: 'Abstract; Fig. 3; pp.1309–1323',
    finding: 'A DMAIC project at a Bangladesh garment manufacturer reports a reduction in garment defects and a sigma level moving from 1.7 to 3.4 through define, measure, analyse, improve and control steps.',
    relevance: 'Precedent for structured, measured defect diagnosis and controlled improvement (Layers 3 and 5).',
    limits: 'One organisation. The abstract’s headline (about 35%) and the defect rates reported in the text (43% falling to 2%) do not reconcile, so no percentage from this paper is used. Six Sigma is not AI and says nothing about our performance.', modules: [2] },
  { id: 'L2', ref: 'Five-layer audit §17.11', cat: 'L', layers: [5], title: 'Implementation of the Factory Improvement Toolset in the Asian garment sector: Final report', by: 'International Labour Organization', year: '2023', kind: 'institutional', status: 'checked', url: 'https://www.ilo.org/publications/implementation-factory-improvement-toolset-asian-garment-sector-final', locator: 'Publication page and summary',
    finding: 'A participant-led improvement pilot (March 2021 to February 2022) with 27 enterprises in Cambodia, Bangladesh and Pakistan, using in-factory facilitators and coaching.',
    relevance: 'Factory improvement works through people on the floor. Layer 5 proposes; qualified staff decide.',
    limits: 'The 27 enterprises span three countries, not Bangladesh alone. Participant outcomes are the ILO’s, not ours.', modules: [0] },
  { id: 'L3', ref: 'Five-layer audit §17.11', cat: 'L', also: ['A'], layers: [5], title: 'Factory Improvement Toolset case studies: Bangladesh', by: 'International Labour Organization', year: '2023', kind: 'institutional', status: 'checked', url: 'https://www.ilo.org/publications/factory-improvement-toolset-case-studies-bangladesh', locator: 'Publication page',
    finding: 'Four Bangladesh supplier factories in the FIT pilot, described through staff, management and worker accounts; reported benefits in workplace relations, resource use and productivity.',
    relevance: 'Bangladesh-specific precedent for human-grounded continuous improvement.',
    limits: 'Qualitative case studies; no performance figures are taken from it.', modules: [0] },
  { id: 'L4', ref: 'Five-layer audit §17.4', cat: 'L', also: ['K'], layers: [2, 3, 4, 5], title: 'Using graphs to link data across the product lifecycle for enabling smart manufacturing digital threads', by: 'Hedberg, Bajaj and Camelio, ASME J. Computing and Information Science in Engineering 20(1)', year: '2019', kind: 'peer', status: 'abstract', url: 'https://www.nist.gov/publications/using-graphs-link-data-across-product-lifecycle-enabling-smart-manufacturing-digital', locator: 'NIST publication record; DOI 10.1115/1.4044921',
    finding: 'A standards-based, linked-data graph method to connect and trace lifecycle data into a digital thread, shown with a prototype and a design-to-quality case.',
    relevance: 'Architectural rationale for linking the CGR to production, quality and improvement records while each keeps its identity.',
    limits: 'General manufacturing research, not garments. It does not validate our platform and implies no NIST certification or compliance.', modules: [0] },
  { id: 'L5', ref: 'Five-layer audit §17.4', cat: 'L', layers: [2, 3, 4, 5], title: 'Digital Thread for Smart Manufacturing (programme)', by: 'National Institute of Standards and Technology', year: 'concluded 2018', kind: 'institutional', status: 'checked', url: 'https://www.nist.gov/programs-projects/digital-thread-smart-manufacturing', locator: 'Project page',
    finding: 'NIST project to “deliver methods and protocols that extend and complete the digital thread” across design, manufacturing and product support.',
    relevance: 'Lifecycle information continuity is a recognised manufacturing research direction.',
    limits: 'A concluded government research programme for general manufacturing; no garment-specific evidence.', modules: [0] },
  { id: 'L6', ref: 'Five-layer audit §17.8', cat: 'L', layers: [3, 4], title: 'EPCIS and Core Business Vocabulary, Release 2.0', by: 'GS1', year: 'ratified June 2022', kind: 'standard', status: 'checked', url: 'https://ref.gs1.org/standards/epcis', locator: 'Standard, §§7.3.3–7.3.7',
    finding: 'Defines traceability events by what, when, where, why and (new in 2.0) how, with lot-level master data.',
    relevance: 'Informs how material, lot and transformation events could be recorded and linked to a garment record.',
    limits: 'Used as a design reference only. PatternCompile-AI implements nothing and claims no EPCIS conformance.', modules: [5] },
]

export const evidenceCount = evidence.length

/** Layer support. Explicit `layers` wins; otherwise the research category decides. */
const layerDefaults: Record<Category, number[]> = { A: [1], B: [1], C: [1], D: [1], E: [1], F: [1], G: [1, 2, 3], H: [1], I: [1, 2], J: [1, 3], K: [1], L: [2, 3, 4, 5] }
const layerOverrides: Record<string, number[]> = { G2: [1], A5: [1, 3, 5], A13: [1, 5], B2: [1, 4], B3: [1, 4], B4: [1, 5], D1: [1, 4], J3: [3, 4], K5: [1, 5], I4: [1, 2], I8: [1, 2], I11: [1, 2] }
export const layersOf = (e: Evidence): number[] => e.layers ?? layerOverrides[e.id] ?? layerDefaults[e.cat]
export const countBy = <K extends string>(key: (e: Evidence) => K) => evidence.reduce<Record<string, number>>((acc, e) => { const k = key(e); acc[k] = (acc[k] ?? 0) + 1; return acc }, {})
