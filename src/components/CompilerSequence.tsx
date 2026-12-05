import { useEffect, useRef, useState } from 'react'
import type { StudioView } from '../Workspace'
import { bindGarment, clamp, CompilerDrawing } from './CompilerDrawing'

export type OpenStudio = (exampleId: string, view: StudioView) => void

const stages = [
  { at: 0, seek: .12, label: 'Inputs', notes: ['Front + back flats', 'Jersey + rib'], heading: 'Start with both views.', copy: 'Paired technical flats show visible construction. Buyer-defined points of measure and the material profile supply information a drawing cannot establish.' },
  { at: .163, seek: .21, label: 'AI proposal', notes: ['Torso', 'Set-in sleeves', 'Neck + hem'], heading: 'Read the visible cues.', copy: 'The proposed model would suggest the torso, set-in sleeves, rib neck opening and hem. The highlights are prepared illustrations.' },
  { at: .27, seek: .33, label: 'Confirmation', notes: ['520 mm finished chest', 'Operator confirmation'], heading: 'The operator confirms.', copy: 'Confirm the reference block, construction, finished chest width and measured jersey and rib. Missing or conflicting information goes to review.' },
  { at: .402, seek: .712, label: 'Construction', notes: ['01 Front', '02 Back', '03 Sleeve pair', '04 Rib neckband'], heading: 'Separate the cutting pieces.', copy: 'Deterministic rules would construct the front, back, paired sleeves and rib neckband from confirmed inputs. The paths shown here are pre-drawn.' },
  { at: .735, seek: .776, label: 'Export', notes: ['JSON', 'Editable SVG', 'Tiled PDF'], heading: 'Keep the geometry inspectable.', copy: 'Proposed outputs are versioned JSON, editable SVG and an actual-size tiled PDF with print calibration.' },
  { at: .82, seek: .98, label: 'Verification', notes: ['Contours + seams', 'Grain + width'], heading: 'Read back the exported geometry.', copy: 'An independent checker would examine scale, closed contours, paired seams, notches, grain, allowances and digitally observable measurements.' },
] as const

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

export function CompilerSequence() {
  const sequence = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const [stage, setStage] = useState(0)
  const current = useRef(0)
  const paint = useRef<ReturnType<typeof bindGarment>>(null)

  useEffect(() => {
    const section = sequence.current
    const plate = frame.current
    if (!section || !plate) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    paint.current = bindGarment(plate)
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
      paint.current?.(progress)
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
      if (reduced.matches) paint.current?.(stages[current.current].seek)
      else schedule()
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

    paint.current(reduced.matches ? stages[0].seek : 0)
    restorePosition()
    window.addEventListener('pagehide', rememberPosition)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', onMotionChange)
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
      window.removeEventListener('resize', onMotionChange)
      window.removeEventListener('pageshow', schedule)
      reduced.removeEventListener('change', onMotionChange)
    }
  }, [])

  function goTo(index: number) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches && frame.current) {
      paint.current?.(stages[index].seek)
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
          <p className="press-kicker">The compiler</p>
          <h2 id="compiler-title">One garment.<br /><em>Six decisions.</em></h2>
          <p>Scroll to unfold the prepared crew-neck tee, or select a stage.</p>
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
