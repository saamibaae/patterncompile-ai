import { useDeferredValue, useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, Search } from 'lucide-react'
import { architectureDocUrl, repositoryUrl, roadmapDocUrl, rulebookUrl } from '../links'
import { categories, evidence, kinds, layersOf, moduleNames, statuses } from '../content/evidence'
import { layers } from '../content/layers'
import type { Category, Evidence, Status } from '../content/evidence'
import { navigateToElement, whenMounted } from '../nav'
import '../research.css'

export const industryCaseUrl = 'https://eujournal.org/index.php/esj/article/view/12685'
export const tradeSourceUrl = 'https://bgmea.com.bd/page/Export_Performance'
export const evidenceDocUrl = `${repositoryUrl}/blob/main/docs/EVIDENCE_INVENTORY.md`

const total = evidence.length
const PREVIEW = 12
const tally = (pick: (e: Evidence) => boolean) => evidence.filter(pick).length
const external = tally((e) => e.kind !== 'project')
const peer = tally((e) => e.kind === 'peer')
const checked = tally((e) => e.status === 'checked')
const hypotheses = tally((e) => e.status === 'model')
const peerAbstract = tally((e) => e.kind === 'peer' && e.status === 'abstract')
const abstractOnly = tally((e) => e.status === 'abstract')
const carried = tally((e) => e.status === 'carried')

const keyFindings = [
  { id: 'B1', figure: '26 · 55 · 19 %', line: 'of 223 Bangladesh suppliers said buyers often, sometimes or never change specifications after production starts (2016–17).' },
  { id: 'B2', figure: '1,340 ratings', line: 'of 35 buyers name tech-pack accuracy and changing specifications as causes of delay and cost (global, 2025).' },
  { id: 'B3', figure: '25 vs 14 days', line: 'for one size set that failed first approval on incorrect measurements, in a 73,890-piece order.' },
  { id: 'B6', figure: 'Digital ≠ sewn', line: 'a virtual fit looked acceptable while the sewn jacket could not close. Physical gates stay.' },
] as const

const roles = [
  ['AI proposes', 'Reads tables and scans, normalises measurement names, parses buyer comments, suggests visible cues on flats. Abstains when unsure.', 'Only where it beats a template baseline'],
  ['Software calculates', 'Units, tolerances, size progression, cost arithmetic, piece geometry, seam pairs, file fingerprints.', 'Exact and repeatable'],
  ['Independent check verifies', 'A separate verifier re-reads the exported file and the marker, built by a different person from the compiler.', 'Checks the file, not the model'],
  ['People confirm and approve', 'Every field, every correction, every release. An approval names the exact file it covers.', 'Authority never moves to the software'],
  ['Physical validation', 'Printed 100 mm square, a sewn sample measured, patternmaker sign-off. Fit and fabric are never inferred.', 'Required before any fit claim'],
] as const

const levels = [
  ['L1', 'Static concept · claimed today', 'Prepared illustrations: this site and Pattern Studio. Nothing runs.'],
  ['L2', 'Functional proof of concept', 'Each module runs end to end on prepared and synthetic data, with its limits written down.'],
  ['L3', 'Independently validated, defined scope', 'Passes stated thresholds on an independent, fingerprinted reference set.'],
  ['L4', 'Industrially validated, deployable', 'A real site on real documents, measured against its current process.'],
] as const

const feasibility = [
  ['Initial validation scope', 'One adult crew-neck knit tee, one garment block, one jersey fabric lot to be measured, and one rib material to be qualified. A prepared static exhibit is the only current maturity claim.'],
  ['Reusable architecture', 'One Confirmed Garment Record per style and revision. Later layers link records to it instead of copying values.'],
  ['AI kept apart from checking', 'Model proposals never reach a decision without deterministic checks and a person. Every AI capability has a baseline, an abstention rule and a metric.'],
  ['Independent verification', 'A separate verifier reads the exported artifact itself. Manual review is the fallback whenever coverage or confidence is missing.'],
  ['Data and physical evidence needed', 'Real tech packs with permission, measured samples, weighed waste, fabric tests. None exists in the project yet.'],
  ['Conditions for later layers', 'Layer 2 needs integration with a site’s CAD and planning exports; Layers 3–5 need authorised historical records and site qualification. Each opens only after the previous one is measured.'],
] as const

