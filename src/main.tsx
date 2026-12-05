import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import './styles.css'
import './directors-cut.css'
import './black-label.css'
import './final-ascension.css'
import './film/film.css'
import './film/ascension.css'
import './sections.css'
import './economics.css'

// The build-time shell may already be playing the hero entrance; carry its elapsed time over.
const fcp = performance.getEntriesByType('paint').find((entry) => entry.name === 'first-contentful-paint')?.startTime
if (fcp !== undefined) document.documentElement.style.setProperty('--hero-t', -Math.round(performance.now() - fcp) + 'ms')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
