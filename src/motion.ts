import { animate, inView, stagger } from 'motion'

// All JS motion goes through here. Nothing is hidden up front: the start keyframe
// applies only when the element scrolls into view, so content stays visible without JS.
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const ease = [0.22, 1, 0.36, 1] as const // --ease-out
const dur = (token: string) =>
  Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue(token)) / 1000 // ms token -> s

// Prerendered content that is on screen (or above it) at load is already painted; animating it would flash.
const painted = (el: Element) => el.getBoundingClientRect().top < innerHeight

const rise = { opacity: [0, 1], y: [16, 0] }

export function reveal(el: Element, opts: { delay?: number } = {}) {
  if (reduced() || painted(el)) return
  inView(el, () => void animate(el, rise, { duration: dur('--dur-slow'), ease, delay: opts.delay }), { amount: 0.2 })
}

export function revealStagger(container: Element, selector: string) {
  if (reduced() || painted(container)) return
  inView(
    container,
    () => void animate(container.querySelectorAll(selector), rise, { duration: dur('--dur-slow'), ease, delay: stagger(0.05) }),
    { amount: 0.2 },
  )
}

// Tab panels and mobile nav: a quick fade in when the element is shown.
export function fade(el: Element) {
  if (reduced()) return
  animate(el, { opacity: [0, 1] }, { duration: dur('--dur-base'), ease })
}