const catOrder = Object.keys(categories) as Category[]
const inCat = (e: Evidence, c: Category) => e.cat === c || (e.also?.includes(c) ?? false)

function Entry({ e, open, onToggle }: { e: Evidence; open: boolean; onToggle: (open: boolean) => void }) {
  return <details className="ev-entry" id={'ev-' + e.id} open={open} data-status={e.status} onToggle={(event) => onToggle((event.currentTarget as HTMLDetailsElement).open)}>
    <summary>
      <span className="ev-id" aria-hidden="true">{e.id}</span>
      <span className="ev-head"><span className="ev-title">{e.title}</span><small>{e.by} · {e.year}</small></span>
      <span className="ev-tags"><span className="ev-kind" data-kind={e.kind}>{kinds[e.kind]}</span><span className="ev-status" data-status={e.status}>{statuses[e.status].name}</span></span>
    </summary>
    <div className="ev-body">
      <dl>
        <div><dt>Finding</dt><dd>{e.finding}</dd></div>
        <div><dt>Why it matters here</dt><dd>{e.relevance}</dd></div>
        <div className="ev-limits"><dt>Limits</dt><dd>{e.limits}</dd></div>
      </dl>
      <p className="ev-meta">
        {e.locator && <span>Where: {e.locator}</span>}
        <span>Modules: {e.modules.map((m) => m === 0 ? 'Record' : '0' + m).join(', ')}</span>
        <span>Layers: {layersOf(e).map((n) => '0' + n).join(', ')}</span>
        <span>Register: {e.ref}</span>
        <span title={statuses[e.status].note}>{statuses[e.status].note}</span>
      </p>
      {e.url && <a className="press-link" href={e.url} target="_blank" rel="noreferrer">Open the source <ArrowUpRight size={15} aria-hidden="true" /></a>}
    </div>
  </details>
}

