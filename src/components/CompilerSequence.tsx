import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import type { StudioView } from '../Workspace'
import { FlatInk, PieceInk } from './PressDrawings'
import type { Piece } from './PressDrawings'
import { studioPieces } from './garmentAssets'

export type OpenStudio = (exampleId: string, view: StudioView) => void

const stages = [
  { at: 0, seek: 0, label: 'Inputs', notes: ['Front + back flats', 'Jersey + rib'], heading: 'Start with both views.', copy: 'Paired technical flats show visible construction. Buyer-defined points of measure and the material profile supply information a drawing cannot establish.' },
  { at: .12, seek: .21, label: 'AI proposal', notes: ['Torso', 'Set-in sleeves', 'Neck + hem'], heading: 'Read the visible cues.', copy: 'The proposed model would suggest the torso, set-in sleeves, rib neck opening and hem. The highlights are prepared illustrations.' },
  { at: .27, seek: .33, label: 'Confirmation', notes: ['520 mm finished chest', 'Operator confirmation'], heading: 'The operator confirms.', copy: 'Confirm the reference block, construction, finished chest width and measured jersey and rib. Missing or conflicting information goes to review.' },
  { at: .40, seek: .64, label: 'Construction', notes: ['01 Front', '02 Back', '03 Sleeve pair', '04 Rib neckband'], heading: 'Separate the cutting pieces.', copy: 'Deterministic rules would construct the front, back, paired sleeves and rib neckband from confirmed inputs. The paths shown here are pre-drawn.' },
  { at: .68, seek: .75, label: 'Export', notes: ['JSON', 'Editable SVG', 'Tiled PDF'], heading: 'Keep the geometry inspectable.', copy: 'Proposed outputs are versioned JSON, editable SVG and an actual-size tiled PDF with print calibration.' },
  { at: .82, seek: .98, label: 'Verification', notes: ['Contours + seams', 'Grain + width'], heading: 'Read back the exported geometry.', copy: 'An independent checker would examine scale, closed contours, paired seams, notches, grain, allowances and digitally observable measurements.' },
] as const

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const between = (value: number, from: number, to: number) => clamp((value - from) / (to - from))
const pulse = (value: number, start: number, full: number, end: number, off: number) =>
  between(value, start, full) * (1 - between(value, end, off))

const ease = (t: number) => t * t * (3 - 2 * t)

const resumeKey = 'patterncompile-compiler-position'

function timelineBounds(section: HTMLElement, plate: HTMLElement) {
  const distance = Math.max(1, section.offsetHeight - plate.offsetHeight)
  const top = (parseFloat(getComputedStyle(plate).top) || 0) - section.getBoundingClientRect().top
  return { distance, top }
}

function seekTimeline(section: HTMLElement, plate: HTMLElement, progress: number) {
  const { distance, top } = timelineBounds(section, plate)
  window.scrollTo({ top: window.scrollY - top + distance * progress, behavior: 'instant' })
}

function paintTimeline(panel: HTMLElement, p: number) {
  panel.style.setProperty('--progress', String(p))
  panel.style.setProperty('--clarity', String(ease(between(p, .32, .65))))
  panel.style.setProperty('--piece-depth', String(.78 * between(p, .447, .652)))
  panel.style.setProperty('--guidance', String(.63 * pulse(p, .421, .494, .614, .733)))
  panel.style.setProperty('--body-open', String(ease(between(p, .405, .603))))
  panel.style.setProperty('--sleeve-open', String(ease(between(p, .455, .625))))
  panel.style.setProperty('--band-open', String(ease(between(p, .485, .646))))
  panel.style.setProperty('--flat', String(1 - between(p, .435, .555)))
  panel.style.setProperty('--pieces', String(between(p, .403, .501)))
  panel.style.setProperty('--seam-detail', String(between(p, .515, .637)))
  panel.style.setProperty('--cues', String(pulse(p, .112, .18, .26, .33)))
  panel.style.setProperty('--confirmed', String(pulse(p, .261, .30, .390, .485)))
  panel.style.setProperty('--exploded', String(between(p, .557, .645)))
  panel.style.setProperty('--exported', String(pulse(p, .67, .727, .809, .868)))
  panel.style.setProperty('--checked', String(between(p, .811, .937)))
  panel.style.setProperty('--inspection-sweep', String(between(p, .837, .969)))
}

