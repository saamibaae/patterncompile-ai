// Fails the build when the prepared scenario or the commercial model drifts from the published figures,
// or when a retired claim reappears in the site source. No dependencies; needs Node type stripping (Node 22.18+).
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const root = fileURLToPath(new URL('..', import.meta.url))
const { st014, chestHold, sleeveHold, bodyCheck, gradingIncrements, gradingFlagIndex } = await import(root + 'src/content/prepared.ts')
const { results, published } = await import(root + 'src/content/commercial.ts')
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

const banned = [
  [/(?<![\d,])15,000/, 'retired BDT 15,000 site price'],
  [/\b3,000\s*(?:to|–|-)\s*5,000/, 'retired BDT 3,000 to 5,000 entry price'],
  [/\b81\s?%/, '81% headline'],
  [/Padma|Team Group|Inspectorio/, 'unverified lead'],
  [/\b210 mm\b|Sleeve 210|'210'/, 'v2 sleeve length 210'],
  [/\bROI\b/, 'ROI claim'],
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
}
if (failures.length) { console.error('check-content failed:\n - ' + failures.join('\n - ')); process.exit(1) }
console.log('check-content: scenario and commercial figures match; no retired claims in src')
