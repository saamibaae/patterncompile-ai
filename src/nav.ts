/**
 * Destination navigation for the landing page.
 *
 * Manual scrolling stays native, so the pinned film plays at the visitor's
 * pace. Clicks on in-page links, chapter controls and film stage buttons go
 * through here instead:
 *   - short hops (about one screen) glide in 250 to 450 ms, so adjacent film
 *     beats still morph into each other;
 *   - longer jumps cut through a brief veil tinted with the destination's own
 *     background (about 140 ms in, 220 ms out), so the visitor never watches
 *     thousands of pixels of film race past;
 *   - every new request, wheel, touch or key press interrupts the previous one;
 *   - reduced motion jumps instantly.
 */
import { toGlobal } from './film/ascension'

const GLIDE_LIMIT = 1.25 // viewports
const VEIL_IN = 140
const VEIL_OUT = 220

let token = 0
let raf = 0
let veilTimer = 0

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const easeInOut = (t: number) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

function veil() {
  let el = document.getElementById('nav-veil')
  if (!el) {
    el = document.createElement('div')
    el.id = 'nav-veil'
    el.setAttribute('aria-hidden', 'true')
    document.body.appendChild(el)
  }
  return el
}

function stop() {
  token += 1
  cancelAnimationFrame(raf)
  window.clearTimeout(veilTimer)
  raf = 0
}

/** Background colour the visitor will land on, used to tint the veil. */
function destinationTone(target: Element | null, y: number) {
  const film = document.querySelector<HTMLElement>('.film')
  if (film && target && film.contains(target)) {
    const stage = film.querySelector<HTMLElement>('.film-stage')
    const span = film.offsetHeight - (stage?.offsetHeight ?? window.innerHeight)
    const at = (y - (film.getBoundingClientRect().top + window.scrollY)) / Math.max(1, span)
    return at >= toGlobal(.566) ? '#ebe5d6' : '#0c140f'
  }
  let node: Element | null = target
  while (node && node !== document.body) {
    const bg = getComputedStyle(node).backgroundColor
    if (bg && bg !== 'transparent' && !bg.endsWith(', 0)')) return bg
    node = node.parentElement
  }
  return '#0c140f'
}

function onUserInput() {
  // Manual input always wins: drop the veil and leave the page where it is.
  if (!raf && !veilTimer) return
  stop()
  const el = document.getElementById('nav-veil')
  if (el) el.dataset.state = 'out'
}

let listening = false
function listen() {
  if (listening) return
  listening = true
  for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const) {
    window.addEventListener(type, onUserInput, { passive: true, capture: true })
  }
}

export function scrollTargetFor(el: Element) {
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
  return Math.max(0, el.getBoundingClientRect().top + window.scrollY - margin)
}

/** Navigate to a document position. Returns when the destination is in view. */
export function navigateTo(y: number, target: Element | null = null) {
  listen()
  stop()
  const max = document.documentElement.scrollHeight - window.innerHeight
  const to = Math.min(Math.max(0, y), Math.max(0, max))
  const from = window.scrollY
  const distance = Math.abs(to - from)
  const vh = window.innerHeight
  if (distance < 2) return
  if (reducedMotion()) {
    window.scrollTo({ top: to, behavior: 'instant' })
    return
  }

  const mine = token
  if (distance <= vh * GLIDE_LIMIT) {
    const duration = Math.min(450, Math.max(250, 250 + distance / vh * 160))
    const start = performance.now()
    const step = (now: number) => {
      if (mine !== token) return
      const t = Math.min(1, (now - start) / duration)
      window.scrollTo({ top: from + (to - from) * easeInOut(t), behavior: 'instant' })
      raf = t < 1 ? requestAnimationFrame(step) : 0
    }
    raf = requestAnimationFrame(step)
    return
  }

  const el = veil()
  el.style.setProperty('--veil', destinationTone(target, to))
  el.dataset.state = 'in'
  veilTimer = window.setTimeout(() => {
    if (mine !== token) return
    window.scrollTo({ top: to, behavior: 'instant' })
    // Two frames let the film and lazy chapters paint the destination under the veil.
    raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => {
        raf = 0
        if (mine !== token) return
        el.dataset.state = 'out'
        veilTimer = window.setTimeout(() => { veilTimer = 0 }, VEIL_OUT)
      })
    })
  }, VEIL_IN)
}

/** Navigate to an element on the landing page and record it in history. */
export function navigateToElement(el: Element, hash?: string) {
  if (hash && window.location.hash !== hash) history.pushState(null, '', hash)
  navigateTo(scrollTargetFor(el), el)
}

/**
 * Route clicks on same-page fragment links through the navigator.
 * Links that change the app route (#prototype) or have their own handler
 * (they call preventDefault first) are left alone.
 */
export function installLinkNavigation(skip: (hash: string) => boolean) {
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = (event.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
    if (!link) return
    const hash = link.getAttribute('href') ?? ''
    if (hash.length < 2 || skip(hash)) return
    const el = document.getElementById(hash.slice(1))
    if (!el) return
    event.preventDefault()
    navigateToElement(el, hash)
    // Keyboard activation also moves the reading position, as a native fragment link would.
    if (event.detail === 0) {
      const focusable = el instanceof HTMLElement && el.tabIndex >= 0 ? el : el.closest<HTMLElement>('section') ?? (el as HTMLElement)
      if (!focusable.hasAttribute('tabindex') && focusable.tabIndex < 0) focusable.setAttribute('tabindex', '-1')
      focusable.focus({ preventScroll: true })
    }
  }
  document.addEventListener('click', onClick)
  return () => document.removeEventListener('click', onClick)
}