const placements: { id: string; piece: Piece; x: number; y: number; moveX: number; moveY: number; rotate: number; scale: number; number: string; name: string; labelX: number; labelY: number; pinX: number; pinY: number }[] = [
  { id: 'front', piece: 'front', x: 201, y: 65, moveX: -105, moveY: 27, rotate: -7, scale: .88, number: '01', name: 'FRONT', labelX: 96, labelY: 383, pinX: 117, pinY: 391 },
  { id: 'back', piece: 'back', x: 478, y: 65, moveX: 80, moveY: 26, rotate: 7, scale: .88, number: '02', name: 'BACK', labelX: 587, labelY: 383, pinX: 686, pinY: 407 },
  { id: 'left', piece: 'sleeve', x: 126, y: 78, moveX: 194, moveY: 14, rotate: 10, scale: .79, number: '03', name: 'LEFT SLEEVE', labelX: 334, labelY: 76, pinX: 466, pinY: 104 },
  { id: 'right', piece: 'sleeve', x: 570, y: 78, moveX: -232, moveY: 169, rotate: -10, scale: .79, number: '03', name: 'RIGHT SLEEVE', labelX: 322, labelY: 375, pinX: 459, pinY: 348 },
  { id: 'band', piece: 'band', x: 224, y: 65, moveX: 126, moveY: 342, rotate: 0, scale: .79, number: '04', name: 'RIB NECKBAND', labelX: 350, labelY: 462, pinX: 507, pinY: 417 },
]

