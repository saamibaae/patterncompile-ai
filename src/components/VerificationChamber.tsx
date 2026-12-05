import { useEffect, useState } from 'react'
import { ArrowUpRight, CircleCheck, CircleHelp, OctagonAlert } from 'lucide-react'
import { chestReview, reviewCases } from '../examples'
import type { OpenStudio } from '../types'
import { Flat } from '../film/Flat'
import { st014 } from '../content/prepared'

const outcomes = [
  {
    id: 'mismatch', tone: 'hold', icon: OctagonAlert, status: 'HOLD', title: 'Out of tolerance',
    body: 'The exported geometry reads back wider than the confirmed specification. The pattern is held before any fabric is cut.',
    facts: [['Target', chestReview.target + ' ' + chestReview.tolerance], ['Prepared export', chestReview.measured], ['Beyond limit', '+' + chestReview.aboveLimit]],
    link: { href: '#review', label: 'See it in the walkthrough' },
  },
  {
    id: 'missing', tone: 'review', icon: CircleHelp, status: 'NEEDS REVIEW', title: 'Back view missing',
    body: reviewCases.missing.reason + ' A front drawing cannot establish hidden back construction, so nothing is guessed.',
    facts: [['Front flat', 'Supplied'], ['Back flat', 'Not supplied'], ['Unknown', 'Back neck depth, back seams, back hem']],
    link: null,
  },
  {
    id: 'crew', tone: 'ready', icon: CircleCheck, status: 'TO PATTERNMAKER', title: 'Digital checks pass',
    body: 'Both views and required inputs are confirmed in this prepared case. A digital pass is not physical proof.',
    facts: [['Next', 'Patternmaker approval'], ['Then', 'Sew, measure, record'], ['Claim', 'None until measured']],
    link: null,
  },
] as const

function GateDiagram({ active }: { active: number }) {
  const exits = [180, 300, 420]
  return <svg className="gate-diagram" viewBox="0 0 1200 520" role="img"
    aria-label="Prepared inputs, a front flat, a back flat and a confirmed specification, pass through an independent check with three exits: hold, needs review, and to the patternmaker.">
    <defs>
      <pattern id="gate-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" className="gate-grid" /></pattern>
    </defs>
    <rect width="1200" height="520" fill="url(#gate-grid)" />
    <g transform="translate(150 56) scale(.25)" className="gate-flat"><Flat /></g>
    <text x="150" y="256" textAnchor="middle" className="gate-lbl">FRONT FLAT</text>
    <g transform="translate(150 290) scale(.25)" className={'gate-flat' + (active === 1 ? ' is-missing' : '')}><Flat back /></g>
    {active === 1 && <text x="150" y="380" textAnchor="middle" className="gate-missing">?</text>}
    <text x="150" y="490" textAnchor="middle" className={'gate-lbl' + (active === 1 ? ' gate-lbl-alert' : '')}>{active === 1 ? 'BACK FLAT · NOT SUPPLIED' : 'BACK FLAT'}</text>
    <g transform="translate(300 214)" className="gate-spec">
      <rect width="170" height="96" rx="2" />
      <text x="14" y="26" className="gate-lbl">CONFIRMED SPEC</text>
      <text x="14" y="50" className="gate-val">Chest 520 ± 5</text>
      <text x="14" y="70" className="gate-val">Length {st014.body.revB}</text>
      <text x="14" y="88" className="gate-val">Sleeve {st014.sleeve.revB}</text>
    </g>
    <path d="M262 146H282V262H300M262 376H282V262M470 262H560" className={'gate-flow' + (active === 1 ? ' is-broken' : '')} />
    <g transform="translate(560 182)" className="gate-check">
      <rect width="230" height="160" rx="3" />
      <text x="115" y="36" textAnchor="middle" className="gate-lbl">INDEPENDENT CHECK</text>
      <text x="115" y="66" textAnchor="middle" className="gate-small">reads the exported file back</text>
      <path d="M30 92H200M30 112H170M30 132H186" className="gate-rows" />
      <text x="115" y="152" textAnchor="middle" className="gate-small">proposed · not running here</text>
    </g>
    {exits.map((y, index) => {
      const o = outcomes[index]
      return <g key={o.id} className={'gate-exit gate-' + o.tone + (index === active ? ' is-active' : '')}>
        <path d={'M790 262C860 262 860 ' + y + ' 930 ' + y + 'H960'} className="gate-path" />
        <rect x="960" y={y - 26} width="210" height="52" rx="2" />
        <text x="980" y={y + 6} className="gate-status">{o.status}</text>
      </g>
    })}
  </svg>
}

