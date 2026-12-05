import { useState } from 'react'
import { ArrowUpRight, CircleCheck, CircleHelp, OctagonAlert } from 'lucide-react'
import { chestReview, reviewCases } from '../examples'
import type { OpenStudio } from '../types'
import { FlatInk, PieceInk } from './PressDrawings'

const cases = [
  { id: 'mismatch', button: 'Width discrepancy', title: 'HOLD', reason: reviewCases.mismatch.reason, icon: OctagonAlert },
  { id: 'crew', button: 'Accepted digital review', title: 'DIGITAL REVIEW ACCEPTED', reason: 'Both views and required inputs are confirmed in this prepared case. Physical sampling and patternmaker sign-off are still required.', icon: CircleCheck },
  { id: 'missing', button: 'Missing back view', title: 'NEEDS REVIEW', reason: reviewCases.missing.reason + ' A front drawing cannot establish hidden back construction.', icon: CircleHelp },
] as const

function WidthRuler({ accepted }: { accepted: boolean }) {
  const ticks = ['510', '515', '520', '525', '530', '535']
  const exportWidth = accepted ? chestReview.target : chestReview.measured

  return <div className="width-ruler">
    <svg className="review-ruler" viewBox="0 0 580 112" role="img" aria-label={accepted ? 'Prepared width 520 millimeters, within the 515 to 525 millimeter tolerance interval.' : 'Prepared width 530 millimeters, 5 millimeters above the 515 to 525 millimeter tolerance interval.'}>
      <rect x="140" y="43" width="200" height="21" className="ruler-tolerance" />
      {!accepted && <path className="ruler-gap" d="M340 38h100m-100-5v10m100-10v10" pathLength="1" />}
      <path d="M40 54H540" className="plate-guide" />
      {ticks.map((tick, index) => <g key={tick} transform={'translate(' + (40 + index * 100) + ' 0)'}>
        <path d="M0 47v14" className="plate-guide" />
        <text x="0" y="88" textAnchor="middle" className="plate-label">{tick}</text>
      </g>)}
      <path d={accepted ? 'M240 28V68' : 'M440 28V68'} className="ruler-actual" />
      <text x={accepted ? 240 : 440} y="20" textAnchor="middle" className="plate-label ruler-reading">EXPORT</text>
      <text x="540" y="107" textAnchor="end" className="plate-label muted">MM</text>
    </svg>
    <div className="mobile-review-key" aria-hidden="true">
      <span>Allowed <strong>{chestReview.interval}</strong></span>
      <span>Export <strong>{exportWidth}</strong></span>
    </div>
  </div>
}

export function VerificationChamber({ onOpenStudio }: { onOpenStudio: OpenStudio }) {
  const [selected, setSelected] = useState(0)
  const review = cases[selected]
  const missing = review.id === 'missing'
  const accepted = review.id === 'crew'
  const Icon = review.icon

  return <section id="review-conditions" className="press-section inspection-section" aria-labelledby="verification-title">
    <div className="press-wrap">
      <header className="chapter-heading">
        <p className="press-kicker">The release gate</p>
        <h2 id="verification-title">A pattern is not ready<br />simply because it was <em>generated.</em></h2>
        <p>The proposed independent verifier would reread the export. A digital review and a sewn sample answer different questions.</p>
      </header>
      <div className="inspection-chamber" data-case={review.id}>
        <div className="plate-heading"><span>INSPECTION PLATE / CHEST WIDTH</span><span>PREPARED CASES</span></div>
        <div className="case-switch press-switch" role="group" aria-label="Choose a prepared verification case">
          {cases.map(({ id, button }, index) => <button type="button" key={id} aria-pressed={index === selected} onClick={() => setSelected(index)}>{button}</button>)}
        </div>
        <p className="sr-only" role="status">{review.title}. {review.reason}</p>
        <div className="inspection-grid" key={review.id}>
          <figure className="inspection-drawing">
            <svg viewBox="0 0 580 292" role="img" aria-label={missing ? 'Front technical flat supplied. Back view missing.' : 'Prepared front cutting piece with a horizontal measurement guide across the finished chest.'}>
              <path d="M32 33h516v223H32Zm0 110h516m-258-110v223" className="plate-guide" />
              {missing ? <g transform="translate(30 15) scale(.69)"><FlatInk /></g> : <g className="inspection-export" transform="translate(209 16) scale(.84)"><PieceInk piece="front" /></g>}
              {missing ? <g>
                <rect x="328" y="48" width="186" height="198" className="plate-placeholder" />
                <path d="m408 128 26 26m0-26-26 26" className="plate-accent" />
                <text x="420" y="186" textAnchor="middle" className="plate-label copper">BACK VIEW MISSING</text>
              </g> : <g className="inspection-measure">
                <rect className="inspection-aperture" x="216" y="125" width="149" height="48" />
                <path d="M220 116v66m141-66v66" className="inspection-target" />
                <path d={accepted ? 'M220 126v46m141-46v46m-141-23h141m-141 0 8-5m-8 5 8 5m133-5-8-5m8 5-8 5' : 'M213 126v46m155-46v46m-155-23h155m-155 0 8-5m-8 5 8 5m147-5-8-5m8 5-8 5'} className="ruler-actual" />
                {!accepted && <g className="inspection-overshoot">
                  <path d="M361 112v26m7-26v26M368 132h14" className="ruler-actual" />
                  <text x="388" y="120" className="plate-label ruler-reading">+5 MM</text>
                  <text x="388" y="136" className="plate-label muted overshoot-note">OVER UPPER LIMIT</text>
                </g>}
                <rect x="247" y="134" width="86" height="30" className="plate-label-backing" />
                <text x="290" y="154" textAnchor="middle" className="plate-label ruler-reading">{accepted ? chestReview.target : chestReview.measured}</text>
              </g>}
            </svg>
            {!missing && <WidthRuler accepted={accepted} />}
            <figcaption>{missing ? 'Front technical flat supplied. Back view missing.' : 'Finished chest width measured flat. Drawing is schematic.'}</figcaption>
          </figure>
          <div className="inspection-report">
            <p className="press-kicker">Prepared digital disposition</p>
            <h3><Icon aria-hidden="true" />{review.title}</h3>
            {review.id === 'mismatch' && <p className="hold-offset" aria-hidden="true"><strong>{chestReview.deviation}</strong><span>over target</span></p>}
            <p>{review.reason}</p>
            {missing ? <dl className="case-values">
              <div><dt>Front flat</dt><dd>Supplied</dd></div><div><dt>Back flat</dt><dd>Missing</dd></div>
            </dl> : <dl className="case-values">
              <div><dt>Target</dt><dd>{chestReview.target} {chestReview.tolerance}</dd></div>
              <div><dt>Tolerance interval</dt><dd>{chestReview.interval}</dd></div>
              <div><dt>Prepared export</dt><dd>{accepted ? chestReview.target : chestReview.measured}</dd></div>
              <div><dt>Deviation</dt><dd>{accepted ? '0 mm' : chestReview.deviation}</dd></div>
            </dl>}
            <a href="#prototype" className="press-link" onClick={(event) => {
              event.preventDefault()
              onOpenStudio(review.id, 'verification')
            }}>Inspect in Pattern Studio <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </div>
  </section>
}
