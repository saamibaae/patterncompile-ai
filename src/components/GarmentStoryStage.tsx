import { useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowRight, CheckCircle2, ShieldAlert, TriangleAlert } from 'lucide-react'
import { useScrollStage } from '../hooks/useScrollStage'
import type { StoryChapter } from '../hooks/useScrollStage'
import { studioPieces } from './garmentAssets'

interface ChapterMeta {
  id: StoryChapter
  code: string
  navLabel: string
  eyebrow: string
  title: string
  summary: string
}

const chapters: readonly ChapterMeta[] = [
  {
    id: 0,
    code: '02',
    navLabel: 'Deconstruct',
    eyebrow: 'SCENE 02 · GARMENT DECONSTRUCTION',
    title: 'One silhouette separates into cuttable geometry.',
    summary:
      'As specifications enter the pipeline, the short-sleeve crew-neck top resolves into its four constituent cutting panels—front, back, mirrored sleeve pair, and crosswise neckband—preserving seam-pairing relationships.',
  },
  {
    id: 1,
    code: '03',
    navLabel: 'Pattern',
    eyebrow: 'SCENE 03 · PATTERN ENGINEERING',
    title: 'Drafting references, grainlines, and notches locked in.',
    summary:
      'Illustrative pattern sheets pair cut contours with 10 mm seam allowances, 25 mm hems, sewing notches, lengthwise/crosswise grain axes, and fixed millimeter callouts tied to the Crew-neck tee specification.',
  },
  {
    id: 2,
    code: '04',
    navLabel: 'Verify',
    eyebrow: 'SCENE 04 · INDEPENDENT VERIFICATION',
    title: 'Why an AI draft must be checked before cutting.',
    summary:
      'A separate geometric pass reads the drawing against the original specification. Out-of-tolerance drafts and unsupported silhouettes are flagged for manual patternmaker review rather than silently released.',
  },
  {
    id: 3,
    code: '05',
    navLabel: 'Marker',
    eyebrow: 'SCENE 05 · MATERIAL EFFICIENCY & SDG 12.5',
    title: 'Optional downstream marker planning on approved pieces.',
    summary:
      'Only after patternmaker review do immutable pieces enter an optional marker layout within a 150 cm usable fabric width, targeting reduced offcuts and fewer recuts aligned with UN SDG 12, Target 12.5.',
  },
]

const initialStageStyle = {
  '--p': '0',
  '--p-explode': '0',
  '--p-draft': '0',
  '--p-verify': '0',
  '--p-marker': '0',
} as CSSProperties

const staticCompleteStyle = {
  '--p': '1',
  '--p-explode': '1',
  '--p-draft': '1',
  '--p-verify': '0',
  '--p-marker': '0',
} as CSSProperties

