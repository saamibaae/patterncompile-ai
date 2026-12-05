// Research navigation regression: desktop + mobile header, deep link, reload, back/forward, studio return, repeats, veil.
const { chromium } = require('playwright')
const URL = process.env.BASE_URL || 'http://localhost:4173/'
;(async () => {
  const b = await chromium.launch(); const out = { errs: [] }
  const where = (pg) => pg.evaluate(() => { const r = document.getElementById('research').getBoundingClientRect(); const f = document.getElementById('finale')?.getBoundingClientRect(); return { hash: location.hash, researchTop: Math.round(r.top), finaleInView: !!f && f.top < innerHeight && f.bottom > 0, current: document.querySelector('.header-nav a[aria-current]')?.textContent || null } })
  const sampleVeil = (pg) => pg.evaluate(() => new Promise((res) => { let max = 0; const t0 = performance.now(); const tick = () => { const v = document.getElementById('nav-veil'); if (v) max = Math.max(max, +getComputedStyle(v).opacity); if (performance.now() - t0 < 600) requestAnimationFrame(tick); else res(max) }; tick() }))
  for (const [w, h, mobile] of [[1440, 900, false], [390, 844, true]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h } }); const pg = await ctx.newPage()
    pg.on('pageerror', (e) => out.errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error') out.errs.push(m.text()) })
    await pg.goto(URL, { waitUntil: 'networkidle' }); await pg.waitForTimeout(1500)
    const r = {}
    const click = async () => {
      if (mobile) { await pg.click('.mobile-nav-toggle'); await pg.waitForTimeout(250); await pg.click('#mobile-nav-drawer a:has-text("Research")') }
      else await pg.click('.header-nav a:has-text("Research")')
    }
    const t0 = Date.now(); const vp = sampleVeil(pg); await click()
    await pg.waitForFunction(() => Math.abs(document.getElementById('research').getBoundingClientRect().top) < 140, null, { timeout: 3000 }); r.arriveMs = Date.now() - t0
    r.veilMax = await vp; await pg.waitForTimeout(500); r.first = await where(pg)
    await click(); await pg.waitForTimeout(700); r.repeat = await where(pg)
    await pg.reload({ waitUntil: 'networkidle' }); await pg.waitForTimeout(1800); r.reload = await where(pg)
    await pg.evaluate(() => document.querySelector('.header-nav a[href="#economics"]').click()); await pg.waitForTimeout(1000)
    r.econ = await pg.evaluate(() => ({ hash: location.hash, top: Math.round(document.getElementById('economics').getBoundingClientRect().top) }))
    await pg.goBack(); await pg.waitForTimeout(1000); r.back = await where(pg)
    await pg.goForward(); await pg.waitForTimeout(1000); r.fwd = await pg.evaluate(() => ({ hash: location.hash, top: Math.round(document.getElementById('economics').getBoundingClientRect().top) }))
    const p2 = await ctx.newPage(); await p2.goto(URL + '#research', { waitUntil: 'networkidle' }); await p2.waitForTimeout(1800); r.deep = await where(p2)
    // Studio round trip from research
    await p2.evaluate(() => { location.hash = '#prototype' }); await p2.waitForTimeout(1500)
    await p2.evaluate(() => { history.back() }); await p2.waitForTimeout(2000); r.studioBack = await where(p2)
    out[w] = r; await ctx.close()
  }
  console.log(JSON.stringify(out, null, 1)); await b.close()
  // Assertions: Research lands at the top of #research every way it can be reached, never on the finale,
  // the navigation wash never fully covers the page, and nothing logs an error.
  const fails = []
  for (const w of ['1440', '390']) {
    const r = out[w]
    for (const k of ['first', 'repeat', 'reload', 'back', 'deep', 'studioBack']) {
      if (Math.abs(r[k].researchTop) > 140) fails.push(`${w} ${k}: #research top at ${r[k].researchTop}px`)
      if (r[k].finaleInView) fails.push(`${w} ${k}: finale in view`)
      if (r[k].hash !== '#research') fails.push(`${w} ${k}: hash ${r[k].hash}`)
    }
    if (r.veilMax >= .6) fails.push(`${w}: navigation wash reached ${r.veilMax}`)
    if (Math.abs(r.econ.top) > 140 || Math.abs(r.fwd.top) > 140) fails.push(`${w}: economics hop or forward missed`)
  }
  if (out.errs.length) fails.push('console errors: ' + out.errs.join(' | '))
  if (fails.length) { console.error('FAIL\n - ' + fails.join('\n - ')); process.exitCode = 1 } else console.log('research navigation: all checks passed')
})()
