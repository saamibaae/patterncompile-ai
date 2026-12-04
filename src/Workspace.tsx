import { useRef, useState } from 'react'
import { AlertTriangle, ArrowRight, ClipboardCheck, FileText, Fingerprint, Layers3, LayoutGrid, Ruler, ScanLine, Shirt } from 'lucide-react'
import { examples, prototypeNotice } from './examples'
import { PatternBoard, Sketch } from './Illustrations'

const views = [
  { name: 'Pattern pieces', icon: Layers3 },
  { name: 'Verification', icon: ClipboardCheck },
  { name: 'Optional nesting', icon: LayoutGrid },
  { name: 'Planned exports', icon: FileText },
] as const

type View = typeof views[number]['name']

export function Workspace() {
  const [exampleId, setExampleId] = useState(examples[0].id)
  const [view, setView] = useState<View>('Pattern pieces')
  const [piece, setPiece] = useState(0)
  const viewButtons = useRef<Partial<Record<View, HTMLButtonElement>>>({})
  const example = examples.find(({ id }) => id === exampleId) ?? examples[0]
  const pieces = example.pieces
  const flagged = example.outcome === 'discrepancy'
  const layoutAvailable = Boolean(pieces) && !flagged

  function chooseExample(id: string) {
    setExampleId(id)
    setView('Pattern pieces')
    setPiece(0)
  }

  function openView(nextView: View) {
    setView(nextView)
    viewButtons.current[nextView]?.focus()
  }

  return (
    <section id="prototype" aria-labelledby="workspace-heading" className="section workspace-section">
      <div className="container">
        <div className="section-intro">
          <p className="eyebrow"><ScanLine size={15} /> INTERACTIVE DEMO</p>
          <h2 id="workspace-heading">Pattern engineering workspace</h2>
          <p>Pick a prepared sketch, inspect its specification, then follow the example through pattern review.</p>
        </div>
        <div className="workbench">
          <div className="workbench-top">
            <div><span className="workbench-icon"><Layers3 size={17} /></span> Sample library <span className="work-divider">/</span> <span className="subtle">{example.label}</span></div>
            <span className="chip"><span className="status-dot" /> Static demonstration</span>
          </div>
          <aside className="prototype-notice"><Fingerprint size={17} aria-hidden="true" />{prototypeNotice}</aside>
          <div className="workspace-body">
            <div className="inspector">
              <label className="field-label" htmlFor="example"><Shirt size={15} /> Example garment sketch</label>
              <select id="example" value={exampleId} onChange={(event) => chooseExample(event.target.value)}>
                {examples.map(({ id, label }) => <option value={id} key={id}>{label}</option>)}
              </select>
              <div className="sketch-frame"><Sketch kind={example.sketch} /><span>Illustrative · AI-assisted artwork</span></div>
              <dl className="spec-list">
                <div><dt>Garment category</dt><dd>{example.category}</dd></div>
                <div><dt>Sleeve</dt><dd>{example.sleeve}</dd></div>
                <div><dt>Neckline</dt><dd>{example.neckline}</dd></div>
                <div><dt>Fabric</dt><dd>{example.fabric}</dd></div>
                <div className="full-spec"><dt>Fabric constraints</dt><dd>{example.constraints}</dd></div>
              </dl>
              <h3 className="field-label"><Ruler size={15} /> Measurement specification</h3>
              <dl className="spec-list measurement-list">
                {Object.entries(example.measurements).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl>
            </div>
            <div className="workspace-display">
              <div className="view-switch" role="group" aria-label="Workspace views">
                {views.map(({ name, icon: Icon }) => (
                  <button key={name} type="button" ref={(button) => { if (button) viewButtons.current[name] = button }} aria-pressed={view === name} onClick={() => setView(name)}><Icon size={16} />{name}</button>
                ))}
              </div>
              <div className="workspace-content" aria-live="polite">
                {view === 'Pattern pieces' && (
                  <>
                    <div className="canvas-header"><h3>Pattern canvas</h3><span className="chip">Illustrative output</span></div>
                    {pieces ? (
                      <>
                        {flagged && <p className="message warning"><AlertTriangle size={17} /> Example requires review. Check the chest measurement before release.</p>}
                        <div className="board"><PatternBoard kind={example.sketch} labels={pieces} selected={piece} /></div>
                        <div className="piece-switch" role="group" aria-label="Highlight a pattern piece">
                          {pieces.map((label, index) => <button key={label} type="button" aria-pressed={piece === index} onClick={() => setPiece(index)}>{label}</button>)}
                        </div>
                      </>
                    ) : <div className="empty"><AlertTriangle size={25} /><h4>Unsupported design</h4><p>This prepared example illustrates abstention. Asymmetric drape falls outside the proposed knit-top template scope. The workflow would route it to a patternmaker.</p></div>}
                    <button className="text-button" type="button" onClick={() => openView('Verification')}>Inspect verification <ArrowRight size={17} /></button>
                  </>
                )}
                {view === 'Verification' && (
                  <>
                    <div className="canvas-header"><h3>Geometry review</h3><span className="chip">Illustrative report</span></div>
                    {pieces ? (
                      <>
                        <p className={flagged ? 'message warning' : 'message positive'}>
                          {flagged ? <AlertTriangle size={17} /> : <ClipboardCheck size={17} />}
                          {flagged ? 'Review required. Finished chest misses the example tolerance.' : 'Example checks passed. Patternmaker review is the next step.'}
                        </p>
                        <table className="check-table">
                          <caption className="sr-only">Prepared geometric verification results</caption>
                          <thead><tr><th scope="col">Check</th><th scope="col">Illustrative result</th></tr></thead>
                          <tbody>
                            <tr><th scope="row">Contour closure</th><td>4 of 4 closed</td></tr>
                            <tr><th scope="row">Paired side seams</th><td>Within example tolerance</td></tr>
                            <tr><th scope="row">Finished chest</th><td>{flagged ? '106 cm vs 104 cm target (±1 cm)' : example.measurements['Finished chest'] + ' · matches target'}</td></tr>
                            <tr><th scope="row">Grainline and notches</th><td>Present in example report</td></tr>
                          </tbody>
                        </table>
                      </>
                    ) : <div className="empty"><AlertTriangle size={25} /><h4>Verification skipped</h4><p>The example has no pattern pieces to verify. It illustrates manual review for out-of-scope construction.</p></div>}
                    <button className="text-button" type="button" onClick={() => openView('Optional nesting')}>See optional nesting <ArrowRight size={17} /></button>
                  </>
                )}
                {view === 'Optional nesting' && (
                  <>
                    <div className="canvas-header"><h3>Fabric marker preview</h3><span className="chip">Optional · illustrative</span></div>
                    {layoutAvailable && pieces ? (
                      <>
                        <div className="board"><PatternBoard kind={example.sketch} labels={pieces} marker /></div>
                        <table className="check-table">
                          <caption className="comparison-caption">Fictional comparison for one fixed cut order</caption>
                          <thead><tr><th scope="col">Metric</th><th scope="col">Reference</th><th scope="col">Example marker</th></tr></thead>
                          <tbody><tr><th scope="row">Material utilization</th><td>72%</td><td>80%</td></tr><tr><th scope="row">Fabric cost</th><td>৳250</td><td>৳225</td></tr></tbody>
                        </table>
                        <p className="table-note">These prepared values illustrate the comparison format. They represent no measured savings.</p>
                      </>
                    ) : <div className="empty"><LayoutGrid size={25} /><h4>Marker preview unavailable</h4><p>The optional step requires an accepted pattern example. Choose the crew-neck or long-sleeve tee to view it.</p></div>}
                    <button className="text-button" type="button" onClick={() => openView('Planned exports')}>See planned exports <ArrowRight size={17} /></button>
                  </>
                )}
                {view === 'Planned exports' && (
                  <>
                    <div className="canvas-header"><h3>Export formats</h3><span className="chip">Planned · no downloads</span></div>
                    <div className="export-list">
                      <div><FileText size={22} /><div><strong>DXF</strong><p>Pattern transfer to a compatible apparel CAD workflow.</p></div></div>
                      <div><FileText size={22} /><div><strong>SVG</strong><p>Editable vector inspection and annotation.</p></div></div>
                      <div><FileText size={22} /><div><strong>Printable PDF</strong><p>Tiled pages with a calibration square for scale review.</p></div></div>
                    </div>
                    {(!layoutAvailable) && <p className="message warning"><AlertTriangle size={17} /> This example would remain on hold pending patternmaker review.</p>}
                    <button className="text-button" type="button" onClick={() => openView('Pattern pieces')}>Return to pattern canvas <ArrowRight size={17} /></button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
