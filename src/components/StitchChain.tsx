import { useEffect, useRef, useState } from 'react'
import { chestHold, st014 } from '../content/prepared'

/**
 * Finale: the thread that opened a stitch on the first screen closes here. Each knot is a decision the
 * earlier acts made visible, in the order the proposed workflow requires: a HOLD is cleared only after the
 * corrected, exported file passes the independent recheck. Prepared illustration: no hash is computed,
 * nothing is signed and no check runs on this site.
 */
const decisions = [
  { name: 'Specification confirmed', text: 'A person confirms each value in the record against the buyer’s revision B, with its source page.' },
  { name: 'Ambiguity resolved', text: `“${st014.ambiguousComment}” is not guessed. A person records what the buyer meant.` },
  { name: 'HOLD raised', text: `The verifier re-reads the exported file: chest ${st014.exportChest} mm against ${st014.chest.target} ± ${st014.chest.tol}. That is ${chestHold.aboveUpperLimit} mm beyond ${chestHold.upperLimit}, so release is blocked.`, hold: true },
  { name: 'Correction reviewed and rechecked', text: `A person reviews the correction. The verifier re-reads the corrected exported file, not the internal model: ${st014.chest.target} mm, inside ${st014.chest.target - st014.chest.tol}–${chestHold.upperLimit}.` },
  { name: 'HOLD cleared, approval bound', text: 'Only now does the HOLD clear. The approval names the exact file it covers, by its fingerprint.' },
] as const

const gates = [
  ['Digital checks', 'Passed on the corrected file', 'prepared example'],
  ['Patternmaker review', 'Released for review', 'not yet approved'],
  ['Physical sew-out', 'Planned', 'sew a sample, measure it'],
  ['Production approval', 'Not given', 'only the factory gives it'],
] as const

export function StitchChain() {
  const ref = useRef<HTMLDivElement>(null)
  const [closed, setClosed] = useState(() => typeof window === 'undefined' || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const el = ref.current
    if (!el || closed) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && (entry.intersectionRatio > .45 || entry.boundingClientRect.top < window.innerHeight * .45)) { setClosed(true); io.disconnect() }
    }, { threshold: [.2, .45, .7] })
    io.observe(el)
    return () => io.disconnect()
  }, [closed])
  return <div className="chain" ref={ref} data-closed={closed}>
    <header className="chain-head">
      <p className="press-kicker">The thread closes · Confirmed Garment Record</p>
      <h3>Five decisions. One record. One exact file.</h3>
      <p>A <b>Confirmed Garment Record (CGR)</b> is one record per garment style. Every value in it was confirmed by a named person and links back to the page it came from. All six modules read from it, and every approval points at the exact file it covers.</p>
    </header>
    <div className="chain-row">
      <ol className="chain-steps" aria-label="The decisions on this garment, in order">
        {decisions.map((d, k) => <li key={d.name} data-step={k + 1} data-hold={'hold' in d ? 'true' : undefined} style={{ '--k': k } as React.CSSProperties}>
          <span className="chain-knot" aria-hidden="true">{k + 1}</span>
          <b><span className="sr-only">Step {k + 1}: </span>{d.name}</b>
          <span className="chain-text">{d.text}</span>
          {'hold' in d && <span className="chain-chip">HOLD · +{chestHold.aboveUpperLimit} mm beyond {chestHold.upperLimit}</span>}
          {k === 4 && <span className="chain-chip chain-chip-ok">Cleared after recheck</span>}
        </li>)}
      </ol>
      <figure className="chain-seal" aria-label={`Record seal for ${st014.id}, revision B. Illustrative.`}>
        <svg viewBox="0 0 132 132" aria-hidden="true">
          <circle cx="66" cy="66" r="62" className="chain-seal-out" />
          <circle cx="66" cy="66" r="53" className="chain-seal-in" />
          <text x="66" y="62" textAnchor="middle" className="chain-seal-big">CGR</text>
          <text x="66" y="82" textAnchor="middle" className="chain-seal-sm">{st014.id}</text>
          <text x="66" y="97" textAnchor="middle" className="chain-seal-sm">REV B</text>
        </svg>
        <figcaption>Illustrative seal</figcaption>
      </figure>
    </div>
    <div className="chain-foot">
      <dl className="chain-id">
        <div><dt>Record</dt><dd>{st014.id} · rev B</dd><dd className="chain-id-note">Style {st014.id}, buyer revision B: the confirmed version every module reads.</dd></div>
        <div><dt>File fingerprint</dt><dd>9f3a…c1</dd><dd className="chain-id-note">A short code worked out from the file’s exact contents. Change one value and the code changes, so an approval cannot quietly move to a different file. Illustrative: no code is computed and nothing is signed on this site.</dd></div>
      </dl>
      <div className="chain-gates">
        <p className="chain-gates-title">Four gates, not one. A digital pass is not proof of fit.</p>
        <ol>{gates.map(([gate, state, note], k) => <li key={gate} data-gate={k}><b>{gate}</b><span>{state}</span><i>{note}</i></li>)}</ol>
      </div>
    </div>
  </div>
}
