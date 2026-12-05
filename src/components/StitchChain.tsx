import { useEffect, useRef, useState } from 'react'
import { st014 } from '../content/prepared'

const decisions = [
  ['Field confirmed', 'A person confirms each value in the record.'],
  ['Ambiguity resolved', 'A person decides what the buyer meant.'],
  ['HOLD raised, then cleared', 'The check stops; a person reviews the correction.'],
  ['Correction re-read', 'The corrected file is read again by an independent check.'],
  ['Approval bound to the file', 'The approval names the exact file it covers.'],
] as const

const N = 40
const GAP = [18, 19, 20, 21, 22]
const sx = (i: number) => 40 + i * (920 / (N - 1))

/**
 * The thread that opened a stitch on the first screen closes here. Each knot is a decision the earlier acts made visible.
 * This is a prepared illustration of the proposed workflow: no hash is computed and nothing is signed.
 */
export function StitchChain() {
  const ref = useRef<HTMLDivElement>(null)
  const [closed, setClosed] = useState(() => typeof window === 'undefined' || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const el = ref.current
    if (!el || closed) return
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting && entry.intersectionRatio > .55) { setClosed(true); io.disconnect() } }, { threshold: [.55, 1] })
    io.observe(el)
    return () => io.disconnect()
  }, [closed])
  return <div className="chain" ref={ref} data-closed={closed}>
    <svg viewBox="0 0 1000 150" role="img" aria-label="A copper stitch with five knots, one per decision. A gap of five stitches closes at the end and a record seal appears. Prepared illustration.">
      <path d="M40 60H960" className="chain-line" />
      {Array.from({ length: N }, (_, i) => {
        const gap = GAP.includes(i)
        return <path key={i} d={`M${sx(i) - 7} 60h14`} className={gap ? 'chain-stitch chain-gap' : 'chain-stitch'} style={gap ? { transitionDelay: (GAP.indexOf(i) * .11 + .25) + 's' } : undefined} />
      })}
      {[2, 9, 16, 26, 36].map((i, k) => <g key={i}>
        <circle cx={sx(i)} cy="60" r="9" className="chain-knot" />
        <text x={sx(i)} y="65" textAnchor="middle" className="chain-n">{k + 1}</text>
      </g>)}
      <g className="chain-seal" transform={`translate(${(sx(18) + sx(22)) / 2} 60)`}>
        <circle r="32" /><circle r="26" className="chain-seal-in" />
        <text y="-3" textAnchor="middle">CGR</text>
        <text y="12" textAnchor="middle" className="chain-seal-sm">{st014.id} · rev B</text>
      </g>
    </svg>
    <ol>{decisions.map(([name, text], k) => <li key={name}><b>{k + 1}. {name}</b><span>{text}</span></li>)}</ol>
    <p className="chain-hash">Record seal: hash 9f3a…c1 <i>(illustrative; no hash is computed and nothing is signed)</i></p>
  </div>
}
