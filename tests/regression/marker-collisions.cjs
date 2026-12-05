// Marker collision test: renders the real SVG at progress 0..1 (1% steps, both directions)
// and checks the transformed piece outlines for intersection, clearance and roll containment.
const { chromium } = require('playwright')
;(async () => {
  const b = await chromium.launch()
  const pg = await b.newPage({ viewport: { width: Number(process.argv[2] || 1440), height: 900 } })
  await pg.goto((process.env.BASE_URL || 'http://localhost:4173/') + '#impact')
  await pg.waitForSelector('.marker-film .marker-plot .plate-outline')
  await pg.evaluate(() => { const f = document.querySelector('.marker-film'); const btn = [...f.querySelectorAll('button')].find(x => x.textContent === 'Baseline'); btn.click(); f.style.transition = 'none' })
  const steps = []
  for (let i = 0; i <= 100; i++) steps.push(i / 100)
  for (let i = 99; i >= 0; i--) steps.push(i / 100)
  const res = await pg.evaluate(async (steps) => {
    const f = document.querySelector('.marker-film')
    const svg = f.querySelector('.marker-plot')
    const roll = svg.querySelector('.marker-roll')
    const rb = { x: +roll.getAttribute('x'), y: +roll.getAttribute('y'), w: +roll.getAttribute('width'), h: +roll.getAttribute('height') }
    const out = []
    const segX = (a, b, c, d) => {
      const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])
      return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0
    }
    const inside = (pt, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi) c = !c } return c }
    const dist = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1]; const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy) }
    for (const p of steps) {
      f.style.setProperty('--marker-progress', String(p))
      await new Promise(r => requestAnimationFrame(r))
      const polys = [...svg.querySelectorAll('.plate-outline')].map(path => {
        const m = svg.getScreenCTM().inverse().multiply(path.getScreenCTM()), L = path.getTotalLength(), pts = []
        for (let i = 0; i < 160; i++) { const q = path.getPointAtLength(L * i / 160); pts.push([m.a * q.x + m.c * q.y + m.e, m.b * q.x + m.d * q.y + m.f]) }
        return pts
      })
      // CTM of the root svg's own viewBox scaling is included; divide back to user units
      const root = svg.getCTM ? svg.getScreenCTM() : null
      let hits = 0, minGap = 1e9, outOfRoll = 0
      for (let i = 0; i < polys.length; i++) for (let j = i + 1; j < polys.length; j++) {
        const A = polys[i], B = polys[j]
        let x = false
        for (let s = 0; s < A.length && !x; s++) for (let t = 0; t < B.length && !x; t++) if (segX(A[s], A[(s + 1) % A.length], B[t], B[(t + 1) % B.length])) x = true
        if (!x && (inside(A[0], B) || inside(B[0], A))) x = true
        if (x) hits++
        for (const pt of A) for (let t = 0; t < B.length; t++) minGap = Math.min(minGap, dist(pt, B[t], B[(t + 1) % B.length]))
      }
      let maxX = -1e9
      for (const A of polys) for (const [x, y] of A) { maxX = Math.max(maxX, x); if (x < rb.x || x > rb.x + rb.w || y < rb.y || y > rb.y + rb.h) outOfRoll++ }
      const edge = svg.querySelector('.marker-cut-edge path'); const em = svg.getScreenCTM().inverse().multiply(edge.getScreenCTM()); const e0 = edge.getPointAtLength(0)
      const edgeX = em.a * e0.x + em.c * e0.y + em.e
      const occ = svg.querySelector('.marker-occupied-length').getBoundingClientRect()
      const sv = svg.getBoundingClientRect(); const vb = svg.viewBox.baseVal
      const occEnd = (occ.right - sv.left) * vb.width / sv.width
      const ys = polys.slice(2).map(A => Math.min(...A.map(q => q[1])).toFixed(1)).join('/');
      out.push({ p, ys, hits, minGap: +minGap.toFixed(2), outOfRoll, maxX: +maxX.toFixed(1), edgeX: +edgeX.toFixed(1), occEnd: +occEnd.toFixed(1) })
    }
    return out
  }, steps)
  const bad = res.filter(r => r.hits || r.outOfRoll || r.edgeX < r.maxX || Math.abs(r.occEnd - r.edgeX) > 4)
  console.log('states', res.length, 'bad', bad.length, 'minGap(units, 1u=5mm)', Math.min(...res.map(r => r.minGap)))
  console.log(JSON.stringify(res.filter((_, i) => i % 20 === 0)))
  if (bad.length) { console.log('BAD', JSON.stringify(bad.slice(0, 8))); process.exitCode = 1 }
  await pg.screenshot({ path: '/tmp/shots/marker-end.png', clip: await pg.evaluate(() => { const r = document.querySelector('.marker-film').getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height } }) }).catch(() => {})
  await b.close()
})()
