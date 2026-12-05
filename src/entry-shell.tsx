import { renderToString } from 'react-dom/server'
import { App } from './App'

/**
 * Build-time shell: the landing page's first screen as static HTML, so the headline and lede
 * paint before the script runs. It is replaced (not hydrated) when the app mounts.
 */
export function render() {
  return renderToString(<App />)
}
