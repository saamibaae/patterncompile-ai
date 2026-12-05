import { pieceNumbers, Sketch } from './Illustrations'
import { reviewCases } from './examples'
import type { Example } from './examples'
import { joinNotes } from './studio/StudioCanvas'

const pieceSpecs = [
  { count: '1', grain: 'Lengthwise', allowance: '10 mm · hem 25 mm' },
  { count: '1', grain: 'Lengthwise', allowance: '10 mm · hem 25 mm' },
  { count: '2 mirrored', grain: 'Lengthwise', allowance: '10 mm · hem 20 mm' },
  { count: '1', grain: 'Crosswise', allowance: '7 mm' },
]

export function Inspector({ example, piece, view }: { example: Example; piece: number; view: 'pattern' | 'verification' | 'marker' | 'export' }) {
  const spec = pieceSpecs[piece]
  const held = example.outcome !== 'review'
  return (
    <aside className="properties-inspector" id="properties-inspector" aria-labelledby="properties-title">
      <h2 className="pane-heading" id="properties-title">Properties</h2>
      {view === 'pattern' && example.pieces && (
        <section className="property-section">
          <h3><span className="piece-id">{pieceNumbers[piece]}</span>{example.pieces[piece]}</h3>
          <dl className="property-table">
            <div><dt>Cut quantity</dt><dd>{spec.count}</dd></div>
            <div><dt>Grain direction</dt><dd>{spec.grain}</dd></div>
            <div><dt>Seam allowance</dt><dd>{spec.allowance}</dd></div>
          </dl>
        </section>
      )}
      {view === 'pattern' && example.pieces && (
        <section className="property-section" aria-labelledby="joins-heading">
          <h3 id="joins-heading"><span className="join-swatch" aria-hidden="true" />Joined seams</h3>
          <ul className="join-list">{joinNotes[piece].map((note) => <li key={note}>{note}</li>)}</ul>
        </section>
      )}
      <section className="property-section release-state" data-state={example.outcome} aria-labelledby="release-heading">
        <h3 id="release-heading">Release state</h3>
        <p className="release-chip">{example.outcome === 'abstain' ? reviewCases.missing.status : held ? 'HOLD · not released' : 'To patternmaker'}</p>
        <ol className="release-steps">
          <li data-done={example.outcome !== 'abstain'}>Inputs confirmed</li>
          <li data-done={example.outcome === 'review'} data-stop={example.outcome === 'discrepancy'}>Independent check</li>
          <li>Patternmaker approval</li>
          <li>Sew and measure</li>
        </ol>
        <p className="release-note">Prepared example. No check runs in this prototype.</p>
      </section>
      {view === 'verification' && (
        <section className="property-section"><h3>Review disposition</h3><p>{example.outcome === 'abstain' ? reviewCases.missing.status : held ? reviewCases.mismatch.status : 'Awaiting patternmaker review'}</p></section>
      )}
      {view === 'marker' && (
        <section className="property-section"><h3>Material scope</h3><p>{example.constraints}</p></section>
      )}
      {view === 'export' && (
        <section className="property-section"><h3>Handoff</h3><p>{held ? 'Held for patternmaker review.' : 'Proposed handoff after patternmaker review.'}</p></section>
      )}
      <section className="property-section" aria-labelledby="garment-spec-heading">
        <h3 id="garment-spec-heading">Garment specification</h3>
        <dl className="property-table">
          <div><dt>Garment category</dt><dd>{example.category}</dd></div>
          <div><dt>Sleeve</dt><dd>{example.sleeve}</dd></div>
          <div><dt>Neckline</dt><dd>{example.neckline}</dd></div>
          <div><dt>Fabric</dt><dd>{example.fabric}</dd></div>
          <div className="long-property"><dt>Fabric constraints</dt><dd>{example.constraints}</dd></div>
        </dl>
      </section>
      <section className="property-section" aria-labelledby="measurement-heading">
        <h3 id="measurement-heading">Measurement specification</h3>
        <dl className="property-table number-table">
          {Object.entries(example.measurements).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </section>
      <figure className="inspector-flat"><Sketch kind={example.sketch} /><figcaption>Illustrative source flat · AI-assisted</figcaption></figure>
    </aside>
  )
}