function PersistentGarmentTheater({
  verifyMode,
  activeChapter,
}: {
  verifyMode: 'mismatch' | 'abstain'
  activeChapter: StoryChapter
}) {
  const showAbstain = activeChapter === 2 && verifyMode === 'abstain'

  return (
    <div className="theater-frame">
      <div className="theater-hud-top">
        <span className="hud-tag">
          {showAbstain
            ? 'EXAMPLE: ASYMMETRIC DRAPE · ABSTENTION'
            : 'SUBJECT: CREW-NECK KNIT TOP · ILLUSTRATIVE'}
        </span>
        <span className="hud-scale">
          {activeChapter === 3
            ? 'USABLE WIDTH · 150 CM · LENGTHWISE GRAIN ↑'
            : 'FIXED PRESENTATION GEOMETRY · NOT COMPUTED'}
        </span>
      </div>

      <div className="theater-svg-wrap">
        {/* Calibrated drafting grid fading in from Scene 03 onward */}
        <svg className="theater-grid-bg" aria-hidden="true">
          <defs>
            <pattern id="story-minor" width="18" height="18" patternUnits="userSpaceOnUse">
              <path d="M18 0H0V18" fill="none" stroke="rgba(179,185,190,0.06)" strokeWidth="0.7" />
            </pattern>
            <pattern id="story-major" width="90" height="90" patternUnits="userSpaceOnUse">
              <rect width="90" height="90" fill="url(#story-minor)" />
              <path d="M90 0H0V90" fill="none" stroke="rgba(179,185,190,0.14)" strokeWidth="0.9" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#story-major)" />
        </svg>

        {showAbstain ? (
          <div className="theater-abstain-panel" role="region" aria-label="Asymmetric drape abstention example">
            <svg className="abstain-flat-svg" viewBox="0 0 280 234" role="img" aria-label="Illustrative technical flat of an asymmetric draped dress">
              <path
                d="M84 29 113 16Q158 56 186 73L196 101 176 107Q153 130 189 157L224 221Q176 233 121 217L63 210Q99 148 80 113L61 90Z"
                fill="rgba(207,120,69,0.08)"
                stroke="#E38D59"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M82 48Q145 63 185 87M80 99Q142 113 175 131M104 150Q142 159 177 181M72 198Q163 212 217 211"
                fill="none"
                stroke="#B3B9BE"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
            </svg>
            <div className="abstain-callout">
              <span className="abstain-badge">
                <TriangleAlert size={14} aria-hidden="true" />
                OUT OF TEMPLATE SCOPE · ABSTAIN
              </span>
              <h4>Asymmetric draped dress</h4>
              <p>
                Single-shoulder woven viscose with directional print lies outside the knit-top template family. The proposed system abstains and refers directly to a patternmaker instead of forcing a brittle draft.
              </p>
            </div>
          </div>
        ) : (
          <svg
            className="theater-garment-svg"
            viewBox="0 0 920 520"
            role="img"
            aria-label="Persistent garment visualization transitioning from assembled tee to separated panels, drafting annotations, chest tolerance check, and fabric marker layout"
          >
            {/* Camera wrapper zooms cleanly onto Front piece during Scene 04 Verification */}
            <g className="story-camera">
              {/* Scene 05: 150 cm Fabric roll boundary */}
              <g className="story-marker-boundary">
                <rect
                  x="68"
                  y="74"
                  width="784"
                  height="368"
                  fill="rgba(22,26,33,0.72)"
                  stroke="#B3B9BE"
                  strokeWidth="1.4"
                  strokeDasharray="8 5"
                />
                <path
                  d="M68 56H330M590 56H852M68 48V64M852 48V64"
                  fill="none"
                  stroke="rgba(179,185,190,0.65)"
                  strokeWidth="1"
                />
                <text x="460" y="60" textAnchor="middle" fill="#B3B9BE" fontSize="11" fontFamily="var(--mono)">
                  USABLE FABRIC WIDTH · 150 CM
                </text>
                <text x="460" y="464" textAnchor="middle" fill="#E38D59" fontSize="11" fontFamily="var(--mono)">
                  LENGTHWISE GRAIN ↑ · ILLUSTRATIVE MARKER
                </text>
              </g>

              {/* Scene 02: Seam pairing vector lines (visible mid-deconstruction) */}
              <g className="story-seam-links">
                <path d="M275 130C335 92 365 92 404 130" fill="none" stroke="#E38D59" strokeWidth="1.15" strokeDasharray="4 4" />
                <path d="M510 185C560 175 600 175 644 195" fill="none" stroke="#E38D59" strokeWidth="1.15" strokeDasharray="4 4" />
                <path d="M210 120C210 42 560 42 644 345" fill="none" stroke="rgba(179,185,190,0.45)" strokeWidth="1" strokeDasharray="3 4" />
              </g>

              {/* PIECE 02: BACK (starts behind Front, separates center, moves to marker slot 2) */}
              <g className="story-piece story-back">
                <path d={studioPieces.back.cut} className="sp-cut" />
                <path d={studioPieces.back.seam} className="sp-stitch" />
                <path d={studioPieces.back.details} className="sp-notches" />
                <path d={studioPieces.back.grain} className="sp-grain" />
                <g className="sp-label-group">
                  <text x="98" y="254" textAnchor="middle" className="sp-code">02</text>
                  <text x="98" y="272" textAnchor="middle" className="sp-label">Back</text>
                </g>
              </g>

              {/* PIECE 03R: MIRRORED RIGHT SLEEVE (detaches from right armhole, nests at 03R in marker) */}
              <g className="story-piece story-sleeve-r">
                <path d={studioPieces.sleeve.cut} className="sp-cut" />
                <path d={studioPieces.sleeve.seam} className="sp-stitch" />
                <path d={studioPieces.sleeve.details} className="sp-notches" />
                <path d={studioPieces.sleeve.grain} className="sp-grain" />
                <g className="sp-marker-tag">
                  <text x="91" y="156" textAnchor="middle" className="sp-label">03R</text>
                </g>
              </g>

              {/* PIECE 03L: SLEEVE PAIR (detaches cleanly right, docks upper-right in draft, 03L in marker) */}
              <g className="story-piece story-sleeve-l">
                <path d={studioPieces.sleeve.cut} className="sp-cut" />
                <path d={studioPieces.sleeve.seam} className="sp-stitch" />
                <path d={studioPieces.sleeve.details} className="sp-notches" />
                <path d={studioPieces.sleeve.grain} className="sp-grain" />
                <g className="sp-label-group sp-label-pair">
                  <text x="91" y="158" textAnchor="middle" className="sp-code">03</text>
                  <text x="91" y="176" textAnchor="middle" className="sp-label">Sleeve pair</text>
                </g>
                <g className="sp-marker-tag">
                  <text x="91" y="156" textAnchor="middle" className="sp-label">03L</text>
                </g>
              </g>

              {/* PIECE 04: NECKBAND */}
              <g className="story-piece story-band">
                <path d={studioPieces.band.cut} className="sp-cut" />
                <path d={studioPieces.band.seam} className="sp-stitch" />
                <path d={studioPieces.band.details} className="sp-notches" />
                <path d={studioPieces.band.grain} className="sp-grain" />
                <g className="sp-label-group">
                  <text x="86" y="58" textAnchor="middle" className="sp-label">04 · Neckband</text>
                </g>
              </g>

              {/* PIECE 01: FRONT (focal garment body) */}
              <g className="story-piece story-front">
                <path d={studioPieces.front.cut} className="sp-cut sp-cut-primary" />
                <path d={studioPieces.front.seam} className="sp-stitch" />
                <path d={studioPieces.front.details} className="sp-notches" />
                <path d={studioPieces.front.grain} className="sp-grain" />
                <g className="sp-label-group">
                  <text x="97" y="254" textAnchor="middle" className="sp-code">01</text>
                  <text x="97" y="272" textAnchor="middle" className="sp-label">Front</text>
                </g>
              </g>

              {/* Scene 03: Fixed millimeter dimension lines on Front */}
              <g className="story-dimensions">
                <path
                  d="M110 434V464M304 434V464M110 456H172M242 456H304M102 121H76M102 414H76M84 121V242M84 292V414"
                  fill="none"
                  stroke="#B3B9BE"
                  strokeWidth="1"
                />
                <text x="207" y="460" textAnchor="middle" fill="#EAE4D8" fontSize="11" fontFamily="var(--mono)">
                  520 MM
                </text>
                <text
                  x="84"
                  y="270"
                  textAnchor="middle"
                  transform="rotate(-90 84 270)"
                  fill="#EAE4D8"
                  fontSize="11"
                  fontFamily="var(--mono)"
                >
                  680 MM
                </text>
              </g>

              {/* Scene 04: Chest discrepancy inspection caliper on Front */}
              <g className="story-verify-overlay">
                <rect
                  x="105"
                  y="194"
                  width="204"
                  height="38"
                  fill="rgba(207,120,69,0.16)"
                  stroke="#E38D59"
                  strokeWidth="1.4"
                  strokeDasharray="5 3"
                />
                <path d="M105 213H309M105 205V221M309 205V221" fill="none" stroke="#E38D59" strokeWidth="1.6" />
                <rect x="116" y="238" width="182" height="32" rx="2" fill="#14181F" stroke="#E38D59" strokeWidth="1.2" />
                <text x="207" y="258" textAnchor="middle" fill="#E38D59" fontSize="11" fontFamily="var(--mono)" fontWeight="600">
                  106 CM VS 104 CM (±1 CM)
                </text>
              </g>
            </g>
          </svg>
        )}
      </div>

      <div className="theater-hud-bottom">
        <span>
          <span className="hud-legend-cut" /> Cut outline
        </span>
        <span>
          <span className="hud-legend-stitch" /> 10 mm stitch line
        </span>
        <span>↕ Grainline</span>
        <span className="hud-right-note">Illustrative Round 1 asset</span>
      </div>
    </div>
  )
}

