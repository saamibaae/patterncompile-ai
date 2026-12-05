import { useState } from 'react'
import { familyDrawings, SmallFlat } from './PressDrawings'
import type { Family } from './PressDrawings'
import { CutInk, cutBox } from '../film/CutInk'
import type { CutPiece } from '../film/CutInk'
import { Flat } from '../film/Flat'

const teePieces: [string, CutPiece][] = [['Front and back', 'front'], ['Set-in sleeve', 'sleeve'], ['Rib neckband', 'band']]

/** What a later family could reuse from the tee rules, and what it would need new. Planned, nothing built. */
const reuse: Record<Family, { carries: string; needs: string }> = {
  tee: { carries: 'Body block, set-in sleeve cap, rib band rule, seam allowances, the release gate.', needs: 'Physical validation of this one tee first.' },
  trousers: { carries: 'Band rule for the waistband, seam allowances, the release gate.', needs: 'Crotch curve, fly and leg rules, woven ease, its own checks.' },
  shirt: { carries: 'Set-in sleeve cap rule, band rule for cuffs, the release gate.', needs: 'Collar stand, placket, yoke, woven ease, its own checks.' },
  intimates: { carries: 'Band rule for elastic channels, the release gate.', needs: 'Gusset, high-stretch ease, fine-gauge seams, its own checks.' },
}

const families = Object.keys(familyDrawings) as Family[]

export function ComponentGallery() {
  const [family, setFamily] = useState<Family>('tee')
  const drawing = familyDrawings[family]

  return <section className="press-section family-section" id="families" aria-labelledby="family-title">
    <div className="press-wrap">
      <header className="chapter-heading">
        <p className="press-kicker">Component architecture</p>
        <h2 id="family-title">One compiler.<br /><em>Many garment families.</em></h2>
        <p>The first validation covers one adult short-sleeve, set-in crew-neck tee. Each new family requires its own cleared blocks, material assumptions, digital checks and physical validation.</p>
      </header>
      <div className="family-exhibit">
        <div className="family-picker press-switch" role="group" aria-label="Prepared garment families">
          {families.map((id) => <button key={id} type="button" aria-pressed={family === id} onClick={() => setFamily(id)}>
            <SmallFlat family={id} /><span>{familyDrawings[id].label}</span>
          </button>)}
        </div>
        <figure className="family-board">
          <div className="plate-heading"><span>{drawing.label}</span><span>{family === 'tee' ? 'INITIAL VALIDATION PATH' : 'PLANNED EXPANSION'}</span></div>
          <div className="family-art" key={family}>
            {family === 'tee'
              ? <svg viewBox="-430 -20 860 730" aria-hidden="true" className="family-flat"><Flat /></svg>
              : <SmallFlat family={family} />}
            <span className="family-connector" aria-hidden="true"><svg viewBox="0 0 68 88"><path d="M0 44h64M24 44V12h40M24 44v32h40m-8-71 8 7-8 7m0 18 8 7-8 7m0 18 8 7-8 7" /></svg></span>
            <div className="family-components">
              {family === 'tee'
                ? teePieces.map(([name, piece]) => {
                  const [x, y, w, h] = cutBox[piece]
                  const side = 760 // one scale for all three, so the pieces stay in proportion
                  return <div key={name}>
                    <svg viewBox={(x + w / 2 - side / 2) + ' ' + (y + h - side + 20) + ' ' + side + ' ' + side} aria-hidden="true"><CutInk piece={piece} /></svg>
                    <span>{name}</span>
                  </div>
                })
                : drawing.pieces.map(([name, shape]) => <div key={name}>
                  <svg viewBox="-3 0 96 105" aria-hidden="true"><path className="plate-outline" d={shape} /><path className="plate-guide" d="M1 98h88" /></svg>
                  <span>{name}</span>
                </div>)}
            </div>
          </div>
          <dl className="family-reuse">
            <div><dt>{family === 'tee' ? 'Rules in the first build' : 'Could carry over'}</dt><dd>{reuse[family].carries}</dd></div>
            <div><dt>{family === 'tee' ? 'Before any expansion' : 'Would need new'}</dt><dd>{reuse[family].needs}</dd></div>
          </dl>
          <figcaption>{family === 'tee' ? 'Pieces drawn to proportion from the same geometry as the film above. New or ambiguous construction goes to expert review.' : 'Planned, not built. Each family needs its own evidence, rules and independent validation. Unknown construction goes to expert review.'}</figcaption>
        </figure>
      </div>
    </div>
  </section>
}
