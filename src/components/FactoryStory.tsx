import { useState } from 'react'
import { layers, story } from '../content/layers'
import type { Mark } from '../content/layers'
import { chestHold, st014 } from '../content/prepared'

/*
 * One prepared ST-014 story across the five layers. Finite, pre-authored states: a tab per act.
 * Sequencing is part of the truth: no outcome appears before its source event, and nothing is
 * approved before the gate that would allow it.
 */

const markName: Record<Mark, string> = { hold: 'Hold', reject: 'Rejected', pending: 'Open', clear: 'Cleared', note: 'Recorded', approve: 'Approved' }

function ActArt({ act }: { act: number }) {
  const { target, tol } = st014.chest
  switch (act) {
    case 0: {
      // Tolerance band on a half-chest scale 505–535 mm: 1 mm = 10 px.
      const x = (mm: number) => 20 + (mm - 505) * 10
      return <svg viewBox="0 0 340 130" aria-hidden="true">
        <path d={`M${x(505)} 70H${x(535)}`} className="st-axis" />
        {[505, 510, 515, 520, 525, 530, 535].map((mm) => <g key={mm}><path d={`M${x(mm)} 64v12`} className="st-axis" /><text x={x(mm)} y="94" textAnchor="middle" className="st-t">{mm}</text></g>)}
        <rect x={x(target - tol)} y="56" width={tol * 20} height="28" className="st-band" />
        <text x={x(target)} y="50" textAnchor="middle" className="st-t">accept {target - tol}–{target + tol}</text>
        <path d={`M${x(st014.exportChest)} 40v42`} className="st-hot" /><text x={x(st014.exportChest) + 6} y="32" textAnchor="end" className="st-t st-t-hot">export {st014.exportChest} · +{chestHold.aboveUpperLimit} over</text>
        <path d={`M${x(target)} 62v16`} className="st-ok" /><text x={x(target)} y="118" textAnchor="middle" className="st-t">corrected {target}, then rechecked</text>
      </svg>
    }
    case 1:
      return <svg viewBox="0 0 340 130" aria-hidden="true">
        <text x="10" y="18" className="st-t">A · roll width respected, all pieces on grain</text>
        <rect x="10" y="24" width="300" height="34" className="st-roll" />
        {[14, 74, 134].map((x) => <rect key={x} x={x} y="28" width="56" height="26" className="st-piece" />)}
        <rect x="194" y="28" width="26" height="26" className="st-piece" /><rect x="224" y="28" width="26" height="26" className="st-piece" />
        <path d="M30 41h24m-4-3 4 3-4 3M197 41h20m-4-3 4 3-4 3" className="st-grain" />
        <text x="10" y="82" className="st-t st-t-hot">B · shorter, but a sleeve turned 90° off grain</text>
        <rect x="10" y="88" width="300" height="34" className="st-roll" />
        {[14, 74, 134].map((x) => <rect key={x} x={x} y="92" width="56" height="26" className="st-piece" />)}
        <rect x="194" y="92" width="26" height="26" className="st-piece st-piece-bad" />
        <path d="M207 97v16m-3-4 3 4 3-4" className="st-hot" /><path d="M262 92l26 26m0-26-26 26" className="st-hot" />
      </svg>
    case 2:
      return <svg viewBox="0 0 340 130" aria-hidden="true">
        <path d="M14 20h170l26 22v70H14z" className="st-roll" />
        <rect x="30" y="36" width="88" height="60" className="st-piece" strokeDasharray="5 4" />
        <path d="M150 38v56m-4-50 4-6 4 6" className="st-grain" />
        <text x="30" y="124" className="st-t">remnant · candidate piece · grain</text>
        <circle cx="262" cy="50" r="26" className="st-roll" /><circle cx="262" cy="50" r="18" className="st-roll" />
        <circle cx="278" cy="36" r="6" className="st-hot" />
        <text x="232" y="100" className="st-t">neckband event</text><text x="232" y="114" className="st-t st-t-hot">cause: open</text>
      </svg>
    case 3:
      return <svg viewBox="0 0 340 130" aria-hidden="true">
        <rect x="14" y="16" width="62" height="96" className="st-roll" /><path d="M14 30h62M14 44h62M14 58h62M14 72h62M14 86h62M14 100h62" className="st-knit" />
        {[['Composition', true], ['Weight (GSM)', true], ['Width', true], ['Shrinkage', false], ['Stretch / recovery', false]].map(([n, ok], i) => <g key={String(n)}>
          <text x="96" y={28 + i * 18} className={'st-t' + (ok ? '' : ' st-t-hot')}>{ok ? '✓' : '?'} {n}{ok ? '' : ' · no test on file'}</text></g>)}
        <path d="M300 18v94" className="st-gate" /><text x="292" y="122" textAnchor="end" className="st-t st-t-hot">gate closed</text>
      </svg>
    default:
      return <svg viewBox="0 0 340 130" aria-hidden="true">
        {['Propose', 'Evaluate', 'Approve', 'Apply'].map((n, i) => <g key={n}>
          <rect x={10 + i * 82} y="40" width="70" height="34" className={i === 2 ? 'st-piece st-piece-ok' : 'st-piece'} />
          <text x={45 + i * 82} y="62" textAnchor="middle" className="st-t">{n}</text>
          {i < 3 && <path d={`M${80 + i * 82} 57h12m-4-3 4 3-4 3`} className="st-grain" />}
        </g>)}
        <path d="M301 74v28H45V78m-4 5 4-5 4 5" className="st-ok" />
        <text x="172" y="118" textAnchor="middle" className="st-t">rule v1 · one family · one site · expires</text>
        <text x="172" y="26" textAnchor="middle" className="st-t">a person approves before anything applies</text>
      </svg>
  }
}

