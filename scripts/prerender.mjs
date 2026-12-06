// Inject the build-time shell (src/entry-shell.tsx) into dist/index.html.
// The app mounts with createRoot, which replaces the shell; nothing is hydrated.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const rootUrl = new URL('..', import.meta.url)
const root = fileURLToPath(rootUrl)
const { render } = await import(new URL('dist-shell/entry-shell.js', rootUrl).href)
// Lazy chapters render their fallback; drop React's dev note about it (it names build paths).
const html = render().replace(/<template data-msg="[^"]*"[^>]*><\/template>/g, '')
if (html.includes('data-msg=')) throw new Error('unexpected React server message left in the shell')
const file = root + 'dist/index.html'
const page = readFileSync(file, 'utf8')
if (!page.includes('<div id="root"></div>')) throw new Error('root container not found in dist/index.html')
// Studio deep links skip the landing shell, so it never flashes before Pattern Studio mounts.
const guard = '<script>if (location.hash === "#prototype") document.documentElement.dataset.route = "studio"</script>' +
  '<style>[data-route="studio"] [data-shell] { visibility: hidden }</style>'
writeFileSync(file, page
  .replace('</head>', guard + '\n  </head>')
  .replace('<div id="root"></div>', '<div id="root"><div data-shell style="display:contents">' + html + '</div></div>'))
rmSync(root + 'dist-shell', { recursive: true, force: true })
console.log('prerendered shell: ' + (html.length / 1024).toFixed(1) + ' KiB')