function GateDiagramTall({ active }: { active: number }) {
  const boxes = [[14, 'HOLD'], [206, 'REVIEW'], [398, 'PATTERNMAKER']] as const
  return <svg className="gate-diagram gate-diagram-tall" viewBox="0 0 600 820" role="img"
    aria-label="Prepared inputs, a front flat, a back flat and a confirmed specification, pass through an independent check with three exits: hold, needs review, and to the patternmaker.">
    <rect width="600" height="820" fill="url(#gate-grid-t)" />
    <defs><pattern id="gate-grid-t" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" className="gate-grid" /></pattern></defs>
    <g transform="translate(150 24) scale(.3)" className="gate-flat"><Flat /></g>
    <text x="150" y="262" textAnchor="middle" className="gate-lbl gate-lbl-t">FRONT FLAT</text>
    <g transform="translate(450 24) scale(.3)" className={'gate-flat' + (active === 1 ? ' is-missing' : '')}><Flat back /></g>
    {active === 1 && <text x="450" y="150" textAnchor="middle" className="gate-missing">?</text>}
    <text x="450" y="262" textAnchor="middle" className={'gate-lbl gate-lbl-t' + (active === 1 ? ' gate-lbl-alert' : '')}>{active === 1 ? 'BACK · MISSING' : 'BACK FLAT'}</text>
    <path d="M150 280V300H300V322M450 280V300H300" className={'gate-flow' + (active === 1 ? ' is-broken' : '')} />
    <g transform="translate(170 322)" className="gate-spec">
      <rect width="260" height="96" rx="2" />
      <text x="18" y="32" className="gate-lbl gate-lbl-t">CONFIRMED SPEC</text>
      <text x="18" y="70" className="gate-val gate-val-t">Chest 520 ± 5 · {st014.body.revB} · {st014.sleeve.revB}</text>
    </g>
    <path d="M300 418V454" className="gate-flow" />
    <g transform="translate(130 454)" className="gate-check">
      <rect width="340" height="128" rx="3" />
      <text x="170" y="42" textAnchor="middle" className="gate-lbl gate-lbl-t">INDEPENDENT CHECK</text>
      <text x="170" y="76" textAnchor="middle" className="gate-small gate-small-t">reads the exported file back</text>
      <text x="170" y="108" textAnchor="middle" className="gate-small gate-small-t">proposed · not running here</text>
    </g>
    {boxes.map(([x, label], index) => {
      const o = outcomes[index]
      const cx = x + 94
      return <g key={o.id} className={'gate-exit gate-' + o.tone + (index === active ? ' is-active' : '')}>
        <path d={'M300 582C300 640 ' + cx + ' 640 ' + cx + ' 704'} className="gate-path" />
        <rect x={x} y="704" width="188" height="66" rx="2" />
        <text x={cx} y="745" textAnchor="middle" className="gate-status gate-status-t">{label}</text>
      </g>
    })}
  </svg>
}

export function VerificationChamber({ onOpenStudio }: { onOpenStudio: OpenStudio }) {
  const [active, setActive] = useState(1)
  const [tall, setTall] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 56rem)').matches)
  useEffect(() => {
    const media = window.matchMedia('(max-width: 56rem)')
    const update = () => setTall(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  return <section id="review-conditions" className="press-section gate-section" aria-labelledby="gate-title">
    <div className="press-wrap">
      <header className="chapter-heading">
        <p className="press-kicker">The release gate</p>
        <h2 id="gate-title">Three ways a pattern<br /><em>leaves the gate.</em></h2>
        <p>The walkthrough showed one held pattern. The proposed gate has two other exits, and a missing drawing is treated as a reason to stop, not something to fill in.</p>
      </header>
      <div className="gate-plate">
        <div className="plate-heading"><span>RELEASE GATE / PREPARED CASES</span><span>NOT GENERATED</span></div>
        {tall ? <GateDiagramTall active={active} /> : <GateDiagram active={active} />}
      </div>
      <div className="gate-cases" role="group" aria-label="Prepared gate outcomes">
        {outcomes.map((o, index) => {
          const Icon = o.icon
          return <article key={o.id} className={'gate-case gate-' + o.tone} data-active={index === active}
            onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)}>
            <button type="button" className="gate-case-head" aria-pressed={index === active} onClick={() => setActive(index)}>
              <Icon size={18} aria-hidden="true" /><span>{o.status}</span>
            </button>
            <h3>{o.title}</h3>
            <p>{o.body}</p>
            <dl>{o.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <div className="gate-links">
              {o.link && <a className="press-link" href={o.link.href}>{o.link.label}</a>}
              <a className="press-link" href="#prototype" onClick={(event) => { event.preventDefault(); onOpenStudio(o.id, 'verification') }}>
                Open in Pattern Studio <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </article>
        })}
      </div>
    </div>
  </section>
}
