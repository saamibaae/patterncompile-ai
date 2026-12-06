import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { disclosure, layers, linkedRecords, loopSteps, maturity, positioning, roles } from '../content/layers'
import { moduleNames } from '../content/evidence'
import { navigateTo } from '../nav'
import '../layers.css'

/*
 * Five-layer architecture exhibit. One pinned plate stack, driven by scroll:
 *   scene 0  the ST-014 technical flat with its confirmed values,
 *   scenes 1–5  one plate per layer rises onto the record spine, each with its own artifact,
 *   scene 6  the plates leave the stack and settle into a ring around the record: the closed loop.
 * Every in-between frame is an interpolation of the same plates, so nothing jumps. A conceptual diagram, not a pattern.
 */

const SCENES = 7
const TAU_MS = 110
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (t: number) => t * t * (3 - 2 * t)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const ramp = (v: number, a: number, b: number) => ease(clamp((v - a) / (b - a)))
const motionQuery = '(min-width: 64rem) and (min-height: 600px) and (prefers-reduced-motion: no-preference)'

/**
 * Piecewise-linear scene timeline with deliberate dwell plateaus.
 * Each visual track applies its own single easing curve via `ramp()` rather than
 * compounding easing on top of a compressed scene clock.
 * Scene 0 -> 1 allocates 72% of its scroll span to the ST-014 garment transformation.
 */
function sceneT(p: number) {
  const s = clamp(p) * (SCENES - 1)
  if (s >= SCENES - 1) return SCENES - 1
  const i = Math.floor(s)
  const f = s - i
  if (i === 0) return clamp((f - 0.06) / 0.72)
  if (i === 5) return 5 + clamp((f - 0.04) / 0.68)
  return i + clamp((f - 0.04) / 0.56)
}

const STACK_BASE_Y = 594
const STACK_STEP = 94
const STACK_X = 470
const SEAL_STACK_Y = 670
const SEAL_STACK_R = 22
const RING = { cx: 500, cy: 368, cardR: 256, arcR: 226, sealR: 68 }
const RING_CARD = { w: 236, h: 84 }

const stackY = (i: number) => STACK_BASE_Y - i * STACK_STEP
const ringAngle = (i: number) => (-90 + i * 72) * Math.PI / 180
const ringCenter = (i: number, radius = RING.cardR) => {
  const a = ringAngle(i)
  return { x: RING.cx + Math.cos(a) * radius, y: RING.cy + Math.sin(a) * radius }
}

const ringTitleLines: readonly (readonly string[])[] = [
  ['Garment Intelligence'],
  ['Production Decision', 'Support'],
  ['Resource and Quality', 'Intelligence'],
  ['Order Lifecycle', 'Intelligence'],
  ['Closed-Loop Factory', 'Intelligence'],
]

function platePose(i: number, t: number) {
  const appear = i === 0 ? ramp(t, 0.48, 0.94) : ramp(t, i + 0.10, i + 0.86)
  const toRing = ramp(t, 5.08, 5.88)
  const compact = ramp(t, 5.04, 5.56)
  const moveX = ramp(t, 5.08, 5.74)
  const moveY = i === 3 ? ramp(t, 5.20, 5.88) : ramp(t, 5.08, 5.84)
  const target = ringCenter(i)
  const cx = lerp(STACK_X, target.x, moveX)
  const cy = lerp(stackY(i) + (1 - appear) * 38, target.y, moveY)
  const w = lerp(430, RING_CARD.w, compact)
  const h = lerp(66, RING_CARD.h, compact)
  const sk = lerp(34, 0, compact)
  const pts = [[-w / 2 + sk, -h / 2], [w / 2 + sk, -h / 2], [w / 2 - sk, h / 2], [-w / 2 - sk, h / 2]]
  return { cx, cy, w, h, appear, toRing, d: 'M' + pts.map(([x, y]) => (cx + x).toFixed(1) + ' ' + (cy + y).toFixed(1)).join('L') + 'Z' }
}

