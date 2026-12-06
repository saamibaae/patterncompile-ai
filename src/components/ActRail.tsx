import { useEffect, useState } from 'react'

// Eight chapters of the story. Sections that are not listed (the sample room,
// market, business case and research register) stay inside the act before them.
const acts = [
  { id: 'overview', numeral: 'I', name: 'Garment' },
  { id: 'record', numeral: 'II', name: 'Record' },
  { id: 'bench', numeral: 'III', name: 'Stations' },
  { id: 'review', numeral: 'IV', name: 'Verify' },
  { id: 'layers', numeral: 'V', name: 'Layers' },
  { id: 'lifecycle', numeral: 'VI', name: 'Lifecycle' },
  { id: 'economics', numeral: 'VII', name: 'Economics' },
  { id: 'research', numeral: 'VIII', name: 'Research' },
  { id: 'impact', numeral: 'IX', name: 'Material' },
  { id: 'finale', numeral: 'X', name: 'Finale' },
] as const

export function ActRail() {
  const [active, setActive] = useState(0)
  const [inFilm, setInFilm] = useState(true)

  useEffect(() => {
    let raf = 0
    function measure() {
      raf = 0
      const line = window.innerHeight * .42
      let next = 0
      acts.forEach(({ id }, index) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        if (top !== undefined && top <= line) next = index
      })
      setActive(next)
      // The film carries its own stage bar, so the rail steps aside while it plays.
      const film = document.querySelector('.film')
      setInFilm(film ? film.getBoundingClientRect().bottom > window.innerHeight * .6 : false)
    }
    function schedule() {
      if (!raf) raf = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return <nav className="act-rail" aria-label="Story chapters" data-in-film={inFilm}>
    <ol>
      {acts.map(({ id, numeral, name }, index) => <li key={id}>
        <a href={'#' + id} aria-current={index === active ? 'location' : undefined} data-active={index === active}>
          <span className="act-numeral" aria-hidden="true">{numeral}</span>
          <span className="act-name"><span className="sr-only">Act {numeral}: </span>{name}</span>
        </a>
      </li>)}
    </ol>
  </nav>
}
