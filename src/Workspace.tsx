import { useEffect, useRef, useState } from 'react'
import type { ReactNode, RefObject } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  FileCheck2,
  FileOutput,
  Info,
  Layers3,
  PanelRight,
  Ruler,
  ScanLine,
  Scissors,
  SquareDashed,
} from 'lucide-react'
import { chestReview, examples, prototypeNotice, reviewCases } from './examples'
import { DraftingGrid, MobilePieceDrawing, PatternBoard, pieceNumbers, Sketch } from './Illustrations'
import { Inspector } from './Inspector'
import { ExportPreview, MarkerPreview, VerificationPreview, EmptyDrawing } from './StudioPreviews'

const views = [
  { id: 'pattern', label: 'Pattern pieces', icon: Layers3 },
  { id: 'verification', label: 'Verification', icon: FileCheck2 },
  { id: 'marker', label: 'Later scope', icon: ScanLine },
  { id: 'export', label: 'Planned exports', icon: FileOutput },
] as const

export type StudioView = typeof views[number]['id']

export function Workspace({
  mainRef,
  themeControl,
  initialExampleId = 'crew',
  initialView = 'pattern',
  onReturn,
}: {
  mainRef: RefObject<HTMLElement | null>
  themeControl: ReactNode
  initialExampleId?: string
  initialView?: StudioView
  onReturn?: () => void
}) {
  const [example, setExample] = useState(
    () => examples.find((candidate) => candidate.id === initialExampleId) ?? examples[0],
  )
  const [view, setView] = useState<StudioView>(initialView)
  const [piece, setPiece] = useState(0)
  const [stitch, setStitch] = useState(true)
  const [dimensions, setDimensions] = useState(true)
  const [inspectorOpen, setInspectorOpen] = useState(false)
  const viewButtons = useRef<Partial<Record<StudioView, HTMLButtonElement>>>({})
  useEffect(() => {
    mainRef.current?.focus({ preventScroll: true })
  }, [mainRef])

  const pieces = example.pieces
  const flagged = example.outcome === 'discrepancy'

  function chooseExample(id: string) {
    const next = examples.find((candidate) => candidate.id === id)
    if (!next) return
    setExample(next)
    setView(next.outcome === 'review' ? 'pattern' : 'verification')
    setPiece(0)
    setInspectorOpen(false)
  }

  function openView(nextView: StudioView, focus = false) {
    setView(nextView)
    setInspectorOpen(false)
    if (focus) viewButtons.current[nextView]?.focus()
  }

  function selectPiece(index: number) {
    setPiece(index)
    setView('pattern')
  }

  const pieceControls = pieces?.map((label, index) => (
    <button
      key={label}
      type="button"
      aria-pressed={view === 'pattern' && piece === index}
      onClick={() => selectPiece(index)}
    >
      <span className="piece-id" aria-hidden="true">{pieceNumbers[index]}</span>
      <span>{label}</span>
    </button>
  ))

  return (
    <main className="studio" id="main-content" ref={mainRef} tabIndex={-1}>
      <div id="prototype" className="studio-titlebar">
        <a
          className="studio-return"
          href="#overview"
          onClick={(e) => {
            if (onReturn) {
              e.preventDefault()
              onReturn()
            }
          }}
        >
          <ArrowLeft size={15} />
          <span>Overview</span>
        </a>
        <h1>
          <img src="/mark.svg" width="20" height="20" alt="" />
          PatternCompile-AI <span> / Pattern Studio</span>
        </h1>
        <div className="studio-titlebar-right">
          <span className="studio-round-tag">ROUND 1 · ILLUSTRATIVE</span>
          {themeControl}
        </div>
      </div>

      <p className="studio-disclosure">
        <Info size={14} aria-hidden="true" />
        <span>{prototypeNotice}. Drawings and outcomes are illustrative.</span>
      </p>

      <div className="studio-toolbar">
        <div className="example-control">
          <label htmlFor="example">Prepared example</label>
          <select id="example" value={example.id} onChange={(event) => chooseExample(event.target.value)}>
            {examples.map(({ id, label }) => (
              <option value={id} key={id}>{label}</option>
            ))}
          </select>
          <ChevronDown size={13} aria-hidden="true" />
        </div>

        <div className="view-switch" role="group" aria-label="Workspace views">
          {views.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={view === id}
              aria-label={label}
              onClick={() => openView(id)}
              ref={(button) => {
                if (button) viewButtons.current[id] = button
              }}
            >
              <Icon size={15} />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <button
          className="inspect-toggle"
          type="button"
          aria-expanded={inspectorOpen}
          aria-controls="properties-inspector"
          onClick={() => setInspectorOpen(!inspectorOpen)}
        >
          <PanelRight size={15} /> Properties
        </button>
      </div>

      <div className="studio-body" data-inspector={inspectorOpen ? 'open' : 'closed'}>
        <aside className="project-explorer" aria-labelledby="explorer-title">
          <h2 className="pane-heading" id="explorer-title">Project explorer</h2>
          <details className="project-tree" open>
            <summary>
              <ChevronDown size={13} aria-hidden="true" /> Draft pieces <span>{pieces?.length ?? 0}</span>
            </summary>
            <div className="tree-items" role="group" aria-label="Highlight a pattern piece">
              {pieceControls || <p>No draft in this example.</p>}
            </div>
          </details>
          <figure className="source-flat">
            <figcaption>
              <span>Source flat</span>
              <span>Illustrative</span>
            </figcaption>
            <Sketch kind={example.sketch} />
            <div>AI-assisted artwork</div>
          </figure>
        </aside>

        <section className="studio-center" aria-label="Workspace preview">
          <div className="compact-pieces" role="group" aria-label="Select a pattern piece">
            {pieces && view === 'pattern' && pieceControls}
          </div>

          {view === 'pattern' && (
            <>
              <div className="canvas-toolbar">
                <h2>Pattern canvas</h2>
                {pieces && (
                  <div className="canvas-tools" role="group" aria-label="Drawing overlays">
                    <button type="button" aria-pressed={stitch} onClick={() => setStitch(!stitch)}>
                      <SquareDashed size={14} /> <span>Stitch lines</span>
                    </button>
                    <button type="button" aria-pressed={dimensions} onClick={() => setDimensions(!dimensions)}>
                      <Ruler size={14} /> <span>Dimensions</span>
                    </button>
                  </div>
                )}
              </div>

              {flagged && (
                <p className="drawing-alert">
                  <Info size={15} /> {reviewCases.mismatch.status} · {chestReview.measured} vs {chestReview.target} target, measured flat.
                </p>
              )}

              <div className="board" data-has-pieces={!!pieces}>
                <DraftingGrid />
                {pieces ? (
                  <>
                    <div className="canvas-ruler x-ruler" aria-hidden="true">
                      <span>0</span><span>100</span><span>200</span><span>300</span><span>400</span><span>500</span><span>600</span>
                    </div>
                    <div className="canvas-ruler y-ruler" aria-hidden="true">
                      <span>0</span><span>100</span><span>200</span><span>300</span><span>400</span>
                    </div>
                    <div className="drawing-sheet">
                      <PatternBoard
                        labels={pieces}
                        selected={piece}
                        stitch={stitch}
                        dimensions={dimensions}
                        discrepancy={flagged}
                      />
                    </div>
                    <MobilePieceDrawing
                      label={pieces[piece]}
                      selected={piece}
                      stitch={stitch}
                      dimensions={dimensions}
                      discrepancy={flagged}
                    />
                  </>
                ) : (
                  <EmptyDrawing title={reviewCases.missing.status}>
                    {reviewCases.missing.reason}
                  </EmptyDrawing>
                )}
              </div>

              <div className="canvas-footer">
                <div className="drawing-key">
                  <span><Scissors size={13} /> Cut outline</span>
                  {stitch && <span><SquareDashed size={13} /> Stitch line</span>}
                  <span><span className="grain-symbol">↕</span> Grain</span>
                </div>
                <button className="next-view" type="button" onClick={() => openView('verification', true)}>
                  Inspect verification <ArrowRight size={15} />
                </button>
              </div>
            </>
          )}

          {view === 'verification' && (
            <VerificationPreview example={example} next={() => openView('marker', true)} />
          )}
          {view === 'marker' && (
            <MarkerPreview next={() => openView('export', true)} />
          )}
          {view === 'export' && (
            <ExportPreview key={example.id} example={example} next={() => openView('pattern', true)} />
          )}
        </section>

        <Inspector example={example} piece={piece} view={view} />
      </div>

      <footer className="studio-status">
        <span>
          <span className="status-indicator" /> Illustrative · read-only
        </span>
        <span className="selection-status" role="status">
          {view === 'pattern' && pieces
            ? 'Piece ' + pieceNumbers[piece] + ' / ' + pieces[piece]
            : views.find(({ id }) => id === view)?.label}
        </span>
        <span>mm / drawing not to scale</span>
      </footer>
    </main>
  )
}