/** Ray-to-rectangle spoke from the CGR circle boundary to the rectangular card boundary. */
function spokePath(i: number, sealPad = 5, cardPad = 4) {
  const n = ringCenter(i)
  const dx = RING.cx - n.x
  const dy = RING.cy - n.y
  const dist = Math.hypot(dx, dy)
  if (dist < 1e-6) return ''
  const ux = dx / dist
  const uy = dy / dist
  const hw = RING_CARD.w / 2 + cardPad
  const hh = RING_CARD.h / 2 + cardPad
  const tx = Math.abs(ux) > 1e-6 ? hw / Math.abs(ux) : Infinity
  const ty = Math.abs(uy) > 1e-6 ? hh / Math.abs(uy) : Infinity
  const tRect = Math.min(tx, ty)
  const x0 = RING.cx - ux * (RING.sealR + sealPad)
  const y0 = RING.cy - uy * (RING.sealR + sealPad)
  const x1 = n.x + ux * tRect
  const y1 = n.y + uy * tRect
  return `M${x0.toFixed(1)} ${y0.toFixed(1)}L${x1.toFixed(1)} ${y1.toFixed(1)}`
}

/** Intersection angles where circle `(RING.cx, RING.cy, R)` enters and exits padded card `i`. */
function circleRectAngles(i: number, R: number, pad: number) {
  const n = ringCenter(i)
  const hw = RING_CARD.w / 2 + pad
  const hh = RING_CARD.h / 2 + pad
  const xL = n.x - hw, xR = n.x + hw, yT = n.y - hh, yB = n.y + hh
  const theta0 = ringAngle(i)
  const hits: { delta: number; angle: number }[] = []
  const pushHit = (px: number, py: number) => {
    const theta = Math.atan2(py - RING.cy, px - RING.cx)
    const delta = Math.atan2(Math.sin(theta - theta0), Math.cos(theta - theta0))
    hits.push({ delta, angle: theta0 + delta })
  }
  for (const x of [xL, xR]) {
    const dx = x - RING.cx
    if (Math.abs(dx) <= R) {
      const dy = Math.sqrt(R * R - dx * dx)
      for (const y of [RING.cy - dy, RING.cy + dy]) {
        if (y >= yT - 0.5 && y <= yB + 0.5) pushHit(x, y)
      }
    }
  }
  for (const y of [yT, yB]) {
    const dy = y - RING.cy
    if (Math.abs(dy) <= R) {
      const dx = Math.sqrt(R * R - dy * dy)
      for (const x of [RING.cx - dx, RING.cx + dx]) {
        if (x >= xL - 0.5 && x <= xR + 0.5) pushHit(x, y)
      }
    }
  }
  const entering = hits.filter((h) => h.delta < 0).sort((a, b) => a.delta - b.delta)[0]
  const exiting = hits.filter((h) => h.delta > 0).sort((a, b) => b.delta - a.delta)[0]
  return {
    enter: entering ? entering.angle : theta0 - 0.24,
    exit: exiting ? exiting.angle : theta0 + 0.24,
  }
}

function ringArcSegment(i: number, padStart: number, padEnd: number) {
  const R = RING.arcR
  const a0 = circleRectAngles(i, R, padStart).exit
  const rawA1 = circleRectAngles((i + 1) % 5, R, padEnd).enter
  const a1 = rawA1 <= a0 ? rawA1 + Math.PI * 2 : rawA1
  const x0 = RING.cx + Math.cos(a0) * R
  const y0 = RING.cy + Math.sin(a0) * R
  const x1 = RING.cx + Math.cos(a1) * R
  const y1 = RING.cy + Math.sin(a1) * R
  return {
    a0,
    a1,
    x0,
    y0,
    x1,
    y1,
    d: `M${x0.toFixed(1)} ${y0.toFixed(1)}A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`,
  }
}

const ringArcs = layers.map((_, i) => ringArcSegment(i, i === 4 ? 7 : 8, i === 4 ? 13 : 8))
const ringSpokes = layers.map((_, i) => spokePath(i))

