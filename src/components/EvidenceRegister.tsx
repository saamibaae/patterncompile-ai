import { ArrowUpRight } from 'lucide-react'
import { architectureDocUrl, roadmapDocUrl, rulebookUrl } from '../links'

export const industryCaseUrl = 'https://eujournal.org/index.php/esj/article/view/12685'
export const tradeSourceUrl = 'https://bgmea.com.bd/page/Export_Performance'

const evidence = [
  { by: 'Sabbir Ahmed Abir · 2020', title: 'Study on Factors Delaying Lead Time in the Apparel Supply Chain Management', href: industryCaseUrl, finding: 'One Bangladesh order documented rejection of an initial size-set sample for incorrect measurements. Several factors contributed to the delay.', relevance: 'Motivates early checks for preventable specification and drafting errors.' },
  { by: 'Datta et al. · 2022', title: 'The Benefits of using Computerized system over Manual System in Apparel Production', href: 'https://www.banglajol.info/index.php/GUBJSE/article/view/62330', finding: 'Timed T-shirt drafting favored existing CAD over manual work in the study.', relevance: 'Benchmark against a competent patternmaker using current CAD.' },
  { by: 'Yoo-Jeong Lee and Sungmin Kim · 2026 issue · abstract reviewed', title: 'Development of AI-based garment design process integrating flat sketch and pattern making', href: 'https://doi.org/10.1108/IJCST-03-2025-0048', finding: 'The authors report approximately 0.849 mAP50 for component detection. That metric measures detection in their study.', relevance: 'Supports trying a learned interpreter for visible cues. Fit and buyer acceptance require separate tests.' },
  { by: 'Zhou et al. · CVPR 2025', title: 'Design2GarmentCode: Turning Design Concepts to Tangible Garments Through Program Synthesis', href: 'https://openaccess.thecvf.com/content/CVPR2025/papers/Zhou_Design2GarmentCode_Turning_Design_Concepts_to_Tangible_Garments_Through_Program_Synthesis_CVPR_2025_paper.pdf', finding: 'Structured generation improved simulation success against the study’s selected baselines. Its benchmark evaluated simulation.', relevance: 'Use typed recipes and test physical manufacturing separately.' },
  { by: 'Li et al. · 2026', title: 'PatternGSL: A Structured Specification Language for Template-Free and Simulation-Ready 3D Garments', href: 'https://arxiv.org/abs/2606.24564', finding: 'The study reports valid JSON outputs, while some required geometry-related handling for simulation.', relevance: 'Independently reread the serialized geometry before release.' },
  { by: 'Zangue et al. · 2020', title: 'Virtual Fit vs. Physical Fit: How Well Does 3D Simulation Represent the Physical Reality?', href: 'https://proc.3dbody.tech/papers/2020/2021zangue.pdf', finding: 'In published examples, a plausible digital fitting could still perform poorly when sewn.', relevance: 'Retain patternmaker sign-off and a physical sampling gate.' },
  { by: 'Habib, Sayeed and Akter · 2026', title: 'From sketch to garment: a digital-first workflow for women’s trouser development utilizing CLO3D', href: 'https://medcraveonline.com/JTEFT/JTEFT-12-00459.pdf', finding: 'One Bangladesh example was sewn successfully without a preliminary toile. Material savings were estimated for that case.', relevance: 'Measure fabric use under matched pilot conditions before extrapolating.' },
  { by: 'Iqbal and Ferdous · 2025', title: '3D Virtual Technology Adoption in Apparel Manufacturing: A TOE Framework Approach', href: 'https://www.iastatedigitalpress.com/itaa/article/id/18651/', finding: 'Practitioners identified factors including accuracy, training and buyer acceptance.', relevance: 'Pilot with sample-room operators and record adoption barriers.' },
  { by: 'Korosteleva and Sorkine-Hornung · 2023', title: 'GarmentCode: Programming Parametric Sewing Patterns', href: 'https://doi.org/10.1145/3618351', finding: 'A published language composes parametric sewing patterns from reusable parts.', relevance: 'Evaluate component interoperability and first-block qualification before adopting it.' },
  { by: 'Korosteleva et al. · 2024', title: 'GarmentCodeData: A Dataset of 3D Made-to-Measure Garments With Sewing Patterns', href: 'https://arxiv.org/abs/2405.17609', finding: 'Synthetic 3D garments and their parametric patterns supply a candidate geometry reference.', relevance: 'Record dataset rights and provenance. Validate against independently authored technical flats.' },
]

