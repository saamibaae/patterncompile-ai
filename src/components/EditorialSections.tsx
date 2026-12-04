import { useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, FileCheck2, Layers3, ScanLine, Sparkles } from 'lucide-react'
import { useRevealOnScroll } from '../hooks/useScrollStage'
import { PatternBoard, DraftingGrid } from '../Illustrations'
import {
  architectureDocUrl,
  complianceDocUrl,
  eventUrl,
  impactDocUrl,
  repositoryUrl,
  roadmapDocUrl,
  sdgUrl,
} from '../links'

interface PipelineStage {
  id: string
  code: string
  title: string
  basis: string
  behavior: string
  gate: string
  risk: string
}

const pipelineStages: readonly PipelineStage[] = [
  {
    id: 'perception',
    code: '01',
    title: 'Sketch interpretation',
    basis: 'Planned MobileNetV3-class multi-task encoder',
    behavior:
      'Reads a front technical flat alongside units, measurement specs, ease, and fabric constraints to classify garment family, sleeve style, and neckline.',
    gate: 'Report macro-F1 by head, confusion matrices, and selective coverage versus error on held-out flats—with explicit abstention for unsupported styles.',
    risk: 'Synthetic-to-real sketch domain shift and ambiguous garment constructions.',
  },
  {
    id: 'drafting',
    code: '02',
    title: 'Parametric drafting & fitting',
    basis: 'GarmentCode template family + bounded parameter fitting',
    behavior:
      'Maps approved garment attributes to editable panel geometry (front, back, sleeve pair, neckband) while fitting bounded parameters against target finished measurements.',
    gate: 'Require valid panel construction for supported combinations and expose measurement residuals rather than silently clamping infeasible specs.',
    risk: 'Fabric stretch, shrinkage behavior, and buyer-specific ease conventions.',
  },
  {
    id: 'verification',
    code: '03',
    title: 'Independent verification',
    basis: 'Separate geometry & specification checker',
    behavior:
      'Audits generated contours using a separate check path: contour closure, self-intersections, paired sewing-line lengths, grainlines, notches, and finished dimension tolerances.',
    gate: 'Test deliberately flawed cases alongside patternmaker-reviewed references; block release whenever a required check fails or is inconclusive.',
    risk: 'Geometric acceptance cannot guarantee physical drape, fit, or wash recovery.',
  },
  {
    id: 'nesting',
    code: '04',
    title: 'Optional marker planning',
    basis: 'Secondary downstream strip-packing & search',
    behavior:
      'Accepts immutable, patternmaker-reviewed pieces with roll width, grain rules, and spacing constraints to compare fabric utilization against a baseline layout.',
    gate: 'Verify containment, non-overlap, grain orientation, and required counts under fixed geometry and roll width. Deferred if core drafting needs focus.',
    risk: 'Directional prints, shrinkage allowances, and factory cutting-table rules.',
  },
]

const roadmapItems = [
  {
    window: 'Nov 25 – Dec 5',
    phase: 'Round 1 · Static Prototype',
    detail:
      'Public GitHub repository, static frontend showcase, prepared knit-top studies, and judge walkthrough deployed on Vercel.',
  },
  {
    window: 'Dec 11 – Dec 20',
    phase: 'Authorized 10-Day Build',
    detail:
      'Conditional on finalist confirmation: deterministic knit-top drafting, attribute model baseline, independent geometry checks, and calibrated SVG/CAD handoff.',
  },
  {
    window: 'Dec 21',
    phase: 'Demo Day',
    detail:
      'Final integration before 2:00 PM code freeze; demonstrate verified workflows, measurement residuals, and documented scope boundaries.',
  },
] as const