const glyphs: ((x: number, y: number) => React.ReactNode)[] = [
  // L1: the HOLD: tolerance band 515–525 and the 530 export outside it.
  (x, y) => <g transform={`translate(${x} ${y})`}>
    <path d="M0 0h120" className="fl-g-line" /><path d="M40 -9h40v18H40z" className="fl-g-band" />
    <path d="M100 -16v32" className="fl-g-hold" /><text x="60" y="-16" className="fl-g-t">515–525</text><text x="100" y="30" className="fl-g-t fl-g-hot">530 · HOLD</text>
  </g>,
  // L2: two marker options on a roll; B turns a piece off grain and is rejected.
  (x, y) => <g transform={`translate(${x} ${y})`}>
    <path d="M0 -24h130v20H0zM0 4h130v20H0z" className="fl-g-line" />
    <path d="M6 -21h34v14H6zM44 -21h34v14H44zM82 -21h22v14H82zM6 7h34v14H6zM44 7h34v14H44z" className="fl-g-piece" />
    <path d="M86 7h14v14H86z" className="fl-g-hold" /><path d="M110 8l14 12m0-12-14 12" className="fl-g-hold" />
    <text x="136" y="-10" className="fl-g-t">A</text><text x="136" y="18" className="fl-g-t fl-g-hot">B ✕</text>
  </g>,
  // L3: a remnant with its grain, a candidate piece inside it, and a defect pin.
  (x, y) => <g transform={`translate(${x} ${y})`}>
    <path d="M0 -22h96l18 14v30H0z" className="fl-g-band" /><path d="M14 -12h40v26H14z" className="fl-g-piece" />
    <path d="M70 -14v28m-4-24 4-4 4 4" className="fl-g-line" /><circle cx="124" cy="-14" r="5" className="fl-g-hold" />
    <text x="0" y="40" className="fl-g-t">remnant · grain · defect event</text>
  </g>,
  // L4: a substitute fabric with properties checked and missing.
  (x, y) => <g transform={`translate(${x} ${y})`}>
    <path d="M0 -24h30v48H0z" className="fl-g-band" />
    {['composition ✓', 'weight ✓', 'shrinkage ?', 'stretch ?'].map((t, k) => <text key={t} x="40" y={-14 + k * 13} className={'fl-g-t' + (t.endsWith('?') ? ' fl-g-hot' : '')}>{t}</text>)}
  </g>,
  // L5: proposal, evaluation, approval, returning.
  (x, y) => <g transform={`translate(${x} ${y})`}>
    <path d="M10 0a28 22 0 1 0 56 0a28 22 0 1 0-56 0" className="fl-g-line" /><path d="M62 -12l6 10 8-8" className="fl-g-line" />
    <text x="86" y="-6" className="fl-g-t">propose · test</text><text x="86" y="10" className="fl-g-t">person approves</text>
  </g>,
]