function EvidenceBrowser() {
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState<Category | 'all'>('all')
  const [mod, setMod] = useState(-1)
  const [layer, setLayer] = useState(0)
  const [status, setStatus] = useState<Status | 'all'>('all')
  const [opened, setOpened] = useState<Set<string>>(() => new Set())
  const [everything, setEverything] = useState(false)
  const deferred = useDeferredValue(query)
  const shown = useMemo(() => {
    const words = deferred.toLowerCase().split(/\s+/).filter(Boolean)
    return evidence.filter((e) => (cat === 'all' || inCat(e, cat)) && (mod < 0 || e.modules.includes(mod)) && (!layer || layersOf(e).includes(layer)) && (status === 'all' || e.status === status) &&
      words.every((w) => (e.id + ' ' + e.title + ' ' + e.by + ' ' + e.year + ' ' + e.finding + ' ' + e.relevance + ' ' + e.limits + ' ' + kinds[e.kind]).toLowerCase().includes(w)))
  }, [deferred, cat, mod, layer, status])
  const toggle = (id: string, open: boolean) => setOpened((prev) => { const next = new Set(prev); if (open) next.add(id); else next.delete(id); return next })
  const reset = () => { setQuery(''); setCat('all'); setMod(-1); setLayer(0); setStatus('all') }
  const filtered = shown.length !== total
  const visible = filtered || everything ? shown : shown.slice(0, PREVIEW)

  // A key-finding card asks for its entry: show it (whatever the filters), open it, then go to it.
  useEffect(() => {
    const onReveal = (event: Event) => {
      const id = (event as CustomEvent<string>).detail
      setQuery(''); setCat('all'); setMod(-1); setLayer(0); setStatus('all'); setEverything(true)
      setOpened((prev) => new Set(prev).add(id))
      whenMounted('ev-' + id, (el) => navigateToElement(el))
    }
    const onLayer = (event: Event) => {
      setQuery(''); setCat('all'); setMod(-1); setStatus('all'); setLayer((event as CustomEvent<number>).detail)
      whenMounted('evidence-register', (el) => navigateToElement(el))
    }
    window.addEventListener('ev-reveal', onReveal)
    window.addEventListener('ev-layer', onLayer)
    return () => { window.removeEventListener('ev-reveal', onReveal); window.removeEventListener('ev-layer', onLayer) }
  }, [])
  const L = layer ? layers[layer - 1] : null

  return <div className="ev-browser" id="evidence-register">
    <div className="ev-controls">
      <label className="ev-search"><Search size={16} aria-hidden="true" /><span className="sr-only">Search the evidence register</span>
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search titles, findings, limits…" /></label>
      <label className="ev-select"><span>Module</span>
        <select value={mod} onChange={(event) => setMod(Number(event.target.value))}>
          <option value={-1}>All modules</option>
          {moduleNames.map((name, i) => <option key={name} value={i}>{i === 0 ? name : '0' + i + ' ' + name}</option>)}
        </select></label>
      <label className="ev-select"><span>Status</span>
        <select value={status} onChange={(event) => setStatus(event.target.value as Status | 'all')}>
          <option value="all">Any status</option>
          {(Object.keys(statuses) as Status[]).map((s) => <option key={s} value={s}>{statuses[s].name}</option>)}
        </select></label>
    </div>
    <div className="ev-cats ev-layers" role="group" aria-label="Filter by product layer">
      <button type="button" aria-pressed={layer === 0} onClick={() => setLayer(0)}>All layers</button>
      {layers.map((x) => <button type="button" key={x.n} aria-pressed={layer === x.n} onClick={() => setLayer(x.n)} title={x.question}>
        <span aria-hidden="true">{'0' + x.n}</span> {x.name} <b>{tally((e) => layersOf(e).includes(x.n))}</b></button>)}
    </div>
    {L && <dl className="ev-layer-summary" aria-live="polite">
      <h4>Layer {'0' + L.n} · {L.name} · {L.question}</h4>
      <div><dt>Why the problem is credible</dt><dd>{L.role}</dd></div>
      <div><dt>What others already do</dt><dd>{L.precedent}</dd></div>
      <div><dt>What remains unvalidated</dt><dd>{L.unvalidated}</dd></div>
      <div><dt>Evidence that would qualify it</dt><dd>{L.qualify}</dd></div>
    </dl>}
    <div className="ev-cats" role="group" aria-label="Filter by research category">
      <button type="button" aria-pressed={cat === 'all'} onClick={() => setCat('all')}>All <b>{total}</b></button>
      {catOrder.map((c) => <button type="button" key={c} aria-pressed={cat === c} onClick={() => setCat(c)} title={categories[c].name}>
        <span aria-hidden="true">{c}</span> {categories[c].short} <b>{tally((e) => inCat(e, c))}</b></button>)}
    </div>
    <p className="ev-count" aria-live="polite">{shown.length === total ? `All ${total} entries` : `${shown.length} of ${total} entries`}{cat !== 'all' && ` · ${categories[cat].name}`}{L && ` · Layer 0${L.n}`}
      {(shown.length !== total) && <button type="button" className="ev-reset" onClick={reset}>Clear filters</button>}</p>
    <div className="ev-list">
      {visible.map((e) => <Entry key={e.id} e={e} open={opened.has(e.id)} onToggle={(open) => toggle(e.id, open)} />)}
      {visible.length < shown.length && <button type="button" className="ev-more" onClick={() => setEverything(true)} aria-controls="evidence-register">Show all {total} entries</button>}
      {shown.length === 0 && <p className="ev-empty">No entry matches. <button type="button" className="ev-reset" onClick={reset}>Clear filters</button></p>}
    </div>
  </div>
}

