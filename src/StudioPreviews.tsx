import { useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowRight, FileCode2, FileText, ScanLine, TriangleAlert } from 'lucide-react'
import { chestReview, reviewCases } from './examples'
import type { Example } from './examples'
import { ExportDrawing } from './Illustrations'
import { VerifyPlate } from './studio/VerifyPlate'
import { CutInk, cutBox } from './film/CutInk'
import type { CutPiece } from './film/CutInk'

type PreviewProps = { example: Example; next: () => void }

export function EmptyDrawing({ title, children }: { title: string; children: ReactNode }) {
  return <div className="empty-drawing"><TriangleAlert size={21} /><h3>{title}</h3><p>{children}</p></div>
}

function PreviewFooter({ next, children }: { next: () => void; children: ReactNode }) {
  return <div className="canvas-footer"><button className="next-view" type="button" onClick={next}>{children} <ArrowRight size={15} /></button></div>
}

export function VerificationPreview({ example, next }: PreviewProps) {
  const flagged = example.outcome === 'discrepancy'
  return (
    <>
      <div className="canvas-toolbar"><h2>Geometry review</h2><span>Illustrative report</span></div>
      <div className="preview-surface">
        {example.pieces ? (
          <article className="report-sheet">
            <header className="report-head"><p>Geometry check record</p><h3>{example.label}</h3><span>Prepared example · patternmaker sign-off required</span></header>
            <p className={flagged ? 'report-status flagged' : 'report-status'}>{flagged ? reviewCases.mismatch.reason : 'Prepared check record · awaiting patternmaker review.'}</p>
            <div className="sv-layout">
            <figure className="sv-figure">
              <VerifyPlate flagged={flagged} />
              <figcaption>Prepared illustration · deviation exaggerated ×4</figcaption>
            </figure>
            <table className="studio-table">
              <caption className="sr-only">Prepared geometric verification results</caption>
              <thead><tr><th scope="col">Check</th><th scope="col">Illustrative result</th></tr></thead>
              <tbody>
                <tr><th scope="row">Contour closure</th><td>Closed in prepared record</td></tr>
                <tr><th scope="row">Paired side seams</th><td>Within example tolerance</td></tr>
                <tr><th scope="row">{chestReview.label}</th><td>{flagged ? chestReview.measured : chestReview.target} · target {chestReview.target} {chestReview.tolerance}</td></tr>
                {flagged && <tr><th scope="row">Deviation</th><td>{chestReview.deviation} · {chestReview.aboveLimit} above the {chestReview.interval} interval</td></tr>}
                <tr><th scope="row">Grainline and notches</th><td>Present in example report</td></tr>
              </tbody>
            </table>
            </div>
            <p className="report-note">Prepared results for interface review. Physical fit and cutting readiness require separate validation.</p>
          </article>
        ) : <EmptyDrawing title={reviewCases.missing.status}>{reviewCases.missing.reason}</EmptyDrawing>}
      </div>
      <PreviewFooter next={next}>See later scope</PreviewFooter>
    </>
  )
}

export function MarkerPreview({ next }: Pick<PreviewProps, 'next'>) {
  return (
    <>
      <div className="canvas-toolbar"><h2>Later scope</h2></div>
      <div className="preview-surface">
        <article className="report-sheet">
          <header className="report-head"><p>After the initial pilot</p><h3>Marker optimization</h3></header>
          <p>Future marker work would arrange approved pieces on a fabric roll. A separate evaluation would compare fabric use with the same geometry, fabric width and piece counts.</p>
          <MarkerSketch />
        </article>
      </div>
      <PreviewFooter next={next}>See planned exports</PreviewFooter>
    </>
  )
}

/** Hand-placed pieces on an illustrative roll width, grain along the roll. Not optimized, not measured. */
const sketchPieces: { piece: CutPiece; x: number; y: number; mirror?: boolean }[] = [
  { piece: 'front', x: 24, y: 24 }, { piece: 'back', x: 590, y: 24 },
  { piece: 'sleeve', x: 24, y: 770 }, { piece: 'sleeve', x: 440, y: 770, mirror: true },
  { piece: 'band', x: 24, y: 1040 },
]

