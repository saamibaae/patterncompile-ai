import { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Layers2, Ruler, Shirt } from 'lucide-react'
import { chestReview, examples, pieceDetails, prototypeNotice, reviewCases } from '../examples'
import type { ReviewCase } from '../examples'
import type { StudioView } from '../Workspace'
import { CuttingPieces, FlatDrawing, PairedFlats } from './ExhibitDrawings'

const views = [
  { id: 'flats', label: 'Technical flats', icon: Shirt },
  { id: 'pieces', label: 'Pattern pieces', icon: Layers2 },
  { id: 'review', label: 'Review', icon: Ruler },
] as const

type View = typeof views[number]['id']

function ReviewScene({ review }: { review: ReviewCase }) {
  const { reason, status } = reviewCases[review]
  return (
    <div className="review-scene" data-case={review} key={review}>
      <div className="review-figure">
        {review === 'mismatch' ? (
          <figure className="chest-figure">
            <FlatDrawing measure="export" />
            <figcaption>{chestReview.label}</figcaption>
          </figure>
        ) : <PairedFlats missing />}
      </div>
      <div className="review-record">
        <div className="review-result">
          <p className="review-label">{reviewCases[review].label}</p>
          <h3>{status}</h3>
          <p className="review-reason">{reason}</p>
        </div>
        {review === 'mismatch' ? (
          <>
            <dl className="review-values">
              <div><dt>Target</dt><dd>{chestReview.target} {chestReview.tolerance}</dd></div>
              <div><dt>Illustrative export</dt><dd>{chestReview.measured}</dd></div>
              <div><dt>Deviation</dt><dd>{chestReview.deviation}</dd></div>
            </dl>
            <p className="review-range">{chestReview.aboveLimit} above the permitted {chestReview.interval} interval.</p>
          </>
        ) : (
          <dl className="review-values">
            <div><dt>Front technical flat</dt><dd>Supplied</dd></div>
            <div><dt>Back technical flat</dt><dd>Missing</dd></div>
          </dl>
        )}
      </div>
    </div>
  )
}

function viewFromHash(): View {
  switch (window.location.hash) {
    case '#studio-reveal': return 'pieces'
    case '#review': return 'review'
    default: return 'flats'
  }
}

export function CinematicHero({ onOpenStudio }: {
  onOpenStudio: (exampleId: string, view: StudioView) => void
}) {
  const [view, setView] = useState<View>(viewFromHash)
  const [piece, setPiece] = useState(0)
  const [review, setReview] = useState<ReviewCase>('mismatch')
  const piecesButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    function followLink() {
      if (['#studio-reveal', '#review', '#overview', '#home'].includes(window.location.hash)) {
        setView(viewFromHash())
      }
    }
    window.addEventListener('hashchange', followLink)
    return () => window.removeEventListener('hashchange', followLink)
  }, [])

  return (
    <section id="overview" className="reveal-hero" aria-labelledby="hero-heading">
      <div id="home" className="hero-anchor-alias" aria-hidden="true" />
      <div className="studio-container reveal-grid">
        <div className="reveal-heading">
          <p className="reveal-event">AetherMIND 2026</p>
          <h1 id="hero-heading">From drawing<br className="hero-break" /> to <em>cutting pattern.</em></h1>
          <p className="reveal-intro">
            PatternCompile-AI is designed to turn paired T‑shirt drawings and confirmed measurements into cutting pieces, then check the exported pattern before cutting.
          </p>
          <div className="reveal-actions">
            <a className="reveal-primary" href="#studio-reveal" onClick={(event) => {
              event.preventDefault()
              setView('pieces')
              piecesButton.current?.focus()
            }}>
              Explore the preview <ArrowDownRight size={17} aria-hidden="true" />
            </a>
            <a className="reveal-tech-link" href="#technology">Technical plan <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </div>

        <section className="draft-exhibit" id="studio-reveal" aria-labelledby="exhibit-title">
          <span id="review" className="exhibit-anchor" aria-hidden="true" />
          <header className="draft-header">
            <div><h2 id="exhibit-title">Crew-neck tee</h2><p>{prototypeNotice}</p></div>
            <span className="draft-scale">Schematic<br />Not to scale</span>
          </header>
          <div className="exhibit-controls" role="group" aria-label="Garment exhibit views">
            {views.map(({ id, label, icon: Icon }) => (
              <button key={id} type="button" ref={id === 'pieces' ? piecesButton : undefined}
                aria-pressed={view === id} aria-controls="garment-view" onClick={() => setView(id)}>
                <Icon size={16} aria-hidden="true" /> {label}
              </button>
            ))}
          </div>
          <div className="draft-plate" data-view={view}>
            <div className="draft-surface" id="garment-view">
              {view === 'flats' && <PairedFlats />}
              {view === 'pieces' && (
                <div>
                  <CuttingPieces selected={piece} />
                  <p className="cut-legend">Solid cut line · dashed sew line · arrow for grain</p>
                </div>
              )}
              {view === 'review' && <ReviewScene review={review} />}
            </div>
            <div className="draft-detail">
              {view === 'flats' && (
                <p>{chestReview.target} specified finished chest width, measured flat.</p>
              )}
              {view === 'pieces' && (
                <>
                  <div className="inspect-pieces" role="group" aria-label="Inspect piece">
                    {pieceDetails.map(({ id, label }, index) => (
                      <button key={id} type="button" aria-pressed={piece === index} onClick={() => setPiece(index)}>{label}</button>
                    ))}
                  </div>
                  <p aria-live="polite">{pieceDetails[piece].note}</p>
                </>
              )}
              {view === 'review' && (
                <div className="inspect-pieces" role="group" aria-label="Prepared review examples">
                  {(['mismatch', 'missing'] as const).map((id) => (
                    <button type="button" key={id} aria-pressed={review === id} onClick={() => setReview(id)}>
                      {reviewCases[id].label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <p className="sr-only" role="status" aria-atomic="true">
            {view === 'review' && (reviewCases[review].status + '. ' + reviewCases[review].reason)}
          </p>
        </section>

        <div className="reveal-caption">
          <p>Industry &amp; Enterprise Automation <span>·</span> UN SDG 12.5</p>
          <a href="#prototype" onClick={(event) => {
            event.preventDefault()
            onOpenStudio(view === 'review' ? review : examples[0].id, view === 'review' ? 'verification' : 'pattern')
          }}>Inspect in Pattern Studio <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}
