// Regenerates docs/EVIDENCE_INVENTORY.md from src/content/evidence.ts. Totals and tables come from the data;
// the hand-written reconciliation section (from "## Reconciliation" on) is kept as it is. Node 22.18+ (type stripping).
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const { evidence, categories, kinds, statuses, layersOf } = await import(root + 'src/content/evidence.ts')
const { layers } = await import(root + 'src/content/layers.ts')
const file = root + 'docs/EVIDENCE_INVENTORY.md'
const old = readFileSync(file, 'utf8')
const tail = old.slice(old.indexOf('## Reconciliation'))
const n = (f) => evidence.filter(f).length
const mods = (e) => e.modules.map((m) => (m === 0 ? 'CGR' : 'M0' + m)).join(', ')
const cell = (s) => String(s).replace(/\|/g, '\\|')
let out = `# Evidence inventory (Research & Evidence Centre, five-layer edition)

This file mirrors the register shown at [patterncompile-ai.vercel.app/#research](https://patterncompile-ai.vercel.app/#research). The site reads the same data from \`src/content/evidence.ts\`; the counts and tables below are generated from that file by \`node scripts/evidence-inventory.mjs\`, not typed by hand.

**Totals:** ${evidence.length} entries; ${n((e) => e.kind !== 'project')} external sources; ${n((e) => e.kind === 'peer')} peer-reviewed; ${n((e) => e.status === 'checked')} with the source opened and checked; ${n((e) => e.status === 'abstract')} abstract only; ${n((e) => e.status === 'carried')} carried from earlier research rounds and not re-read; ${n((e) => e.status === 'model')} project hypotheses or plans, labelled as such.

**By product layer** (one entry can support several layers and is counted once per layer): ${layers.map((L) => `L${L.n} ${L.name} ${n((e) => layersOf(e).includes(L.n))}`).join('; ')}.

**Rules.** Nothing here is a measured PatternCompile-AI result. Vendor claims are vendor-reported. Project entries (status "Project hypothesis") are assumptions or plans. Every entry keeps its limits on the site.

## Status labels

${Object.entries(statuses).map(([k, v]) => `- **${v.name}** (\`${k}\`): ${v.note}`).join('\n')}

## Evidence types

${Object.entries(kinds).map(([k, v]) => `- \`${k}\`: ${v}`).join('\n')}
`
for (const [c, { name }] of Object.entries(categories)) {
  const rows = evidence.filter((e) => e.cat === c)
  out += `\n## ${c}. ${name} (${rows.length})\n\n| ID | Source | Type | Status | Modules | Layers | Locator | Origin |\n|---|---|---|---|---|---|---|---|\n`
  for (const e of rows) out += `| ${e.id} | ${e.url ? `[${cell(e.title)}](${e.url})` : cell(e.title)}, ${cell(e.by)}, ${e.year} | ${kinds[e.kind]} | ${statuses[e.status].name} | ${mods(e)} | ${layersOf(e).map((l) => 'L' + l).join(', ')} | ${cell(e.locator ?? '')} | ${cell(e.ref)} |\n`
}
writeFileSync(file, out + '\n' + tail)
console.log('evidence inventory:', evidence.length, 'entries')
