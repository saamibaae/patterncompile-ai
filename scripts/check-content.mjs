// Fails the build when the prepared scenario or the commercial model drifts from the published figures,
// or when a retired claim reappears in the site source. No dependencies; needs Node type stripping (Node 22.18+).
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const rootUrl = new URL('..', import.meta.url)
const root = fileURLToPath(rootUrl)
const { st014, chestHold, sleeveHold, bodyCheck, gradingIncrements, gradingFlagIndex } = await import(new URL('src/content/prepared.ts', rootUrl).href)
const { results, published } = await import(new URL('src/content/commercial.ts', rootUrl).href)
const failures = []
const expect = (label, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) failures.push(label + ': got ' + JSON.stringify(got) + ', expected ' + JSON.stringify(want)) }

expect('chest from target', chestHold.fromTarget, 10)
expect('chest above upper limit', chestHold.aboveUpperLimit, 5)
expect('sleeve from target', sleeveHold.fromTarget, 8)
expect('sleeve above upper limit', sleeveHold.aboveUpperLimit, 3)
expect('body within tolerance', bodyCheck.withinTolerance, true)
expect('grading increments', gradingIncrements, [20, 20, 25, 20])
expect('grading flag index', gradingFlagIndex, 2)
expect('revision B body', st014.body.revB, 690)
expect('revision B sleeve', st014.sleeve.revB, 205)
for (const id of Object.keys(published)) for (const key of Object.keys(published[id])) expect(id + ' ' + key, results[id][key], published[id][key])

// Five-layer vision: names, version families, module names, evidence links, sequencing.
const { layers, story, landscape, disclosure } = await import(new URL('src/content/layers.ts', rootUrl).href)
const { evidence, moduleNames } = await import(new URL('src/content/evidence.ts', rootUrl).href)
expect('layer names', layers.map((l) => l.name), ['Garment Intelligence', 'Production Decision Support', 'Resource and Quality Intelligence', 'Order Lifecycle Intelligence', 'Closed-Loop Factory Intelligence'])
expect('layer versions', layers.map((l) => l.versions), ['3.0–4.0', '5.0–8.0', '9.0–12.0', '13.0–15.0', '16.0–20.0'])
expect('V3 module names', moduleNames.slice(1), ['Specification Intelligence', 'Sample Verification Intelligence', 'Cost Intelligence', 'Grading and Measurement Intelligence', 'Fabric and Consumption Intelligence', 'Generalized Pattern Engineering Intelligence'])
expect('only layer 1 has a static exhibit', layers.map((l) => l.status === 'Static exhibit available'), [true, false, false, false, false])
const ids = new Set()
for (const e of evidence) { if (ids.has(e.id)) failures.push('duplicate evidence id ' + e.id); ids.add(e.id) }
for (const l of layers) for (const id of l.evidence) if (!ids.has(id)) failures.push('layer ' + l.n + ' cites missing evidence ' + id)
for (const r of landscape) for (const id of r.refs) if (!ids.has(id)) failures.push('landscape cites missing evidence ' + id)
const marks = story.flatMap((a) => a.events.map((e) => e.mark))
if (marks.indexOf('approve') !== marks.lastIndexOf('approve') || story.findIndex((a) => a.events.some((e) => e.mark === 'approve')) !== 4) failures.push('story: only the act-5 rule may be approved')
const act5 = story[4].events.map((e) => e.mark)
if (act5.indexOf('approve') < act5.indexOf('note')) failures.push('story: rule approved before its evaluation')
if (!/not implemented systems/.test(disclosure)) failures.push('disclosure weakened')

const banned = [
  [/(?<![\d,])15,000/, 'retired BDT 15,000 site price'],
  [/\b3,000\s*(?:to|–|-)\s*5,000/, 'retired BDT 3,000 to 5,000 entry price'],
  [/\b81\s?%/, '81% headline'],
  [/Padma|Team Group|Inspectorio/, 'unverified lead'],
  [/\b210 mm\b|Sleeve 210|'210'/, 'v2 sleeve length 210'],
  [/\bROI\b/, 'ROI claim'],
  [/production-ready|industrially certified|fully autonomous|guaranteed savings|real-time factory intelligence|deployed AI|validated by factories/i, 'banned maturity claim'],
  [/defect reduction of (about )?35|35\s?% (fewer )?defect/i, 'unreconciled DMAIC 35% figure'],
]
function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name)
    return statSync(p).isDirectory() ? walk(p) : /\.(tsx?|css|html)$/.test(name) ? [p] : []
  })
}
for (const file of [...walk(root + 'src'), root + 'index.html']) {
  const text = readFileSync(file, 'utf8')
  for (const [re, label] of banned) if (re.test(text)) failures.push(file.replace(root, '') + ': ' + label)
  // The pilot fee covers the whole 60-day pilot; it must never read as a monthly price.
  for (const m of text.matchAll(/25,000|pricing\.pilot\)/g)) {
    const near = text.slice(Math.max(0, m.index - 120), m.index + 120)
    if (!/60-day/.test(near)) failures.push(file.replace(root, '') + ': pilot price without its 60-day period')
  }
  if (/narrow, qualified scope|one measured jersey lot/i.test(text)) failures.push(file.replace(root, '') + ': validation scope worded as already qualified')
}
if (failures.length) { console.error('check-content failed:\n - ' + failures.join('\n - ')); process.exit(1) }
console.log('check-content: scenario and commercial figures match; no retired claims in src')
