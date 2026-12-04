import { useEffect, useState } from 'react'
import type { RefObject } from 'react'

function clamp01(value: number): number {
  if (value <= 0) return 0
  if (value >= 1) return 1
  return value
}

function mapRange(value: number, start: number, end: number): number {
  if (end <= start) return value >= end ? 1 : 0
  return clamp01((value - start) / (end - start))
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export type StoryChapter = 0 | 1 | 2 | 3

export const STORY_CHAPTER_SCROLL_PROGRESS: readonly [number, number, number, number] = [
  0.08,
  0.38,
  0.66,
  0.90,
]

function resolveChapter(p: number): StoryChapter {
  if (p < 0.27) return 0
  if (p < 0.55) return 1
  if (p < 0.80) return 2
  return 3
}

/**
 * Drives a sticky scroll-choreographed stage on desktop viewports (>= 900px) when
 * prefers-reduced-motion is not enabled. Writes normalized sub-progress CSS variables
 * directly to trackRef without triggering 60 Hz React re-renders.
 */
export function useScrollStage(trackRef: RefObject<HTMLElement | null>) {
  const [chapter, setChapter] = useState<StoryChapter>(0)
  const [isStatic, setIsStatic] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const narrow = window.matchMedia('(max-width: 899px)').matches
    return reduced || narrow
  })

  useEffect(() => {
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mqNarrow = window.matchMedia('(max-width: 899px)')

    const syncMode = () => {
      setIsStatic(mqReduce.matches || mqNarrow.matches)
    }

    syncMode()
    mqReduce.addEventListener('change', syncMode)
    mqNarrow.addEventListener('change', syncMode)
    return () => {
      mqReduce.removeEventListener('change', syncMode)
      mqNarrow.removeEventListener('change', syncMode)
    }
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track || isStatic) return

    let rafId = 0
    let active = true
    let lastChapter: StoryChapter = 0

    const writeProgress = () => {
      rafId = 0
      const rect = track.getBoundingClientRect()
      const scrollable = rect.height - window.innerHeight
      const p = scrollable > 0 ? clamp01(-rect.top / scrollable) : 0

      // Sub-timelines tuned to Scenes 02–05:
      // 0.00 -> 0.28: Deconstruct (0 -> 1)
      // 0.28 -> 0.56: Pattern Drafting annotations & docking (0 -> 1)
      // 0.56 -> 0.80: Verification caliper focus (0 -> 1), fades down entering Marker
      // 0.80 -> 1.00: Marker nesting layout (0 -> 1)
      const pExplode = easeInOutCubic(mapRange(p, 0.03, 0.25))
      const pDraft = easeInOutCubic(mapRange(p, 0.27, 0.50))
      const pVerifyIn = easeInOutCubic(mapRange(p, 0.54, 0.66))
      const pVerifyOut = easeInOutCubic(mapRange(p, 0.77, 0.84))
      const pVerify = clamp01(pVerifyIn * (1 - pVerifyOut))
      const pMarker = easeInOutCubic(mapRange(p, 0.78, 0.94))

      track.style.setProperty('--p', p.toFixed(4))
      track.style.setProperty('--p-explode', pExplode.toFixed(4))
      track.style.setProperty('--p-draft', pDraft.toFixed(4))
      track.style.setProperty('--p-verify', pVerify.toFixed(4))
      track.style.setProperty('--p-marker', pMarker.toFixed(4))

      const nextChapter = resolveChapter(p)
      if (nextChapter !== lastChapter) {
        lastChapter = nextChapter
        setChapter(nextChapter)
      }
    }

    const scheduleWrite = () => {
      if (!active || rafId !== 0) return
      rafId = window.requestAnimationFrame(writeProgress)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        active = entries.some((entry) => entry.isIntersecting)
        if (active) scheduleWrite()
      },
      { rootMargin: '200px 0px' },
    )

    observer.observe(track)
    writeProgress()
    window.addEventListener('scroll', scheduleWrite, { passive: true })
    window.addEventListener('resize', scheduleWrite, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', scheduleWrite)
      window.removeEventListener('resize', scheduleWrite)
      if (rafId !== 0) window.cancelAnimationFrame(rafId)
    }
  }, [trackRef, isStatic])

  const jumpToChapter = (target: StoryChapter) => {
    const track = trackRef.current
    if (!track) return
    if (isStatic) {
      const card = track.querySelector<HTMLElement>(`[data-chapter-card="${target}"]`)
      card?.scrollIntoView({ behavior: 'auto', block: 'start' })
      setChapter(target)
      return
    }
    const rect = track.getBoundingClientRect()
    const trackTop = window.scrollY + rect.top
    const scrollable = Math.max(0, rect.height - window.innerHeight)
    const targetY = trackTop + scrollable * STORY_CHAPTER_SCROLL_PROGRESS[target]
    window.scrollTo({ top: targetY, behavior: 'smooth' })
  }

  return { chapter, isStatic, jumpToChapter }
}

/**
 * Adds `data-visible="true"` once when an element enters the viewport,
 * or immediately when prefers-reduced-motion is enabled.
 */
export function useRevealOnScroll(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.setAttribute('data-visible', 'true')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.setAttribute('data-visible', 'true')
            observer.disconnect()
            break
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])
}