export function GarmentStoryStage({
  onOpenStudioExample,
}: {
  onOpenStudioExample: (exampleId: string, view?: 'pattern' | 'verification' | 'marker') => void
}) {
  const trackRef = useRef<HTMLElement>(null)
  const { chapter, isStatic, jumpToChapter } = useScrollStage(trackRef)
  const [verifyMode, setVerifyMode] = useState<'mismatch' | 'abstain'>('mismatch')

  const active = chapters[chapter]

  return (
    <section
      ref={trackRef}
      id="how-it-works"
      className={isStatic ? 'story-section story-static' : 'story-section story-scrubbed'}
      style={isStatic ? staticCompleteStyle : initialStageStyle}
      aria-labelledby="story-heading"
    >
      <div id="workflow" className="hero-anchor-alias" aria-hidden="true" />

      {isStatic ? (
        <div className="studio-container story-static-stack">
          <header className="story-static-intro">
            <p className="folio-label-dark">THE PIPELINE · SCENES 02–05</p>
            <h2 id="story-heading">From flat specification to verified cutting layout.</h2>
            <p>
              Each stage below illustrates the proposed engineering flow using fixed Round 1 garment geometry.
            </p>
          </header>

          {chapters.map((item) => (
            <article key={item.id} data-chapter-card={item.id} className="story-static-card">
              <div className="story-static-copy">
                <p className="folio-label-dark">{item.eyebrow}</p>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                {item.id === 1 && (
                  <dl className="story-spec-mini">
                    <div><dt>Body chest</dt><dd>96 cm</dd></div>
                    <div><dt>Finished chest</dt><dd>104 cm</dd></div>
                    <div><dt>Body length</dt><dd>68 cm</dd></div>
                    <div><dt>Sleeve length</dt><dd>21 cm</dd></div>
                  </dl>
                )}
                {item.id === 2 && (
                  <div className="story-verify-controls">
                    <div className="verify-toggle-group" role="group" aria-label="Select verification illustration">
                      <button
                        type="button"
                        aria-pressed={verifyMode === 'mismatch'}
                        onClick={() => setVerifyMode('mismatch')}
                      >
                        Chest discrepancy
                      </button>
                      <button
                        type="button"
                        aria-pressed={verifyMode === 'abstain'}
                        onClick={() => setVerifyMode('abstain')}
                      >
                        Asymmetric drape (Abstain)
                      </button>
                    </div>
                    {verifyMode === 'mismatch' ? (
                      <div className="verify-result-box flagged">
                        <strong>Tolerance failure · Review required</strong>
                        <span>Requested 104 cm · Prepared result 106 cm (±1 cm tolerance)</span>
                      </div>
                    ) : (
                      <div className="verify-result-box abstain">
                        <strong>Abstention · Manual patternmaker referral</strong>
                        <span>Asymmetric draped dress lies outside the knit-top template scope.</span>
                      </div>
                    )}
                    <button
                      type="button"
                      className="btn-inline-studio"
                      onClick={() => onOpenStudioExample(verifyMode === 'mismatch' ? 'mismatch' : 'drape', 'verification')}
                    >
                      Inspect in Pattern Studio <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                )}
                {item.id === 3 && (
                  <div className="story-marker-metrics">
                    <div className="verify-result-box neutral">
                      <strong>Fictional cut-order comparison (illustrative only)</strong>
                      <span>Utilization: 72% reference → 80% example · Cost: ৳250 → ৳225</span>
                    </div>
                  </div>
                )}
              </div>
              <div className={`story-static-plate stage-plate-${item.id}`}>
                <PersistentGarmentTheater verifyMode={verifyMode} activeChapter={item.id} />
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="story-sticky-viewport">
          <div className="studio-container story-stage-layout">
            {/* Top progress & chapter switcher */}
            <div className="story-topbar">
              <h2 id="story-heading" className="sr-only">
                How PatternCompile-AI transforms a garment into pattern geometry
              </h2>
              <div className="story-progress-rail" role="tablist" aria-label="Story chapters">
                {chapters.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={chapter === item.id}
                    className={chapter === item.id ? 'story-step-btn active' : 'story-step-btn'}
                    onClick={() => jumpToChapter(item.id)}
                  >
                    <span className="step-code">{item.code}</span>
                    <span>{item.navLabel}</span>
                  </button>
                ))}
              </div>
              <div className="story-progress-track" aria-hidden="true">
                <div className="story-progress-fill" />
              </div>
            </div>

            {/* Split editorial rail + persistent theater */}
            <div className="story-main-grid">
              <div className="story-editorial-rail">
                <p className="folio-label-dark">{active.eyebrow}</p>
                <h3 className="story-chapter-title">{active.title}</h3>
                <p className="story-chapter-body">{active.summary}</p>

                {chapter === 0 && (
                  <ul className="story-piece-list" aria-label="Separated garment components">
                    <li><span>01</span> Front body panel <em>Cut 1 · Lengthwise</em></li>
                    <li><span>02</span> Back body panel <em>Cut 1 · Lengthwise</em></li>
                    <li><span>03</span> Short set-in sleeve <em>Cut 2 mirrored</em></li>
                    <li><span>04</span> Ribbed neckband <em>Cut 1 · Crosswise</em></li>
                  </ul>
                )}

                {chapter === 1 && (
                  <dl className="story-spec-mini" aria-label="Prepared crew-neck tee specification">
                    <div><dt>Body chest</dt><dd>96 cm</dd></div>
                    <div><dt>Finished chest</dt><dd>104 cm</dd></div>
                    <div><dt>Body length</dt><dd>68 cm</dd></div>
                    <div><dt>Sleeve length</dt><dd>21 cm</dd></div>
                    <div><dt>Seam / Hem</dt><dd>10 mm / 25 mm</dd></div>
                    <div><dt>Source status</dt><dd>Illustrative</dd></div>
                  </dl>
                )}

                {chapter === 2 && (
                  <div className="story-verify-controls">
                    <div className="verify-toggle-group" role="group" aria-label="Select verification illustration">
                      <button
                        type="button"
                        aria-pressed={verifyMode === 'mismatch'}
                        onClick={() => setVerifyMode('mismatch')}
                      >
                        Chest discrepancy
                      </button>
                      <button
                        type="button"
                        aria-pressed={verifyMode === 'abstain'}
                        onClick={() => setVerifyMode('abstain')}
                      >
                        Asymmetric drape (Abstain)
                      </button>
                    </div>

                    {verifyMode === 'mismatch' ? (
                      <div className="verify-result-box flagged">
                        <div className="verify-result-head">
                          <ShieldAlert size={15} aria-hidden="true" />
                          <strong>Example tolerance failed · Review required</strong>
                        </div>
                        <dl className="verify-numbers">
                          <div><dt>Requested finished chest</dt><dd>104 cm</dd></div>
                          <div><dt>Prepared example result</dt><dd>106 cm (530 mm × 2)</dd></div>
                          <div><dt>Example tolerance</dt><dd>±1 cm · Exceeded</dd></div>
                        </dl>
                      </div>
                    ) : (
                      <div className="verify-result-box abstain">
                        <div className="verify-result-head">
                          <TriangleAlert size={15} aria-hidden="true" />
                          <strong>Abstention · Refer to patternmaker</strong>
                        </div>
                        <p>
                          Asymmetric single-shoulder woven drape is outside the knit-top template family. No pattern is auto-released.
                        </p>
                      </div>
                    )}

                    <button
                      type="button"
                      className="btn-inline-studio"
                      onClick={() => onOpenStudioExample(verifyMode === 'mismatch' ? 'mismatch' : 'drape', 'verification')}
                    >
                      <span>Inspect case in Pattern Studio</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                )}

                {chapter === 3 && (
                  <div className="story-marker-metrics">
                    <div className="verify-result-box neutral">
                      <div className="verify-result-head">
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <strong>Fictional marker scenario (150 cm roll)</strong>
                      </div>
                      <dl className="verify-numbers">
                        <div><dt>Reference utilization</dt><dd>72% · ৳250</dd></div>
                        <div><dt>Example marker</dt><dd>80% · ৳225</dd></div>
                      </dl>
                      <p className="marker-disclaimer">
                        Optional secondary step after pattern approval. Numbers are illustrative only; no waste savings are measured yet.
                      </p>
                    </div>
                    <button
                      type="button"
                      className="btn-inline-studio"
                      onClick={() => onOpenStudioExample('crew', 'marker')}
                    >
                      <span>Open marker preview in Studio</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              <div className="story-theater-col">
                <PersistentGarmentTheater verifyMode={verifyMode} activeChapter={chapter} />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