const engineeringPlan = [
  ['Perception', 'Frozen MobileNetV3-Small with lightweight supervised heads. Compare DINOv2, a simple contour or retrieval baseline, manual entry and competent existing CAD at matched information and coverage.'],
  ['Data', 'Plan for 200–400 synthetic parent designs, 40–60 development cases and a locked 40-case pilot. Group variants by parent, audit rights and provenance, and hold out independently drawn flats.'],
  ['Geometry', 'Evaluate CPU-based GarmentCode first, with explicit typed component blocks as the fallback. An independent reader checks the serialized geometry. The tiled PDF also needs a print-scale check.'],
  ['Physical test', 'Check print scale, sew the first tee in measured jersey and rib, check seams and buyer-defined finished points of measure, and record patternmaker review. Expand only after the initial block passes.'],
  ['Hardware and budget', 'Plan around an RTX 3050 with 4 GB VRAM and 16 GB system RAM, with no required cloud GPU. BDT 2,000 target and BDT 3,000 ceiling for prototype validation.'],
]

const sprint = [
  ['Dec 11–12', 'Qualify the first component block and six draft/export test cases.'],
  ['Dec 13–14', 'Train lightweight heads, compare baselines and test the print round-trip.'],
  ['Dec 15–16', 'Sew and measure the first tee. Decide whether expansion can proceed.'],
  ['Dec 17–18', 'If qualified, test long sleeves and relaxed torso; evaluate further expansion eligibility.'],
  ['Dec 19–20', 'Complete locked evaluation, freeze evidence and rehearse.'],
  ['Dec 21', '10:00 AM–12:30 PM for setup, final integration and UI polish. Submission and code freeze at 2:00 PM.'],
]

export function EvidenceRegister() {
  return <section className="press-section research-section" id="research" aria-labelledby="research-title">
    <span id="technology" className="press-anchor" aria-hidden="true" />
    <span id="architecture" className="press-anchor" aria-hidden="true" />
    <div className="press-wrap">
      <header className="chapter-heading">
        <p className="press-kicker">06 / 07 <span>Technology and feasibility</span></p>
        <h2 id="research-title">Learn. Compile.<br /><em>Validate. Scale.</em></h2>
        <p>AI proposes. The operator confirms. Deterministic rules compile. Independent verification checks.</p>
      </header>
      <div className="architecture-graphic" aria-label="Proposed architecture">
        <ol>
          {['Paired flats + spec', 'AI proposal', 'Operator confirmation', 'Typed geometry', 'Serialized output', 'Independent check'].map((item) => <li key={item}>{item}</li>)}
        </ol>
        <div className="architecture-branches"><p><strong>NEEDS REVIEW</strong> · Unconfirmed inputs</p><p><strong>HOLD</strong> · Export fails a required check</p></div>
        <p className="physical-gate"><strong>After digital review</strong> Print at scale, then sew and measure before physical validation.</p>
      </div>
      <div className="research-grid">
        <div>
          <h3>Proposed engineering plan</h3>
          {engineeringPlan.map(([label, value], index) => <details className="press-details" key={label} open={index === 0}><summary>{label}</summary><p>{value}</p></details>)}
          <a className="press-link" href={architectureDocUrl}>Architecture and dataset rights <ArrowUpRight size={15} aria-hidden="true" /></a>
          <div id="roadmap" className="roadmap">
            <h3>Authorized build roadmap</h3>
            <p>For confirmed teams, December 11 at noon through December 20 at 11:59 PM, Bangladesh time. Commits are required on at least eight build days.</p>
            <details className="press-details"><summary>Planned validation milestones</summary>
              <dl className="sprint-plan">{sprint.map(([date, step]) => <div key={date}><dt>{date}</dt><dd>{step}</dd></div>)}</dl>
            </details>
            <div className="press-actions"><a href={rulebookUrl} className="press-link">Official rulebook <ArrowUpRight size={15} aria-hidden="true" /></a><a href={roadmapDocUrl} className="press-link">Validation gates <ArrowUpRight size={15} aria-hidden="true" /></a></div>
          </div>
        </div>
        <div>
          <h3>Research evidence</h3>
          {evidence.map(({ by, title, href, finding, relevance }, index) =>
            <details className="press-details evidence-entry" key={href} open={index === 0}>
              <summary><span>{title}<small>{by}</small></span></summary>
              <p>{finding} {relevance}</p>
              <a href={href} className="press-link">Read the source <ArrowUpRight size={15} aria-hidden="true" /></a>
            </details>,
          )}
        </div>
      </div>
    </div>
  </section>
}