function LayerFilm() {
  const host = useRef<HTMLDivElement>(null)
  const [p, setP] = useState(0)
  useEffect(() => {
    let raf = 0
    let raw = 0
    let disp = 0
    let lastTime = 0
    const measureRaw = () => {
      const el = host.current
      if (!el) return 0
      const r = el.getBoundingClientRect()
      const span = r.height - window.innerHeight
      return span > 0 ? clamp(-r.top / span) : 0
    }
    const snap = () => {
      cancelAnimationFrame(raf)
      raf = 0
      raw = measureRaw()
      disp = raw
      setP(disp)
    }
    const tick = (now: number) => {
      raf = 0
      const dt = lastTime > 0 ? Math.min(64, Math.max(0, now - lastTime)) : 16.67
      lastTime = now
      const alpha = 1 - Math.exp(-dt / TAU_MS)
      disp += (raw - disp) * alpha
      if (Math.abs(raw - disp) < 0.00035) {
        disp = raw
        setP(disp)
        return
      }
      setP(disp)
      raf = requestAnimationFrame(tick)
    }
    const onScroll = () => {
      raw = measureRaw()
      // Instant jump for distant veil cuts or scrollbar leaps; smooth damping for wheel/trackpad.
      if (Math.abs(raw - disp) > 0.22) {
        cancelAnimationFrame(raf)
        raf = 0
        disp = raw
        setP(disp)
        return
      }
      if (!raf) {
        lastTime = performance.now()
        raf = requestAnimationFrame(tick)
      }
    }
    snap()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', snap)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', snap)
      cancelAnimationFrame(raf)
    }
  }, [])

  const t = sceneT(p)
  const scene = Math.min(SCENES - 1, Math.max(0, Math.floor(t + 0.48)))

  // Scene 0 -> 1: ST-014 garment remains readable, resolves smoothly into the CGR seal,
  // and Layer 01 rises on the spine as the annotations clear.
  const teeMove = ramp(t, 0.12, 0.78)
  const teeX = STACK_X
  const teeY = lerp(290, 652, teeMove)
  const teeScale = lerp(6.2, 1.35, teeMove)
  const teeOpacity = 1 - ramp(t, 0.45, 0.86)
  const annoFade = ramp(t, 0.10, 0.34)
  const annoOpacity = 1 - annoFade

  const toRing = ramp(t, 5.08, 5.88)
  const sealAppear = ramp(t, 0.38, 0.76)
  const seal = {
    x: lerp(STACK_X, RING.cx, toRing),
    y: lerp(SEAL_STACK_Y, RING.cy, toRing),
    r: lerp(SEAL_STACK_R, RING.sealR, toRing) * lerp(0.76, 1, sealAppear),
  }

  const poses = layers.map((_, i) => platePose(i, t))
  const spineReach = ramp(t, 0.54, 0.92)
  const extraLayers = poses.slice(1).reduce((acc, pose) => acc + pose.appear, 0)
  const sealTop = seal.y - seal.r
  const spineTop = lerp(sealTop, stackY(0) - 33 - extraLayers * STACK_STEP, spineReach)
  const spineOpacity = (1 - ramp(t, 5.05, 5.42)) * ramp(t, 0.50, 0.64)

  const spokesOpacity = ramp(t, 5.52, 5.88)
  const loopDraw = ramp(t, 5.60, 5.92)
  const returnDraw = ramp(t, 5.72, 5.96)
  const returnArrowOpacity = ramp(t, 5.88, 5.98)
  const returnLabelOpacity = ramp(t, 5.82, 5.98)
  const glyphOpacity = 1 - ramp(t, 5.05, 5.42)

  const seek = (k: number) => {
    const el = host.current
    if (!el) return
    const span = Math.max(0, el.offsetHeight - window.innerHeight)
    const offset = k === 0 ? 2 : k === SCENES - 1 ? Math.max(0, span - 2) : span * (k / (SCENES - 1)) + 2
    navigateTo(el.getBoundingClientRect().top + window.scrollY + offset, el)
  }

  const returnArc = ringArcs[4]
  const returnTipDeg = (returnArc.a1 * 180) / Math.PI + 90

  return <div className="fl-film" ref={host} style={{ height: SCENES * 78 + 'svh' }}>
    <div className="fl-stage">
      <svg className="fl-svg" viewBox="0 0 1000 720" role="img" aria-labelledby="fl-svg-title">
        <title id="fl-svg-title">Concept diagram: five layer plates rise on the Confirmed Garment Record, then form a closed loop around it.</title>
        <defs>
          <pattern id="fl-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" className="fl-gridline" /></pattern>
        </defs>
        <rect width="1000" height="720" fill="url(#fl-grid)" className="fl-grid" />

        {/* Scene 0: ST-014 technical flat with its confirmed revision B values, anchored on (35, 45). */}
        <g style={{ opacity: teeOpacity }} transform={`translate(${teeX.toFixed(1)} ${teeY.toFixed(1)}) scale(${teeScale.toFixed(3)}) translate(-35 -45)`} className="fl-tee">
          <path d="m13 38 10-9 7-2q5 9 10 0l7 2 10 9-6 8-6-4v20H25V42l-6 4Z" />
          <path d="M25 47h30" className="fl-tee-dim" /><path d="M58 29v41" className="fl-tee-dim" />
        </g>
        <g style={{ opacity: annoOpacity }} transform={`translate(0 ${(-10 * annoFade).toFixed(1)})`} className="fl-anno">
          <text x="470" y="452" textAnchor="middle">HALF CHEST 520 ± 5 MM</text>
          <text x="690" y="350">BODY 690 MM · REV B</text>
          <text x="690" y="374">SLEEVE 205 MM · REV B</text>
          <text x="690" y="398" className="fl-anno-hot">TOLERANCE UNIT CHANGED</text>
          <text x="470" y="486" textAnchor="middle" className="fl-anno-muted">ST-014 · PREPARED ILLUSTRATION</text>
        </g>

        {/* Record spine: continuous line linking the CGR seal to the active stack top. */}
        <path d={`M${STACK_X} ${sealTop.toFixed(1)}V${spineTop.toFixed(1)}`} className="fl-spine" style={{ opacity: spineOpacity }} />

        {/* Ring mode: radial spokes, outer ring arcs between card boundaries, and copper return path. */}
        <g style={{ opacity: toRing }}>
          <g style={{ opacity: spokesOpacity }}>
            {ringSpokes.map((d, i) => <path key={i} d={d} className="fl-link" />)}
          </g>
          {ringArcs.map((arc, i) => (
            <path
              key={'arc' + i}
              d={arc.d}
              pathLength={1}
              className={i === 4 ? 'fl-return' : 'fl-arc'}
              style={{ strokeDashoffset: 1 - (i === 4 ? returnDraw : loopDraw) }}
            />
          ))}
          <path
            d="M-8 -4.5L2 0L-8 4.5"
            transform={`translate(${returnArc.x1.toFixed(1)} ${returnArc.y1.toFixed(1)}) rotate(${returnTipDeg.toFixed(1)})`}
            className="fl-return-arrow"
            style={{ opacity: returnArrowOpacity }}
          />
          <text x="342" y="174" textAnchor="end" className="fl-return-t" style={{ opacity: returnLabelOpacity }}>human-approved rule</text>
          <text x="342" y="192" textAnchor="end" className="fl-return-t" style={{ opacity: returnLabelOpacity }}>→ future garment decisions</text>
        </g>

        {poses.map((pose, i) => {
          const lines = ringTitleLines[i]
          const textX = pose.cx - pose.w / 2 + lerp(56, 18, pose.toRing)
          const stackFade = 1 - ramp(pose.toRing, 0.30, 0.62)
          const ringFade = ramp(pose.toRing, 0.44, 0.78)
          const ringKickerY = lines.length === 1 ? pose.cy - 8 : pose.cy - 16
          const ringTitleY = lines.length === 1 ? pose.cy + 15 : pose.cy + 6
          return <g
            key={i}
            className="fl-plate"
            data-active={scene === i + 1}
            data-ring={scene === 6}
            style={{ opacity: pose.appear }}
          >
            <path d={pose.d} />
            <text x={textX} y={lerp(pose.cy - 4, ringKickerY, pose.toRing)} className="fl-plate-n">{'0' + (i + 1)} · {layers[i].versions}</text>
            {stackFade > 0.01 && (
              <text x={textX} y={pose.cy + 18} className="fl-plate-name" style={{ opacity: stackFade }}>{layers[i].name}</text>
            )}
            {ringFade > 0.01 && (
              <text x={textX} y={ringTitleY} className="fl-plate-name fl-plate-name-ring" style={{ opacity: ringFade }}>
                {lines.map((line, li) => <tspan key={line} x={textX} dy={li === 0 ? 0 : 18}>{line}</tspan>)}
              </text>
            )}
            <g style={{ opacity: glyphOpacity }}>{glyphs[i](pose.cx + 272, pose.cy)}</g>
          </g>
        })}

        <g className="fl-seal" style={{ opacity: sealAppear }}>
          <circle cx={seal.x} cy={seal.y} r={seal.r} />
          <circle cx={seal.x} cy={seal.y} r={seal.r * 0.8} className="fl-seal-in" />
          <text x={seal.x} y={seal.y + (toRing > 0.5 ? -4 : 5)} textAnchor="middle" className="fl-seal-t" style={{ fontSize: lerp(13, 22, toRing) }}>CGR</text>
          <text x={seal.x} y={seal.y + 18} textAnchor="middle" className="fl-seal-sub" style={{ opacity: ramp(toRing, 0.55, 0.95) }}>ST-014 · rev B</text>
        </g>
        <text x="30" y="700" className="fl-anno-muted">CONCEPT DIAGRAM · NOT A PATTERN · NOTHING HERE RUNS</text>
      </svg>

      <div className="fl-captions" aria-live="polite">
        {[0, 1, 2, 3, 4, 5, 6].map((k) => {
          const L = k >= 1 && k <= 5 ? layers[k - 1] : null
          return <div key={k} className="fl-cap" data-active={scene === k} aria-hidden={scene !== k} inert={scene !== k}>
            {k === 0 && <><p className="fl-kicker">Start · one garment</p><h3>ST-014, revision B.</h3><p>Every layer builds on the same human-confirmed record of one garment: its values, its source pages, its revision.</p></>}
            {L && <><p className="fl-kicker">Layer {'0' + L.n} · versions {L.versions}</p><h3>{L.name}</h3><p className="fl-q">{L.question}</p>
              <dl className="fl-io"><div><dt>Consumes</dt><dd>{L.consumes}</dd></div><div><dt>Produces</dt><dd>{L.produces}</dd></div></dl>
              <p className="fl-chip" data-built={L.status === 'Static exhibit available'}>{L.status}</p></>}
            {k === 6 && <><p className="fl-kicker">Version 20.0 · the loop closes</p><h3>Verified outcomes return to the record.</h3><p>An improvement is proposed, tested, approved by a person, and only then applied to future garment decisions. The circle ends where it began: at the Confirmed Garment Record.</p></>}
          </div>
        })}
        <div className="fl-steps" role="group" aria-label="Jump to a layer">
          {['Garment', '01', '02', '03', '04', '05', 'Loop'].map((label, k) => <button key={label} type="button" aria-pressed={scene === k} onClick={() => seek(k)} aria-label={k === 0 ? 'Garment: the starting record' : k === 6 ? 'Loop: the closed loop' : 'Layer ' + label + ' ' + layers[k - 1].name}>{label}</button>)}
        </div>
      </div>
    </div>
  </div>
}

