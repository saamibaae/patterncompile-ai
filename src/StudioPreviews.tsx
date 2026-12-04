import { useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowRight, FileCode2, FileText, ScanLine, TriangleAlert } from 'lucide-react'
import type { Example } from './examples'
import { DraftingGrid, MarkerDrawing, ExportDrawing } from './Illustrations'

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
            <p className={flagged ? 'report-status flagged' : 'report-status'}>{flagged ? 'Review required · Finished chest exceeds the example tolerance.' : 'Example checks passed · Awaiting patternmaker review.'}</p>
            <table className="studio-table">
              <caption className="sr-only">Prepared geometric verification results</caption>
              <thead><tr><th scope="col">Check</th><th scope="col">Illustrative result</th></tr></thead>
              <tbody>
                <tr><th scope="row">Contour closure</th><td>4 of 4 closed</td></tr>
                <tr><th scope="row">Paired side seams</th><td>Within example tolerance</td></tr>
                <tr><th scope="row">Finished chest</th><td>{flagged ? '106 cm vs 104 cm target (±1 cm)' : example.measurements['Finished chest'] + ' · matches target'}</td></tr>
                <tr><th scope="row">Grainline and notches</th><td>Present in example report</td></tr>
              </tbody>
            </table>
            <p className="report-note">Prepared results for interface review. Physical fit and cutting readiness require separate validation.</p>
          </article>
        ) : <EmptyDrawing title="Verification skipped">This example has no pattern pieces to verify. A patternmaker would review the original sketch and specification.</EmptyDrawing>}
      </div>
      <PreviewFooter next={next}>See optional nesting</PreviewFooter>
    </>
  )
}

export function MarkerPreview({ example, next }: PreviewProps) {
  return (
    <>
      <div className="canvas-toolbar"><h2>Fabric marker preview</h2><span>Optional · illustrative</span></div>
      {example.outcome === 'review' ? (
        <div className="marker-surface">
          <div className="marker-board"><DraftingGrid /><MarkerDrawing kind={example.sketch} width={example.sketch === 'long' ? '145 cm' : '150 cm'} /></div>
          <div className="marker-comparison">
            <table className="studio-table">
              <caption>Fictional comparison for one fixed cut order</caption>
              <thead><tr><th scope="col">Metric</th><th scope="col">Reference</th><th scope="col">Example marker</th></tr></thead>
              <tbody><tr><th scope="row">Material utilization</th><td>72%</td><td>80%</td></tr><tr><th scope="row">Fabric cost</th><td>৳250</td><td>৳225</td></tr></tbody>
            </table>
          </div>
        </div>
      ) : <div className="preview-surface"><EmptyDrawing title="Marker preview unavailable">Optional nesting starts after pattern approval. Choose either prepared tee to see a marker layout.</EmptyDrawing></div>}
      <PreviewFooter next={next}>See planned exports</PreviewFooter>
    </>
  )
}

const formats = [
  { name: 'DXF', icon: FileCode2, purpose: 'Apparel CAD interchange', notes: 'Planned layers for cut outlines, seam lines, notches and grain marks.' },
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
                <caption className="sr-only">Illustrative DXF layer map</caption>
                <thead><tr><th scope="col">Sample layer</th><th scope="col">Geometry</th></tr></thead>
                <tbody>
                  <tr><th scope="row">CUT</th><td>Outer piece contour</td></tr>
                  <tr><th scope="row">STITCH</th><td>Interior sewing line</td></tr>
                  <tr><th scope="row">GRAIN / NOTCH</th><td>Construction marks</td></tr>
                </tbody>
              </table>
            ) : <ExportDrawing kind={example.sketch} tiled={format === 2} />}
            <figcaption>{format === 0 ? 'Illustrative layer map' : format === 1 ? 'Illustrative vector plate' : 'Illustrative tiled print proof · not to scale'}</figcaption>
          </figure>
          {example.outcome !== 'review' && <p className="report-status flagged">This example would remain on hold pending patternmaker review.</p>}
        </article>
      </div>
      <PreviewFooter next={next}>Return to pattern canvas</PreviewFooter>
    </>
  )
}
