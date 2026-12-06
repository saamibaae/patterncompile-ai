import { ArrowUpRight, RotateCcw } from 'lucide-react'
import type { OpenStudio } from '../types'
import { ComponentGallery } from './ComponentGallery'
import { EconomicsChapter } from './Economics'
import { EvidenceRegister, industryCaseUrl, tradeSourceUrl } from './EvidenceRegister'
import { SmallFlat } from './PressDrawings'
import { CutInk } from '../film/CutInk'
import { Sustainability } from './Sustainability'
import { VerificationChamber } from './VerificationChamber'
import { FiveLayers } from './FiveLayers'
import { FactoryStory } from './FactoryStory'
import { coexistence, landscape } from '../content/layers'

const reveal = (id: string) => window.dispatchEvent(new CustomEvent('ev-reveal', { detail: id }))

function Coexistence() {
  return <>
    <div className="coexist" id="competition">
      <p className="press-kicker">Coexistence, not replacement</p>
      <h3>Existing systems keep their authority.</h3>
      <p>PatternCompile-AI adds a focused engineering intelligence and verification layer around consequential decisions. It is not an ERP, PLM, CAD, MES or QMS.</p>
      <ol className="coexist-ring">
        {coexistence.map(({ system, keeps }) => <li key={system}><b>{system}</b><span>{keeps}</span></li>)}
        <li className="coexist-us"><b>PatternCompile-AI</b><span>Confirms the garment record, checks artifacts against it, and links later decisions back to the exact revision.</span></li>
      </ol>
    </div>
    <table className="landscape">
      <caption>Competitive landscape · what the evidence shows, not a checklist</caption>
      <thead><tr><th scope="col">Capability area</th><th scope="col">What established tools are documented to do</th><th scope="col">Evidence status</th><th scope="col">PatternCompile-AI (proposed)</th></tr></thead>
      <tbody>{landscape.map((r) => <tr key={r.area}>
        <th scope="row">{r.area}<small>Layer {'0' + r.layer}</small></th>
        <td>{r.incumbents} <span className="landscape-refs">{r.refs.map((id) => <button key={id} type="button" className="ev-inline" onClick={() => reveal(id)}>{id}</button>)}</span></td>
        <td><span data-s={r.status}>{r.status}</span></td>
        <td>{r.ours}</td>
      </tr>)}</tbody>
    </table>
    <p className="landscape-note">Not finding documentation for a capability does not mean a competitor lacks it. Vendor-reported figures are the vendor’s, never our projection. Our differentiation, a human-confirmed garment record connected to independent artifact verification, engineering-aware decisions, traceable outcomes and controlled improvement, is a thesis to test against a competent incumbent workflow.</p>
  </>
}

const sampleFlow = [
  ['Buyer flats and spec', 'Pair front and back drawings with the buyer’s finished measurements.'],
  ['Draft in CAD', 'The patternmaker interprets the spec and prepares the cutting pieces.'],
  ['Cut and sew', 'The sample room commits fabric and labor to a physical garment.'],
  ['Review and revise', 'A width discrepancy can send the sample back for correction.'],
]

function SampleRoomDrawing({ step }: { step: number }) {
  switch (step) {
    case 0:
      return <svg viewBox="0 0 144 104" aria-hidden="true">
        <path d="M6 8h58v88H6zM80 8h58v88H80zM12 78h26m-26 7h44m30-7h26m-26 7h44" className="plate-guide" />
        <path d="m13 38 10-9 7-2q5 9 10 0l7 2 10 9-6 8-6-4v20H25V42l-6 4Zm74 0 10-9 7-2q5 4 10 0l7 2 10 9-6 8-6-4v20H99V42l-6 4Z" className="plate-outline" />
      </svg>
    case 1:
      return <svg viewBox="-290 -20 580 745" aria-hidden="true"><CutInk piece="front" /></svg>
    case 2:
      return <svg viewBox="0 0 144 104" aria-hidden="true">
        <path d="M24 18h75c20 0 21 39 1 40H30m69-40c-20 0-20 40 1 40M24 18C4 18 4 57 24 57h6v29h89V36H99" className="plate-outline" />
        <ellipse cx="23" cy="38" rx="8" ry="11" className="plate-seam" />
        <path d="M47 70h57m-45-9v17m31-17v17" className="plate-accent" />
      </svg>
    default:
      return <><SmallFlat family="tee" /><svg viewBox="0 0 120 60" className="sample-inspection" aria-hidden="true"><path d="M7 17v25m107-25v25M7 30h107" className="plate-accent" /><circle cx="60" cy="30" r="11" className="plate-accent" /><path d="M60 25v6m0 4v1" className="plate-accent" /></svg></>
  }
}

