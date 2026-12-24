import { POSTHOG_KEY } from './site'

type Props = Record<string, unknown>
type PostHog = typeof import('posthog-js').default

let ph: PostHog | undefined
const queue: [string, Props?][] = []

// Events fired before posthog-js has loaded are queued and flushed on load.
export function track(event: string, props?: Props) {
  if (ph) ph.capture(event, props)
  else queue.push([event, props])
}

export function initAnalytics() {
  if (import.meta.env.DEV) return // keep local dev out of the data
  const load = async () => {
    ph = (await import('posthog-js')).default
    ph.init(POSTHOG_KEY, {
      api_host: 'https://eu.i.posthog.com',
      ui_host: 'https://eu.posthog.com',
      cookieless_mode: 'always', // no cookies/storage, anonymous server-side hash
      autocapture: false,
      capture_pageview: true,
      capture_pageleave: true,
      disable_session_recording: true,
      disable_surveys: true,
      respect_dnt: true,
      capture_performance: { web_vitals: true }, // memory only under cookieless 'always'
      capture_exceptions: true,
    })
    queue.splice(0).forEach(([e, p]) => ph!.capture(e, p))
  }
  // after first paint, to keep LCP clean
  if (document.readyState === 'complete') load()
  else addEventListener('load', load, { once: true })

  observeViews()
  document.addEventListener('click', onClick)
  trackScrollDepth()
}

function observeViews() {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        track('section_viewed', { section: (e.target as HTMLElement).id })
        io.unobserve(e.target)
      }
    },
    // fires once a section reaches the top 60% of the viewport, so sections taller than the screen count too
    { rootMargin: '0px 0px -40% 0px' },
  )
  document.querySelectorAll('main [data-track-view]').forEach((s) => io.observe(s))
}

function onClick(ev: MouseEvent) {
  const a = (ev.target as Element).closest<HTMLAnchorElement>('a[href]')
  if (!a) return
  let where = a.closest('section')?.id || 'page'
  if (a.closest('header.nav')) where = 'nav'
  else if (a.closest('footer')) where = 'footer'
  const label = a.textContent?.trim().replace(/\s+/g, ' ')
  const url = new URL(a.href)
  if (url.origin === location.origin) {
    const target = url.hash.slice(1)
    if (target && where === 'nav') track('nav_clicked', { target })
    else if (target) track('cta_clicked', { cta: label, location: where, destination: target })
    return
  }
  const repo = url.host === 'github.com' && url.pathname.startsWith('/Dome-Works/DOME')
  track('cta_clicked', { cta: label, location: where, destination: url.hash.slice(1) || (repo ? 'repo' : 'external') })
  track('outbound_clicked', { url_host: url.host, path: url.pathname })
}

function trackScrollDepth() {
  const hit = new Set<number>()
  addEventListener(
    'scroll',
    () => {
      const max = document.documentElement.scrollHeight - innerHeight
      if (max <= 0) return
      for (const p of [25, 50, 75, 100]) {
        if (scrollY / max >= p / 100 && !hit.has(p)) {
          hit.add(p)
          track('scroll_depth', { percent: p })
        }
      }
    },
    { passive: true },
  )
}