function MarkerSketch() {
  return (
    <figure className="marker-sketch">
      <svg viewBox="-60 -70 1270 1230" role="img" aria-label="Sketch: the five cut pieces of one tee placed by hand on a fabric roll, grain along the roll. Not an optimized layout and no fabric saving is claimed.">
        <rect className="ms-roll" x="0" y="0" width="1150" height="1120" />
        <path className="ms-selvedge" d="M0 0V1120M1150 0V1120" />
        <text className="ms-label" x="575" y="-28" textAnchor="middle">ILLUSTRATIVE ROLL WIDTH · 1150 MM</text>
        <text className="ms-label" x="-30" y="560" textAnchor="middle" transform="rotate(-90 -30 560)">ROLL LENGTH</text>
        {sketchPieces.map(({ piece, x, y, mirror }, i) => {
          const [l, t, w] = cutBox[piece]
          const tx = mirror ? x + w + l : x - l
          return <g key={i} transform={'translate(' + tx + ' ' + (y - t) + ')' + (mirror ? ' scale(-1 1)' : '')}><CutInk piece={piece} /></g>
        })}
      </svg>
      <figcaption>Hand-placed sketch · not optimized · no fabric saving claimed</figcaption>
    </figure>
  )
}

const formats = [
  { name: 'JSON', icon: FileCode2, purpose: 'Versioned pattern record', notes: 'Planned records for units, piece identity, geometry and construction references.' },
  { name: 'SVG', icon: FileCode2, purpose: 'Editable vector review', notes: 'Planned vector groups for individual pieces and construction guides.' },
  { name: 'Printable PDF', icon: FileText, purpose: 'Tiled paper proof', notes: 'Planned assembly marks and calibration square for checking printed scale.' },
]

export function ExportPreview({ example, next }: PreviewProps) {
  const [format, setFormat] = useState(0)
  const selected = formats[format]
  return (
    <>
      <div className="canvas-toolbar"><h2>Export preview</h2><span>Planned · downloads unavailable</span></div>
      <div className="preview-surface">
        <article className="report-sheet">
          <header className="report-head"><p>Pattern handoff</p><h3>Export formats</h3><span>Illustrative settings for review</span></header>
          <div className="output-formats" role="group" aria-label="Preview export format">
            {formats.map(({ name, icon: Icon }, index) => (
              <button key={name} type="button" aria-pressed={format === index} onClick={() => setFormat(index)}><Icon size={16} />{name}</button>
            ))}
          </div>
          <div className="format-detail" aria-live="polite"><ScanLine size={23} /><div><h4>{selected.purpose}</h4><p>{selected.notes}</p></div></div>
          <figure className="export-proof">
            {format === 0 ? (
              <table className="studio-table">
                <caption className="sr-only">Illustrative JSON fields</caption>
                <thead><tr><th scope="col">Sample field</th><th scope="col">Geometry</th></tr></thead>
                <tbody>
                  <tr><th scope="row">cutContour</th><td>Outer piece contour</td></tr>
                  <tr><th scope="row">sewLine</th><td>Interior sewing line</td></tr>
                  <tr><th scope="row">grain / notches</th><td>Construction marks</td></tr>
                </tbody>
              </table>
            ) : <ExportDrawing kind={example.sketch} tiled={format === 2} />}
            <figcaption>{format === 0 ? 'Illustrative field map' : format === 1 ? 'Illustrative vector plate' : 'Illustrative tiled print proof · not to scale'}</figcaption>
          </figure>
          {example.outcome !== 'review' && <p className="report-status flagged">{example.outcome === 'abstain' ? reviewCases.missing.reason : reviewCases.mismatch.reason}</p>}
        </article>
      </div>
      <PreviewFooter next={next}>Return to pattern canvas</PreviewFooter>
    </>
  )
}