function CompilerDrawing() {
  const weave = useId()
  return (
    <svg className="compiler-illustration" viewBox="0 0 820 487" aria-hidden="true">
      <defs><pattern id={weave} width="6" height="4" patternUnits="userSpaceOnUse">
        <path d="M1 0v4m3-4v4M0 1h6" fill="none" stroke="#bdc2aa" strokeOpacity=".3" />
      </pattern></defs>
      <path className="plate-accent" d="M42 63V43h20m695 0h20v20M42 429v20h20m695 0h20v-20" />
      <g className="compiler-figure-motion">
        <path className="plate-guide" d="M42 43h735v406H42Zm0 203h735M410 43v406M225 43v406m369-406v406" />
        <g className="compiler-flats">
          <g transform="translate(63 36) scale(.93)"><FlatInk /><path d={studioPieces.heroFlat.body} fill={'url(#' + weave + ')'} opacity=".5" /></g>
          <g transform="translate(340 36) scale(.93)"><FlatInk back /></g>
          <text className="plate-label" x="289" y="388" textAnchor="middle">FRONT TECHNICAL FLAT</text>
          <text className="plate-label" x="564" y="388" textAnchor="middle">BACK TECHNICAL FLAT</text>
          <text className="plate-label muted" x="57" y="427">SPEC 01 / JERSEY BODY + RIB</text>
          <text className="plate-label muted" x="763" y="427" textAnchor="end">FINISHED WIDTH / 520 MM</text>
        </g>
        <g className="compiler-cues">
          <path className="plate-highlight" d="M196 83h48v108H134v-55Zm87-21h158v48H283Zm-88 123h180v162H195Z" />
          <path className="plate-accent" d="M189 136H75m366-60h92m-158 219h78" />
          <text className="plate-label copper" x="63" y="129">SLEEVE</text>
          <text className="plate-label copper" x="540" y="80">NECK OPENING</text>
          <text className="plate-label copper" x="461" y="299">TORSO</text>
          <path className="plate-accent" d="M195 342h180m0 0h78" />
          <text className="plate-label copper" x="461" y="346">HEM</text>
        </g>
        <g className="compiler-confirmed">
          <path className="plate-dimension" d="M207 223v48m162-48v48m-162-24h162m-162 0 8-5m-8 5 8 5m154-5-8-5m8 5-8 5" />
          <rect className="plate-label-backing" x="245" y="231" width="86" height="30" />
          <text className="plate-label mint" x="288" y="252" textAnchor="middle">520 MM</text>
          <text className="plate-label mint" x="763" y="451" textAnchor="end">OPERATOR CONFIRMATION / PREPARED RECORD</text>
        </g>
        <path className="compiler-guidance" d="M110 379 285 250l220-8 199 137M289 156l79-57m183 126-103 83M289 91l130 318" />
        <g className="compiler-pieces">
          {placements.map(({ id, piece, x, y, moveX, moveY, rotate, scale, number, name, labelX, labelY, pinX, pinY }) =>
            <g key={id}>
              <g transform={'translate(' + x + ' ' + y + ')'}>
                <g className="compiler-piece" data-piece={piece} style={{ '--mx': moveX + 'px', '--my': moveY + 'px', '--rotation': rotate + 'deg' } as CSSProperties}>
                  <g transform={id === 'right' ? 'translate(147 0) scale(-.79 .79)' : 'scale(' + scale + ')'}>
                    <path className="compiler-piece-depth" d={studioPieces[piece].cut} />
                    <PieceInk piece={piece} />
                  </g>
                </g>
              </g>
              <text className="plate-label compiler-piece-label" x={labelX} y={labelY}>{number} {name}</text>
              <g className="compiler-pin" transform={'translate(' + pinX + ' ' + pinY + ')'}>
                <rect x="-20" y="-15" width="40" height="30" rx="3" />
                <text y="8" textAnchor="middle">{number}</text>
              </g>
            </g>,
          )}
        </g>
        <g className="compiler-exported">
          <path className="plate-accent" d="M48 52h38m-38 0v34m722-34h-38m38 0v34M48 445h38m-38 0v-34m722 34h-38m38 0v-34" />
          <rect className="plate-label-backing" x="518" y="52" width="239" height="35" />
          <text className="plate-label copper" x="637" y="74" textAnchor="middle">JSON / SVG / TILED PDF · PROPOSED</text>
          <path className="plate-accent" d="M120 57h30v35h-30Zm6 10h18m-18 7h15m-15 7h18M163 57h30v35h-30Zm7 23 7-12 8 12-8 5Zm36-23h30v35h-30Zm7 11h16m-16 8h16m-8-12v20" />
        </g>
        <g className="compiler-checked">
          <g className="compiler-readback">
            <path d="M63 70H758" className="plate-dimension" />
            <path d="M63 70l12-6v12Zm695 0-12-6v12Z" className="compiler-readback-tip" />
          </g>
          <path className="plate-dimension" d="M104 250h161m-161-10v20m161-20v20M593 250h158m-158-10v20m158-20v20m-489-130h82m184 0h64" />
          <rect className="plate-label-backing" x="43" y="40" width="249" height="36" />
          <text className="plate-label mint" x="55" y="63">INDEPENDENT READBACK / PROPOSED</text>
          <text className="plate-label mint" x="766" y="454" textAnchor="end">CONTOURS · SEAMS · GRAIN · WIDTH</text>
          <g className="compiler-precision"><circle cx="105" cy="250" r="3" /><circle cx="264" cy="250" r="3" /><circle cx="593" cy="250" r="3" /><circle cx="751" cy="250" r="3" /></g>
        </g>
      </g>
    </svg>
  )
}