export function EvidenceRegister() {
  const openEntry = (id: string) => { window.dispatchEvent(new CustomEvent('ev-reveal', { detail: id })) }
  return <section className="press-section research-section" id="research" aria-labelledby="research-title">
    <span id="technology" className="press-anchor" aria-hidden="true" />
    <div className="press-wrap">
      <header className="chapter-heading">
        <p className="press-kicker">Research &amp; Evidence</p>
        <h2 id="research-title">Every claim,<br /><em>traced to its source.</em></h2>
        <p>One register behind the whole proposal, all five layers included: who said it, where, what it shows, and what it does not. Peer-reviewed research, standards, official sources, vendor claims and our own hypotheses are labelled differently and never mixed.</p>
      </header>

      <dl className="ev-stats">
        <div><dt>Register entries</dt><dd>{total}</dd></div>
        <div><dt>External sources</dt><dd>{external}</dd></div>
        <div><dt>Peer-reviewed</dt><dd>{peer}</dd></div>
        <div><dt>Source checked</dt><dd>{checked}</dd></div>
        <div><dt>Our hypotheses, labelled</dt><dd>{hypotheses}</dd></div>
      </dl>
      <p className="landscape-note">{abstractOnly} entries were read as abstract only ({peerAbstract} of them peer-reviewed), and {carried} are carried forward from earlier research without re-opening the source. Each entry shows its status.</p>

      <ol className="ev-keys" aria-label="Key findings">
        {keyFindings.map(({ id, figure, line }) => {
          const e = evidence.find((x) => x.id === id)!
          return <li key={id}>
            <p className="ev-key-figure">{figure}</p>
            <p>{line}</p>
            <p className="ev-key-src">{e.by.split(',')[0]} · {e.year}</p>
            <button type="button" className="press-link" onClick={() => openEntry(id)}>Entry {id}, with its limits <ArrowUpRight size={14} aria-hidden="true" /></button>
          </li>
        })}
      </ol>

      <div className="arch3" id="architecture">
        <header>
          <p className="press-kicker">Architecture · 3.0</p>
          <h3>One record in the middle. Clear duties around it.</h3>
          <p>PatternCompile-AI sits beside a factory’s CAD, ERP, PLM and quality tools. It does not replace them and holds no production authority.</p>
        </header>
        <div className="arch3-hub">
          <div className="arch3-core"><b>Confirmed Garment Record</b><span>one per style · every value confirmed by a person · linked to its source page · versioned by revision</span></div>
          <ol className="arch3-mods">{moduleNames.slice(1).map((name, i) => <li key={name}><span>0{i + 1}</span>{name}</li>)}</ol>
        </div>
        <ol className="arch3-roles">{roles.map(([who, what, rule]) => <li key={who}><b>{who}</b><span>{what}</span><i>{rule}</i></li>)}</ol>
        <ol className="arch3-levels" aria-label="Maturity levels">{levels.map(([level, when, what], i) => <li key={level} data-current={i === 0 ? 'true' : undefined}><b>{level}</b><span>{when}</span><p>{what}</p></li>)}</ol>
        <div className="press-actions"><a className="press-link" href={architectureDocUrl}>Architecture and dataset rights <ArrowUpRight size={15} aria-hidden="true" /></a></div>
      </div>

      <div className="ev-register-head">
        <h3>The evidence register</h3>
        <p>Search or filter by product layer, research area, module or how far a source was checked. One source can support several layers and appears once. Open an entry for its finding, its limits and a direct link.</p>
      </div>
      <EvidenceBrowser />
      <p className="ev-note">Excluded from the register: claims we could not open or verify (a vendor quality-platform capability seen only in search snippets, and two unconfirmed factory leads), and the headline defect figure of the DMAIC case study (L1), which the paper’s own reported rates do not reconcile. The full inventory, including merged duplicates and exclusions, is <a href={evidenceDocUrl}>in the repository</a>.</p>

      <div id="roadmap" className="roadmap ev-roadmap feasible">
        <h3>Feasibility is gated by evidence, not by a calendar.</h3>
        <p>The five layers describe product vision, not a commitment to build every capability in the competition sprint. Implementation scope for the authorised build window (from December 11 at noon) will be set after Round 1. What makes each step feasible:</p>
        <dl className="feasible-list">{feasibility.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <div className="press-actions"><a href={rulebookUrl} className="press-link">Official rulebook <ArrowUpRight size={15} aria-hidden="true" /></a><a href={roadmapDocUrl} className="press-link">Validation gates <ArrowUpRight size={15} aria-hidden="true" /></a></div>
      </div>
    </div>
  </section>
}