/** Static form: the final loop and the five layers as a readable list. Used on phones, short windows and reduced motion. */
function LayerStatic() {
  const sc = 200
  const sr = 136
  const nodeR = 28
  const sealR = 48
  const aRetStart = (198 + 15) * Math.PI / 180
  const aRetEnd = (270 - 16) * Math.PI / 180
  const rx0 = sc + Math.cos(aRetStart) * sr
  const ry0 = sc + Math.sin(aRetStart) * sr
  const rx1 = sc + Math.cos(aRetEnd) * sr
  const ry1 = sc + Math.sin(aRetEnd) * sr
  const tipDeg = (aRetEnd * 180) / Math.PI + 90
  return <div className="fl-static">
    <svg viewBox="0 0 400 400" className="fl-static-svg" role="img" aria-labelledby="fl-static-title">
      <title id="fl-static-title">Closed loop: five layers around the Confirmed Garment Record.</title>
      <circle cx={sc} cy={sc} r={sr} className="fl-arc-static" />
      {layers.map((L, i) => {
        const a = (-90 + i * 72) * Math.PI / 180
        const ux = Math.cos(a), uy = Math.sin(a)
        const x = sc + ux * sr, y = sc + uy * sr
        const sx0 = sc + ux * (sealR + 4), sy0 = sc + uy * (sealR + 4)
        const sx1 = sc + ux * (sr - nodeR - 3), sy1 = sc + uy * (sr - nodeR - 3)
        return <g key={L.n}>
          <path d={`M${sx0.toFixed(1)} ${sy0.toFixed(1)}L${sx1.toFixed(1)} ${sy1.toFixed(1)}`} className="fl-link" />
          <circle cx={x} cy={y} r={nodeR} className="fl-node" />
          <text x={x} y={y + 5} textAnchor="middle" className="fl-node-t">{'0' + L.n}</text>
        </g>
      })}
      <path d={`M${rx0.toFixed(1)} ${ry0.toFixed(1)}A${sr} ${sr} 0 0 1 ${rx1.toFixed(1)} ${ry1.toFixed(1)}`} className="fl-return fl-return-static" />
      <path d="M-7 -4L2 0L-7 4" transform={`translate(${rx1.toFixed(1)} ${ry1.toFixed(1)}) rotate(${tipDeg.toFixed(1)})`} className="fl-return-arrow" />
      <circle cx={sc} cy={sc} r={sealR} className="fl-seal-static" />
      <circle cx={sc} cy={sc} r={sealR * 0.84} className="fl-seal-in" />
      <text x={sc} y={sc - 2} textAnchor="middle" className="fl-seal-t">CGR</text>
      <text x={sc} y={sc + 13} textAnchor="middle" className="fl-seal-sub">ST-014 · rev B</text>
    </svg>
    <ol className="fl-static-list">{layers.map((L) => <li key={L.n}><span>{'0' + L.n} · {L.versions}</span><b>{L.name}</b><i>{L.question}</i></li>)}</ol>
  </div>
}