export function CompilerSequence() {
  const sequence = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const [stage, setStage] = useState(0)
  const current = useRef(0)

  useEffect(() => {
    const section = sequence.current
    const plate = frame.current
    if (!section || !plate) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    let painted = -1
    let nearby = false

    function update() {
      raf = 0
      if (!nearby || reduced.matches || !section || !plate) return
      const { distance, top } = timelineBounds(section, plate)
      const progress = clamp(top / distance)
      if (progress === painted) return
      painted = progress
      const next = stages.reduce((active, { at }, index) => progress >= at ? index : active, 0)
      paintTimeline(plate, progress)
      if (current.current !== next) {
        current.current = next
        setStage(next)
      }
    }

    function schedule() {
      if (nearby && !raf && !reduced.matches) raf = requestAnimationFrame(update)
    }

    function onMotionChange() {
      painted = -1
      schedule()
    }

    function rememberPosition() {
      if (!section || !plate || reduced.matches) return
      const { distance, top } = timelineBounds(section, plate)
      const progress = top / distance
      try {
        if (progress > 0 && progress < 1) sessionStorage.setItem(resumeKey, JSON.stringify({ hash: window.location.hash, progress }))
        else sessionStorage.removeItem(resumeKey)
      } catch {
        // Scroll works when the browser blocks storage.
      }
    }

    function restorePosition() {
      if (!section || !plate || reduced.matches) return
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
      if (navigation?.type !== 'reload') return
      let saved: { hash: string; progress: number } | null = null
      try {
        saved = JSON.parse(sessionStorage.getItem(resumeKey) ?? 'null')
        sessionStorage.removeItem(resumeKey)
      } catch {
        return
      }
      if (saved?.hash === window.location.hash && saved.progress > 0 && saved.progress < 1) {
        seekTimeline(section, plate, saved.progress)
      }
    }

    restorePosition()
    window.addEventListener('pagehide', rememberPosition)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('pageshow', schedule)
    reduced.addEventListener('change', onMotionChange)
    const viewport = new IntersectionObserver((entries) => {
      nearby = entries.at(-1)?.isIntersecting === true
      if (nearby) schedule()
      else {
        cancelAnimationFrame(raf)
        raf = 0
      }
    }, { rootMargin: '420px 0px' })
    viewport.observe(section)
    const observer = new ResizeObserver(schedule)
    observer.observe(section)
    observer.observe(plate)
    return () => {
      cancelAnimationFrame(raf)
      viewport.disconnect()
      observer.disconnect()
      window.removeEventListener('pagehide', rememberPosition)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('pageshow', schedule)
      reduced.removeEventListener('change', onMotionChange)
    }
  }, [])

  function goTo(index: number) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches && frame.current) {
      paintTimeline(frame.current, stages[index].seek)
      current.current = index
      setStage(index)
      return
    }
    const section = sequence.current
    const plate = frame.current
    if (!section || !plate) return
    seekTimeline(section, plate, stages[index].seek)
  }

  return (
    <section id="studio-reveal" className="press-section compiler-section" aria-labelledby="compiler-title">
      <div className="press-wrap">
        <header className="chapter-heading">
          <p className="press-kicker">03 / 07 <span>The compiler</span></p>
          <h2 id="compiler-title">One garment.<br /><em>Six decisions.</em></h2>
          <p>Follow a prepared crew-neck tee from paired drawings to independent review.</p>
        </header>
        <div className="compiler-sequence" ref={sequence}>
          <div className="compiler-frame" ref={frame} data-stage={stage + 1}>
            <div className="compiler-plate">
              <div className="plate-heading"><span>PREPARED ILLUSTRATION</span><span>CREW-NECK KNIT TEE</span></div>
              <div className="compiler-viewport"><CompilerDrawing /></div>
            </div>
            <div className="compiler-caption">
              <p className="press-kicker" aria-hidden="true">0{stage + 1} / 06</p>
              <div className="compiler-copy-stack">
                {stages.map(({ heading, copy, notes }, index) =>
                  <div className="compiler-copy" key={heading} aria-hidden={stage !== index}>
                    <h3>{heading}</h3>
                    <p>{copy}</p>
                    <ul className="compiler-legend" aria-label="Diagram labels">
                      {notes.map((note) => <li key={note}>{note}</li>)}
                    </ul>
                  </div>,
                )}
              </div>
            </div>
            <div className="compiler-progress" aria-hidden="true"><span /></div>
            <div className="compiler-controls" role="group" aria-label="Jump to a prepared compiler stage">
              {stages.map(({ label }, index) =>
                <button type="button" key={label} aria-pressed={stage === index} onClick={() => goTo(index)}>
                  <span aria-hidden="true">0{index + 1}</span>{label}
                </button>,
              )}
            </div>
          </div>
        </div>
        <details className="press-details compiler-transcript">
          <summary>Read all six stages</summary>
          <ol>{stages.map(({ heading, copy }) => <li key={heading}><strong>{heading}</strong> {copy}</li>)}</ol>
        </details>
      </div>
    </section>
  )
}
