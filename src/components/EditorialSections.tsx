import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { projectTitle } from '../examples'
import { architectureDocUrl, complianceDocUrl, eventUrl, impactDocUrl, repositoryUrl, roadmapDocUrl, rulebookUrl, sdgUrl } from '../links'

const workflow = [
  { title: 'Pair the drawings', description: 'Start with front and back technical flats. A proposed AI interpreter suggests visible construction details for the operator to check.' },
  { title: 'Confirm the specification', description: 'The operator confirms finished measurements, construction choices and the material profile. Fit and fabric behavior need separate evidence.' },
  { title: 'Draft the pieces', description: 'A proposed CPU-based compiler uses the confirmed specification and a rights-cleared reference block to construct modular pieces.' },
  { title: 'Check the exported pattern', description: 'A separate checker would reread the export for scale, closed contours, seam pairing, notches, grain, allowances and measurable dimensions. The patternmaker decides what proceeds to sampling.' },
]

function Source({ href, children }: { href: string; children: string }) {
  return <a className="source-link" href={href} target="_blank" rel="noreferrer">{children} <ArrowUpRight size={14} aria-hidden="true" /></a>
}

export function EditorialSections() {
  return (
    <>
      <div className="editorial-paper">
        <section id="impact" className="studio-container editorial-section sample-room" aria-labelledby="sample-heading">
          <div>
            <p className="editorial-label">The sample room</p>
            <h2 id="sample-heading">Find the discrepancy before the first cut.</h2>
          </div>
          <div className="editorial-copy">
            <p>In Bangladesh’s knitwear sample rooms, a drawing and measurement specification have to become pieces a patternmaker can cut and sew. A width error that reaches the cutting table can mean recutting fabric and sewing another sample.</p>
            <p>The first users would be patternmakers and sample-room coordinators. The pilot would test whether catching discrepancies earlier reduces corrections and discarded fabric per accepted sample, in line with UN SDG 12.5.</p>
            <div className="editorial-links">
              <Source href={impactDocUrl}>Industry and pilot plan</Source>
              <Source href={sdgUrl}>UN Sustainable Development Goal 12</Source>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="studio-container editorial-section workflow-section" aria-labelledby="workflow-heading">
          <span id="workflow" className="hero-anchor-alias" aria-hidden="true" />
          <p className="editorial-label">Proposed workflow</p>
          <h2 id="workflow-heading">A drawing starts the job.<br />A confirmed spec drives it.</h2>
          <ol className="workflow-list">
            {workflow.map(({ title, description }, index) => (
              <li key={title}>
                <span className="workflow-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </li>
            ))}
          </ol>
          <div id="technology" className="technical-detail">
            <span id="architecture" className="hero-anchor-alias" aria-hidden="true" />
            <details>
              <summary>Technical plan and proposed exports</summary>
              <div className="technical-body">
                <p>Start with frozen MobileNetV3-Small and lightweight prediction heads. Compare drawing suggestions with simpler alternatives at comparable coverage. DINOv2 is a research challenger if the initial results warrant it.</p>
                <p>Evaluate GarmentCode against the first garment and export checks. A smaller parametric implementation is the fallback. Planned deliverables are versioned JSON, editable SVG and an actual-size tiled PDF with a print-scale check.</p>
                <Source href={architectureDocUrl}>Architecture and evaluation plan</Source>
              </div>
            </details>
          </div>
        </section>
      </div>

      <section id="roadmap" className="validation-section" aria-labelledby="validation-heading">
        <div className="studio-container validation-grid">
          <div>
            <p className="editorial-label">Validation plan</p>
            <h2 id="validation-heading">Sew it. Measure it. Then expand.</h2>
            <p>Start with one adult short-sleeve, set-in crew-neck knit tee, one measured cotton single-jersey lot and one qualified rib neckband.</p>
          </div>
          <div className="validation-evidence">
            <h3>What the first sample has to show</h3>
            <ul>
              <li>Print the checked pattern at actual size, sew it in the specified material and measure the finished tee. The sample tests construction and dimensions after sewing.</li>
              <li>Compare with competent current CAD drafting where available. Track correction time, revisions and discarded fabric per accepted sample where feasible.</li>
              <li>Gate long sleeves and a relaxed torso on the first successful sew-and-measure test. Industrial DXF, grading, photo-to-pattern, 3D draping, fabric auto-adaptation and marker optimization are later work.</li>
            </ul>
            <div className="editorial-links">
              <Source href={roadmapDocUrl}>Validation gates</Source>
              <Source href={rulebookUrl}>Official Round 1 rules</Source>
            </div>
          </div>
        </div>
      </section>

      <footer className="exhibit-footer">
        <div className="studio-container">
          <div className="footer-title">
            <img src="/mark.svg" width="38" height="38" alt="" />
            <div><p>{projectTitle}</p><span>Industry &amp; Enterprise Automation · UN SDG 12.5</span></div>
          </div>
          <div className="footer-links">
            <a className="source-link" href="#studio-reveal">Back to the exhibit <ArrowRight size={15} aria-hidden="true" /></a>
            <Source href={repositoryUrl}>GitHub repository</Source>
            <Source href={eventUrl}>AetherMIND 2026</Source>
            <Source href={complianceDocUrl}>Round 1 scope and credits</Source>
          </div>
        </div>
      </footer>
    </>
  )
}