function useMotion() {
  const [ok, setOk] = useState(() => typeof window !== 'undefined' && window.matchMedia(motionQuery).matches)
  useEffect(() => {
    const m = window.matchMedia(motionQuery)
    const on = () => setOk(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return ok
}

const reveal = (id: string) => window.dispatchEvent(new CustomEvent('ev-reveal', { detail: id }))

export function FiveLayers() {
  const motion = useMotion()
  return <section id="layers" className="press-section layers-section" aria-labelledby="layers-title">
    <div className="press-wrap">
      <header className="chapter-heading">
        <p className="press-kicker">Product vision · five layers</p>
        <h2 id="layers-title">From garment intelligence<br /><em>to factory intelligence.</em></h2>
        <p>{positioning.explain} It starts in the sample room, where a wrong value is cheapest to stop, and each later layer reuses what the earlier ones confirmed.</p>
        <p className="fl-disclosure">{disclosure}</p>
      </header>
    </div>
    {motion ? <LayerFilm /> : <div className="press-wrap"><LayerStatic /></div>}
    <div className="press-wrap">
      <Dimensions />
      <LinkedRecords />
      <LayerDetails />
    </div>
  </section>
}

function Dimensions() {
  return <div className="fl-dims">
    <header><p className="press-kicker">Three different things</p><h3>Layers are the scope. Modules are the tools. Roles are the rules.</h3></header>
    <div className="fl-dims-grid">
      <div className="fl-dim"><p className="fl-dim-k">5 strategic layers</p><p className="fl-dim-what">What the product grows into, version families 3.0 to 20.0. Capability evolution, not releases.</p>
        <ol>{layers.map((L) => <li key={L.n}><span>{'0' + L.n}</span>{L.name}</li>)}</ol></div>
      <div className="fl-dim"><p className="fl-dim-k">6 V3 modules</p><p className="fl-dim-what">Reusable capabilities on the Confirmed Garment Record. Every layer calls on them.</p>
        <ol>{moduleNames.slice(1).map((m, i) => <li key={m}><span>{'0' + (i + 1)}</span>{m}</li>)}</ol></div>
      <div className="fl-dim"><p className="fl-dim-k">5 execution roles</p><p className="fl-dim-what">The trust model inside every layer. Authority never moves to the software.</p>
        <ol>{roles.map((r, i) => <li key={r.name}><span>{i + 1}</span><b>{r.name}</b><i>{r.line}</i></li>)}</ol></div>
    </div>
    <table className="fl-matrix">
      <caption>Which V3 modules each layer reuses</caption>
      <thead><tr><th scope="col">Layer</th>{moduleNames.slice(1).map((m, i) => <th key={m} scope="col" title={m}>{'0' + (i + 1)}</th>)}</tr></thead>
      <tbody>{layers.map((L) => <tr key={L.n}><th scope="row">{'0' + L.n} {L.name}</th>{[1, 2, 3, 4, 5, 6].map((m) => <td key={m}>{L.modules.includes(m) ? <span className="fl-dot" aria-label="reused">●</span> : <span className="sr-only">not used</span>}</td>)}</tr>)}</tbody>
    </table>
    <ol className="fl-levels" aria-label="Maturity levels">{maturity.map(([l, name, what], i) => <li key={l} data-current={i === 0 ? 'true' : undefined}><b>{l}</b><span>{name}</span><p>{what}</p></li>)}</ol>
    <p className="fl-note">Only L1 is claimed. The five layers are product scope, not maturity levels: a Version 20.0 vision is not L4. Nor are they the order an order moves through: fabric qualification and feasibility checks happen before release, completed-order knowledge arrives after it, and the loop carries later knowledge back into earlier decisions.</p>
  </div>
}

function LinkedRecords() {
  return <div className="fl-records">
    <header><p className="press-kicker">One record, linked records</p><h3>The garment record stays the source of truth.</h3>
      <p>Later layers add their own records and link them to the confirmed garment revision. Each keeps its identity and provenance. A changed approval subject sends the decision back for re-evaluation. The CGR is not a replacement for the factory’s ERP database.</p></header>
    <ol className="fl-chain">{linkedRecords.map((r) => <li key={r.name} data-layer={r.layer}><b>{r.name}</b><span>{r.sub}</span></li>)}</ol>
    <ol className="fl-loop-text" aria-label="The closed loop, step by step">{loopSteps.map((s, i) => <li key={s}><span>{String(i + 1).padStart(2, '0')}</span>{s}</li>)}</ol>
  </div>
}

function LayerDetails() {
  // Bodies render on first open: the closed list stays light, and an opened entry keeps its content.
  const [seen, setSeen] = useState<Set<number>>(() => new Set())
  useEffect(() => {
    const open = (id: string) => { const L = layers.find((x) => 'layer-' + x.slug === id); if (L) setSeen((s) => new Set(s).add(L.n)) }
    if (typeof window !== 'undefined') open(window.location.hash.slice(1))
    const onHash = () => open(window.location.hash.slice(1))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return <div className="fl-details">
    <header><p className="press-kicker">For technical evaluators</p><h3>Each layer: its question, its boundaries, its evidence.</h3></header>
    {layers.map((L) => <details key={L.n} className="fl-detail" id={'layer-' + L.slug} onToggle={(e) => { if ((e.currentTarget as HTMLDetailsElement).open) setSeen((s) => s.has(L.n) ? s : new Set(s).add(L.n)) }}>
      <summary><span className="fl-detail-n">{'0' + L.n}</span><span className="fl-detail-h"><b>{L.name}</b><small>Versions {L.versions} · {L.status}</small></span><span className="fl-detail-q">{L.question}</span></summary>
      {seen.has(L.n) && <div className="fl-detail-body">
        <p>{L.role}</p>
        <ul className="fl-caps">{L.capabilities.map((c) => <li key={c}>{c}</li>)}</ul>
        <dl className="fl-roles">
          <div><dt>AI proposes</dt><dd>{L.ai}</dd></div>
          <div><dt>Software calculates</dt><dd>{L.deterministic}</dd></div>
          <div><dt>Independent check</dt><dd>{L.verify}</dd></div>
          <div><dt>People approve</dt><dd>{L.human}</dd></div>
          <div><dt>Physical validation</dt><dd>{L.physical}</dd></div>
        </dl>
        <dl className="fl-truth">
          <div><dt>Already done by others</dt><dd>{L.precedent}</dd></div>
          <div><dt>Not yet validated</dt><dd>{L.unvalidated}</dd></div>
          <div><dt>What would qualify it</dt><dd>{L.qualify}</dd></div>
          <div><dt>SDG mechanism (proposed)</dt><dd>{L.sdg}</dd></div>
        </dl>
        <p className="fl-metrics"><b>Proposed metrics:</b> {L.metrics.join(' · ')}</p>
        <p className="fl-ev">Evidence: {L.evidence.map((id) => <button key={id} type="button" onClick={() => reveal(id)}>{id}</button>)}
          <a className="press-link" href="#research" onClick={() => window.dispatchEvent(new CustomEvent('ev-layer', { detail: L.n }))}>All layer {L.n} evidence <ArrowUpRight size={14} aria-hidden="true" /></a></p>
      </div>}
    </details>)}
  </div>
}
