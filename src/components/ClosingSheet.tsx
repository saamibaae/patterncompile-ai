import { useEffect, useId, useRef, useState } from 'react'
import { CutInk } from '../film/CutInk'
import { Flat } from '../film/Flat'

/**
 * Closing plate: the film's last frame, restated. The tee as a technical flat,
 * its five cut pieces around it, the 520 mm chest guide and the release state.
 * Everything is drawn from the shared millimetre geometry. Prepared, not measured.
 */
export function ClosingSheet() {
  const id = useId()
  const s = .48 // flat: mm to plate units
  const chestY = 100 + 300 * s
  // The plate assembles once, when it comes into view: the cut pieces start laid over the
  // tee at its scale, then step out to the margin as the finished flat appears.
  const ref = useRef<SVGSVGElement>(null)
  const [state, setState] = useState<'cut' | 'sewn'>('sewn')
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight * .8) return
    setState('cut')
    // Wait until most of the plate is on screen (or its top has passed the upper third, for
    // plates taller than the window), so the reader actually sees the pieces step out.
    const io = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= .75 || (entry.isIntersecting && entry.boundingClientRect.top < window.innerHeight * .3)) { setState('sewn'); io.disconnect() }
    }, { threshold: [.25, .5, .75, 1] })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  /** CSS transform that carries a piece from its margin position to its place on the tee. */
  const lay = (orbit: [number, number], scale: number, target: [number, number]) => {
    const k = s / scale
    return { '--lay': 'translate(' + (target[0] - k * orbit[0]) + 'px, ' + (target[1] - k * orbit[1]) + 'px) scale(' + k + ')' } as React.CSSProperties
  }
  return <svg ref={ref} data-state={state} className="proof-art" viewBox="0 0 690 565" role="img" aria-label="Closing plate: the crew-neck tee as a technical flat, its five cut pieces, a 520 millimetre chest guide, and the prepared release state: release to patternmaker, open." focusable="false">
    <defs>
      <pattern id={id + '-grid'} width="22" height="22" patternUnits="userSpaceOnUse">
        <path d="M22 0H0V22M9 11h4m-2-2v4" fill="none" stroke="#799487" strokeOpacity=".22" />
      </pattern>
      <pattern id={id + '-selvedge'} width="6" height="6" patternUnits="userSpaceOnUse">
        <path d="M-1 1 1-1M0 6l6-6m-1 7 2-2" fill="none" stroke="#97b6a3" strokeOpacity=".32" />
      </pattern>
      <radialGradient id={id + '-field'} cx=".5" cy=".45" r=".6">
        <stop stopColor="#26402f" /><stop offset=".7" stopColor="#18291f" /><stop offset="1" stopColor="#132119" />
      </radialGradient>
    </defs>
    <rect className="proof-frame" x="10" y="12" width="670" height="540" rx="5" fill={'url(#' + id + '-field)'} />
    <path d="M31 37H659V527H31Z" fill={'url(#' + id + '-grid)'} />
    <path d="M31 485H659V513H31Z" fill={'url(#' + id + '-selvedge)'} />
    <path className="proof-corners" d="M34 67V36h31m560 0h31v31M34 496v31h31m560 0h31v-31M31 485h628m-628 28h628" />

    <g className="proof-orbit-pieces">
      <g style={lay([592, 90], .14, [345, 100])}><g transform="translate(592 90) scale(.14)"><CutInk piece="back" /></g></g>
      <g style={lay([98, 90], .14, [345, 100])}><g transform="translate(98 90) scale(.14)"><CutInk piece="front" /></g></g>
      <g style={lay([98, 330], .18, [182, 126])}><g transform="translate(98 330) scale(.18)"><CutInk piece="sleeve" /></g></g>
      <g style={lay([592, 330], .18, [508, 126])}><g transform="translate(592 330) scale(-.18 .18)"><CutInk piece="sleeve" /></g></g>
      <g style={lay([345, 456], .26, [345, 106])}><g transform="translate(345 456) scale(.26)"><CutInk piece="band" /></g></g>
    </g>

    <g className="proof-material" transform={'translate(345 100) scale(' + s + ')'}>
      <Flat className="closing-flat" />
    </g>

    <g className="proof-metrology">
      <path className="hero-caliper" d={'M' + (345 - 260 * s) + ' ' + (chestY - 22) + 'v44M' + (345 + 260 * s) + ' ' + (chestY - 22) + 'v44M' + (345 - 260 * s) + ' ' + chestY + 'H' + (345 + 260 * s)} pathLength="1" />
      <g className="closing-chest">
        <rect x="312" y={chestY - 12} width="66" height="24" rx="2" />
        <text className="hero-technical-label" x="345" y={chestY + 5} textAnchor="middle">520 MM</text>
      </g>
    </g>

    {/* Echo of the film's release gate: the same chip, now open, once the corrected tee is sewn. */}
    <g transform="translate(446 416)">
      <g className="closing-stamp">
        <rect width="196" height="50" rx="2" />
        <text x="12" y="19">RELEASE · TO PATTERNMAKER</text>
        <g className="closing-stamp-lock" transform="translate(12 27) scale(1.05)">
          <rect x="3" y="7" width="10" height="7.5" rx="1" />
          <path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2" transform="translate(3.5 -2.5) rotate(14 11.5 7)" />
        </g>
        <text x="34" y="42" className="closing-stamp-v">Open</text>
      </g>
    </g>

    <text className="proof-legend" x="49" y="58">JERSEY + RIB · 5 CUTS</text>
    <text className="proof-legend" x="641" y="58" textAnchor="end">PREPARED, NOT MEASURED</text>
    <text className="proof-legend" x="49" y="505">GRAIN DIRECTION</text>
    <path className="proof-corners" d="M201 499h425l-7-4m7 4-7 4" />
  </svg>
}
