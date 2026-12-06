// Five-layer chapter: header link, deep link + reload, plate stepper, layer evidence link, story tabs (mouse + keyboard), static fallbacks.
const { chromium } = require('playwright')
const BASE = process.env.BASE_URL || 'http://localhost:4173/'
const fail = []
const ok = (cond, msg) => { if (!cond) fail.push(msg) }
const near = async (p, id) => p.evaluate((id) => { const r = document.getElementById(id)?.getBoundingClientRect(); return r ? Math.abs(r.top) < 140 : false }, id)
;(async () => {
  const b = await chromium.launch()
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
  const errors = []; p.on('pageerror', (e) => errors.push(String(e)))
  await p.goto(BASE, { waitUntil: 'networkidle' })
  await p.click('.header-nav a[href="#layers"]'); await p.waitForTimeout(1500)
  ok(await near(p, 'layers'), 'header Five layers link does not reach #layers')
  ok(await p.$('.fl-film'), 'desktop should show the pinned plate sequence')
  for (const [k, label] of [[3, '03'], [6, 'Loop'], [0, 'Garment']]) {
    await p.click(`.fl-steps button:nth-child(${k + 1})`); await p.waitForTimeout(1300)
    const active = await p.$eval('.fl-steps button[aria-pressed="true"]', (b) => b.textContent)
    ok(active === label, `stepper ${label}: active is ${active}`)
  }
  await p.goto(BASE + '#lifecycle', { waitUntil: 'networkidle' }); await p.waitForTimeout(1800)
  ok(await near(p, 'lifecycle'), 'deep link #lifecycle not aligned')
  await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(1800)
  ok(await near(p, 'lifecycle'), 'reload at #lifecycle not aligned')
  await p.click('#st-tab-0'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight')
  ok(await p.$eval('#st-tab-2', (t) => t.getAttribute('aria-selected')) === 'true', 'story tabs: arrow keys do not move selection')
  ok(await p.evaluate(() => document.activeElement?.id) === 'st-tab-2', 'story tabs: focus does not follow')
  await p.click('#st-tab-4'); await p.waitForTimeout(800)
  const tags = await p.$$eval('#st-panel .st-mark', (els) => els.map((e) => e.textContent))
  ok(tags.findIndex((t) => t.startsWith('Approved')) > tags.findIndex((t) => t.startsWith('Designed')), 'act 5: approval shown before evaluation')
  await p.evaluate(() => { const d = document.getElementById('layer-resource'); d.open = true; d.scrollIntoView() })
  await p.click('#layer-resource .fl-ev a'); await p.waitForTimeout(2200)
  const count = await p.$eval('.ev-count', (e) => e.textContent)
  ok(/Layer 03/.test(count), 'layer evidence link did not filter the register: ' + count)
  ok(await p.$('.ev-layer-summary'), 'layer summary missing')
  await p.goto(BASE + '#layers', { waitUntil: 'networkidle' }); await p.waitForTimeout(800)
  await p.goBack(); await p.waitForTimeout(800); await p.goForward(); await p.waitForTimeout(1500)
  ok(errors.length === 0, 'page errors: ' + errors.join(' | '))
  for (const [vp, rm] of [[{ width: 390, height: 844 }, 'no-preference'], [{ width: 1440, height: 900 }, 'reduce']]) {
    const q = await b.newPage({ viewport: vp, reducedMotion: rm })
    await q.goto(BASE + '#layers', { waitUntil: 'networkidle' }); await q.waitForTimeout(1200)
    ok(!(await q.$('.fl-film')) && (await q.$('.fl-static')), `static fallback missing at ${vp.width} ${rm}`)
    await q.close()
  }
  await b.close()
  if (fail.length) { console.error('five-layers FAILED:\n - ' + fail.join('\n - ')); process.exit(1) }
  console.log('five-layers: header link, stepper, deep link, reload, history, story tabs and sequencing, layer evidence filter, static fallbacks OK')
})()