export function EditorialSections({
  onOpenStudio,
  onOpenStudioExample,
}: {
  onOpenStudio: () => void
  onOpenStudioExample: (exampleId: string, view?: 'pattern' | 'verification' | 'marker') => void
}) {
  const [activeStageIndex, setActiveStageIndex] = useState(0)
  const techRef = useRef<HTMLElement>(null)
  const impactRef = useRef<HTMLElement>(null)
  const revealRef = useRef<HTMLElement>(null)

  useRevealOnScroll(techRef)
  useRevealOnScroll(impactRef)
  useRevealOnScroll(revealRef)

  const activeStage = pipelineStages[activeStageIndex]

  return (
    <>
      {/* LAYER A — WARM CANVAS ENGINEERING & IMPACT */}
      <div className="warm-canvas-band">
        {/* TECHNOLOGY / ARCHITECTURE */}
        <section
          ref={techRef}
          id="technology"
          className="studio-container canvas-section reveal-block"
          aria-labelledby="technology-heading"
        >
          <div id="architecture" className="hero-anchor-alias" aria-hidden="true" />
          <div className="canvas-section-grid">
            <div className="canvas-heading-col">
              <p className="folio-label-warm">PROPOSED SYSTEM ARCHITECTURE</p>
              <h2 id="technology-heading">Editable geometry.<br />Explicit checks.</h2>
              <p className="canvas-lead">
                Instead of treating patternmaking as opaque image generation, PatternCompile-AI separates perception, parametric drafting, and independent geometric verification—keeping the patternmaker as the final release gate.
              </p>
              <a className="warm-doc-link" href={architectureDocUrl} target="_blank" rel="noreferrer">
                <span>Read full architecture specification</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="pipeline-console" role="region" aria-label="Proposed four-stage engineering pipeline">
              <div className="pipeline-tabs" role="tablist" aria-label="Architecture stages">
                {pipelineStages.map((stage, index) => (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={activeStageIndex === index}
                    className={activeStageIndex === index ? 'pipeline-tab active' : 'pipeline-tab'}
                    onClick={() => setActiveStageIndex(index)}
                  >
                    <span className="pipeline-code">{stage.code}</span>
                    <span>{stage.title}</span>
                  </button>
                ))}
              </div>

              <div className="pipeline-detail" role="tabpanel" aria-live="polite">
                <div className="pipeline-detail-head">
                  <span className="pipeline-basis">{activeStage.basis}</span>
                  <span className="pipeline-status-tag">Planned for Dec 11–20 build</span>
                </div>
                <h3>{activeStage.title}</h3>
                <p className="pipeline-behavior">{activeStage.behavior}</p>
                <dl className="pipeline-meta-grid">
                  <div>
                    <dt>Evaluation &amp; Release Gate</dt>
                    <dd>{activeStage.gate}</dd>
                  </div>
                  <div>
                    <dt>Documented Engineering Risk</dt>
                    <dd>{activeStage.risk}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* INDUSTRY & UN SDG 12.5 */}
        <section
          ref={impactRef}
          id="impact"
          className="studio-container canvas-section impact-band reveal-block"
          aria-labelledby="impact-heading"
        >
          <div className="impact-columns">
            <article className="impact-col">
              <p className="folio-label-warm">INDUSTRY &amp; COMMERCIAL MODEL</p>
              <h2 id="impact-heading">Designed for Bangladesh’s sample rooms.</h2>
              <p>
                New styles arrive in knitwear factories as flat sketches, measurement sheets, and fabric notes. Sample-room patternmakers spend costly cycles reconciling discrepancies before the first garment is cut.
              </p>
              <p>
                Our proposed rollout begins with a time-bounded paid pilot at a single factory site—covering supported basic knit tops, CAD compatibility checks, and operator onboarding—before testing site-level subscription pricing against measured rework reduction.
              </p>
              <a className="warm-doc-link" href={impactDocUrl} target="_blank" rel="noreferrer">
                <span>Review industry &amp; business plan</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </article>

            <article className="impact-col impact-col-divided">
              <p className="folio-label-warm">UN SDG 12 · TARGET 12.5</p>
              <h2>Measure waste at the cutting table.</h2>
              <p>
                Target 12.5 calls for substantially reducing waste generation through prevention. Catching specification mismatches before sample cutting prevents avoidable fabric recuts, while optional downstream marker checks evaluate layout efficiency under fixed fabric width.
              </p>
              <p>
                In a factory pilot, we propose weighing offcuts and tracking recut fabric mass per accepted garment against matched baseline jobs. No environmental or financial savings are claimed prior to live testing.
              </p>
              <a className="warm-doc-link" href={sdgUrl} target="_blank" rel="noreferrer">
                <span>UN Sustainable Development Goal 12</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </article>
          </div>
        </section>

        {/* ROADMAP & HONESTY */}
        <section id="roadmap" className="studio-container canvas-section roadmap-band" aria-labelledby="roadmap-heading">
          <div className="roadmap-grid">
            <div>
              <p className="folio-label-warm">DEVELOPMENT TIMELINE &amp; DISCLOSURE</p>
              <h2 id="roadmap-heading">Built in gates.</h2>
              <p className="canvas-lead">
                PatternCompile-AI follows AetherMIND 2026 competition rules: static Round 1 presentation now, functional engineering strictly within the authorized December 11–20 build window.
              </p>
              <div className="compliance-callout">
                <strong>Round 1 transparency:</strong> All pattern drawings, measurements, tolerance failures, and marker comparisons on this site are predefined illustrative assets. Passing geometric checks still require patternmaker review for physical fit and production readiness.
              </div>
              <div className="roadmap-doc-links">
                <a className="warm-doc-link" href={roadmapDocUrl} target="_blank" rel="noreferrer">
                  <span>10-day roadmap</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a className="warm-doc-link" href={complianceDocUrl} target="_blank" rel="noreferrer">
                  <span>Round 1 compliance</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <ol className="roadmap-timeline" role="list">
              {roadmapItems.map((item) => (
                <li key={item.window}>
                  <span className="roadmap-window">{item.window}</span>
                  <div>
                    <h3>{item.phase}</h3>
                    <p>{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>

      {/* SCENE 06 — ENGINEERING WORKSPACE REVEAL */}
      <section
        ref={revealRef}
        id="studio-reveal"
        className="studio-reveal-section reveal-block"
        aria-labelledby="reveal-heading"
      >
        <div className="studio-container reveal-layout">
          <div className="reveal-header">
            <p className="folio-label-dark">SCENE 06 · PATTERN STUDIO</p>
            <h2 id="reveal-heading">Precision where it counts.</h2>
            <p>
              Step directly into the CAD-inspired workspace to inspect all four prepared studies—crew-neck tee, long-sleeve tee, chest discrepancy, and unsupported asymmetric drape—with piece selection, stitch and dimension overlays, verification reports, and optional marker previews.
            </p>
            <div className="reveal-actions">
              <a
                className="btn-primary-studio btn-reveal-main"
                href="#prototype"
                onClick={(e) => {
                  e.preventDefault()
                  onOpenStudio()
                }}
              >
                <span>Enter Pattern Studio</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <div className="reveal-quick-jumps" aria-label="Jump directly to a specific studio example">
                <button type="button" onClick={() => onOpenStudioExample('crew', 'pattern')}>
                  <Layers3 size={14} aria-hidden="true" /> Crew-neck tee
                </button>
                <button type="button" onClick={() => onOpenStudioExample('mismatch', 'verification')}>
                  <FileCheck2 size={14} aria-hidden="true" /> Chest discrepancy
                </button>
                <button type="button" onClick={() => onOpenStudioExample('drape', 'pattern')}>
                  <ScanLine size={14} aria-hidden="true" /> Asymmetric drape
                </button>
              </div>
            </div>
          </div>

          <div
            className="reveal-studio-mockup"
            role="button"
            tabIndex={0}
            aria-label="Open interactive Pattern Studio workspace"
            onClick={onOpenStudio}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onOpenStudio()
              }
            }}
          >
            <div className="mockup-titlebar">
              <div className="mockup-dots" aria-hidden="true">
                <span /><span /><span />
              </div>
              <span className="mockup-title">PatternCompile-AI / Pattern workspace — Illustrative Round 1</span>
              <span className="mockup-pill">CAD VIEW</span>
            </div>
            <div className="mockup-body">
              <div className="mockup-sidebar" aria-hidden="true">
                <div className="mockup-side-title">DRAFT PIECES</div>
                <div className="mockup-side-item active"><span>01</span> Front</div>
                <div className="mockup-side-item"><span>02</span> Back</div>
                <div className="mockup-side-item"><span>03</span> Sleeve pair</div>
                <div className="mockup-side-item"><span>04</span> Neckband</div>
                <div className="mockup-side-spec">
                  <div><span>Chest</span><span>104 cm</span></div>
                  <div><span>Length</span><span>68 cm</span></div>
                  <div><span>Status</span><span><Check size={11} /> Review</span></div>
                </div>
              </div>
              <div className="mockup-canvas-area">
                <DraftingGrid />
                <div className="mockup-board-wrap">
                  <PatternBoard
                    kind="tee"
                    labels={['Front', 'Back', 'Sleeve pair', 'Neckband']}
                    selected={0}
                    stitch
                    dimensions
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="studio-container footer-inner">
          <div className="footer-brand">
            <a className="brand-wordmark" href="#overview">
              <img src="/mark.svg" width="22" height="22" alt="" />
              <span>PatternCompile<span className="brand-ai">-AI</span></span>
            </a>
            <p className="footer-note">
              MIT License · Open-source Round 1 frontend prototype. AI assistance (OpenAI Codex &amp; Antigravity) and bundled font licenses disclosed in README.md.
            </p>
          </div>
          <div className="footer-links">
            <a href={repositoryUrl} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a href={architectureDocUrl} target="_blank" rel="noreferrer">
              Architecture <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a href={complianceDocUrl} target="_blank" rel="noreferrer">
              Compliance <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a href={eventUrl} target="_blank" rel="noreferrer">
              <Sparkles size={13} aria-hidden="true" /> AetherMIND 2026
            </a>
            <a href="#overview">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  )
}