function SampleRoom() {
  return <section id="how-it-works" className="press-section sample-section" aria-labelledby="sample-title">
    <span id="workflow" className="press-anchor" aria-hidden="true" />
    <div className="press-wrap">
      <header className="chapter-heading">
        <p className="press-kicker">The sample room</p>
        <h2 id="sample-title">Every avoidable<br /><em>recut has a cost.</em></h2>
        <p>When a specification or drafting error reaches the cutting table, the sample room can spend another round of fabric and expert time.</p>
      </header>
      <ol className="sample-strip">
        {sampleFlow.map(([title, description], index) => <li key={title}>
          <div className="sample-art">
            <span>0{index + 1}</span>
            <SampleRoomDrawing step={index} />
          </div>
          <h3>{title}</h3><p>{description}</p>
        </li>)}
      </ol>
      <div className="recut-loop">
        <svg className="recut-route" viewBox="0 0 800 24" preserveAspectRatio="none" aria-hidden="true"><path d="M792 2v6q0 10-10 10H18q-10 0-10-10V3m-5 6 5-6 5 6" pathLength="1" /></svg>
        <span><RotateCcw size={17} aria-hidden="true" /> Correction → recut → review</span>
      </div>
      <div className="sample-evidence">
        <div>
          <p className="press-kicker">Documented Bangladesh export order</p>
          <dl><div><dt>Order</dt><dd>73,890 pieces</dd></div><div><dt>Shipment</dt><dd>45-day extension</dd></div></dl>
          <p>An initial size-set sample was rejected for incorrect measurements. The shipment delay had multiple overlapping causes.</p>
          <a href={industryCaseUrl} className="press-link">Abir’s case study · 2020 <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
        <div className="sample-benchmark">
          <h3>The benchmark is competent CAD.</h3>
          <p>Track preventable specification and drafting errors separately from buyer design changes, fabric and material issues, sewing defects, and approval or communication delays.</p>
        </div>
      </div>
    </div>
  </section>
}

const exportGroups = [
  { group: 'Trousers', value: 12833.18, label: '12.83' },
  { group: 'T-shirts and knitted shirts', value: 8143.24, label: '8.14' },
  { group: 'Sweaters', value: 5160.53, label: '5.16' },
  { group: 'Shirts and blouses', value: 2833.03, label: '2.83' },
  { group: 'Underwear', value: 2076.68, label: '2.08' },
]
const apparelTotal = 38701.15
const groupTotal = exportGroups.reduce((total, { value }) => total + value, 0)
const groupShare = (groupTotal / apparelTotal * 100).toFixed(1)

function MarketChapter() {
  return <section id="market" className="press-section market-section" aria-labelledby="market-title">
    <div className="press-wrap">
      <header className="chapter-heading">
        <p className="press-kicker">Market and differentiation</p>
        <h2 id="market-title">Designed around<br /><em>Bangladesh’s export mix.</em></h2>
      </header>
      <figure className="trade-figure">
        <div className="trade-stat">
          <p className="press-kicker">FY2025–26 / apparel exports</p>
          <div className="trade-number">{groupShare}<span>%</span></div>
          <p>US$31.05B across these five categories out of US$38.70B in total apparel exports (US$31,046.66M of US$38,701.15M; the rounded bars add to 31.04). These are trade values. Software market sizing remains to be validated.</p>
        </div>
        <div className="trade-plot">
          <p className="press-kicker">Apparel group · US$ billions</p>
          <ul>{exportGroups.map(({ group, value, label }) => <li key={group}>
            <span>{group}</span><strong>${label}B</strong>
            <div className="trade-track" aria-hidden="true"><span style={{ width: (value / 14000 * 100) + '%' }} /></div>
          </li>)}</ul>
          <div className="trade-axis" aria-hidden="true"><span>0</span><span>7</span><span>14</span></div>
        </div>
        <figcaption><a className="press-link" href={tradeSourceUrl}>EPB trade data compiled by BGMEA <ArrowUpRight size={15} aria-hidden="true" /></a></figcaption>
      </figure>
      <dl className="expand-buyers market-tiers" aria-label="From export value to software revenue">
        <div><dt>Industry</dt><dd>US$38.70B of apparel exports, FY2025–26. Industrial importance, not a software market.</dd></div>
        <div><dt>Relevant categories</dt><dd>US$31.05B (80.2%) in the five garment groups the long-term vision covers.</dd></div>
        <div><dt>Purchasing organisations</dt><dd>Exporters and buying houses with sample rooms. Not yet counted from a source we have checked.</dd></div>
        <div><dt>Initial serviceable segment</dt><dd>Knitwear exporters with in-house sample rooms, starting with one knit tee.</dd></div>
        <div><dt>Software revenue</dt><dd>Not sized. Needs willingness-to-pay research; no TAM, SAM or SOM is claimed.</dd></div>
      </dl>
      <div className="comparison">
        <div><p className="press-kicker">Existing workflows</p><p><a href="https://www.lectra.com/en/fashion/products/gerber-accumark-fashion">Lectra</a> and <a href="https://optitex.com/">Optitex</a> cover established drafting, grading and markers. <a href="https://www.clo3d.com/">CLO</a> and <a href="https://browzwear.com/">Browzwear</a> support digital garment development and virtual sampling. <a href="https://fashioninsta.ai/how-to">fashionINSTA</a> describes an AI workflow using manufacturers’ own pattern libraries.</p></div>
        <div><p className="press-kicker">Hypothesis to test</p><h3>Fewer correction minutes at matched quality.</h3><p>Test whether paired flats, operator-confirmed specifications and an independent export gate reduce correction effort alongside the current CAD workflow.</p></div>
      </div>
      <Coexistence />
    </div>
  </section>
}

export function EditorialSections({ onOpenStudio }: { onOpenStudio: OpenStudio }) {
  return <>
    <VerificationChamber onOpenStudio={onOpenStudio} />
    <SampleRoom />
    <FiveLayers />
    <FactoryStory />
    <ComponentGallery />
    <MarketChapter />
    <EconomicsChapter />
    <EvidenceRegister />
    <Sustainability onOpenStudio={onOpenStudio} />
  </>
}
