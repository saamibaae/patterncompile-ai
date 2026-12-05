import { useState } from 'react'
import { familyDrawings, SmallFlat } from './PressDrawings'
import type { Family } from './PressDrawings'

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
            <SmallFlat family={family} />
            <span className="family-connector" aria-hidden="true"><svg viewBox="0 0 68 88"><path d="M0 44h64M24 44V12h40M24 44v32h40m-8-71 8 7-8 7m0 18 8 7-8 7m0 18 8 7-8 7" /></svg></span>
            <div className="family-components">
              {drawing.pieces.map(([name, shape]) => <div key={name}>
                <svg viewBox="-3 0 96 105" aria-hidden="true"><path className="plate-outline" d={shape} /><path className="plate-guide" d="M1 98h88" /></svg>
                <span>{name}</span>
              </div>)}
            </div>
          </div>
          <figcaption>{family === 'tee' ? 'Sweater neck and sleeve structures are future candidates. New or ambiguous construction requires expert review.' : 'Future family. Qualification requires family-specific evidence, construction rules and independent validation. Unknown topology routes to expert review.'}</figcaption>
        </figure>
      </div>
    </div>
  </section>
}