export function FactoryStory() {
  const [act, setAct] = useState(0)
  const A = story[act]
  return <section id="lifecycle" className="press-section story-section" aria-labelledby="story-title">
    <div className="press-wrap">
      <header className="chapter-heading">
        <p className="press-kicker">One garment through five layers</p>
        <h2 id="story-title">The same tee,<br /><em>from spec to improvement.</em></h2>
        <p>ST-014 follows one illustrative path from a buyer revision to a factory rule. Each step uses what the previous step confirmed. This is a prepared illustration with fictional records: no real order, factory or outcome is shown.</p>
      </header>
      <div className="st-chain" role="tablist" aria-label="Acts of the prepared story">
        {story.map((s, i) => <button key={s.title} role="tab" id={'st-tab-' + i} aria-controls="st-panel" aria-selected={i === act} tabIndex={i === act ? 0 : -1} data-done={i < act} onClick={() => setAct(i)}
          onKeyDown={(e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); const n = (act + (e.key === 'ArrowRight' ? 1 : story.length - 1)) % story.length; setAct(n); document.getElementById('st-tab-' + n)?.focus() } }}>
          <span>Act {i + 1} · Layer {'0' + s.layer}</span><b>{s.title}</b>
        </button>)}
      </div>
      <div className="st-panel" id="st-panel" role="tabpanel" aria-labelledby={'st-tab-' + act} key={act}>
        <div className="st-art">
          <p className="st-flag">Prepared illustration · {layers[A.layer - 1].name}</p>
          <ActArt act={act} />
          <p className="st-summary">{A.summary}</p>
        </div>
        <ol className="st-events">
          {A.events.map((e, i) => <li key={e.t} style={{ '--i': i } as React.CSSProperties} data-mark={e.mark}>
            <span className="st-time">{e.t}</span>
            <p>{e.what}</p>
            <span className="st-mark" data-mark={e.mark}>{e.tag}<span className="sr-only"> ({markName[e.mark]})</span></span>
          </li>)}
          <li className="st-gate-line"><b>Gate</b> {A.gate}</li>
        </ol>
      </div>
      <div className="st-nav">
        <button type="button" className="press-link" disabled={act === 0} onClick={() => setAct(act - 1)}>← Previous act</button>
        <button type="button" className="press-link" disabled={act === story.length - 1} onClick={() => setAct(act + 1)}>Next act →</button>
      </div>
    </div>
  </section>
}
