# DESIGN_SYSTEM.md: token contract

`src/styles/tokens.css` implements exactly this. Values mirror DOME's app tokens (`design-system/dome/MASTER.md` in the DOME repo).

**Rule:** components use `var(--…)` only. No raw hex, `rgb()` or `rgba()` in components. Translucency uses `color-mix()` on a token, e.g. `color-mix(in srgb, var(--primary) 15%, transparent)`.

## Colors
| Token | Value | Use |
|---|---|---|
| `--bg` | `#070B14` | page background, dot-grid canvas |
| `--surface` | `#0B1120` | header, footer, terminal body, app-frame chrome |
| `--card` | `#1B2336` | cards, feature tiles |
| `--secondary` | `#1E293B` | secondary buttons, chips, tab rail |
| `--muted` | `#272F42` | hover surface, inactive tab, dot-grid dots |
| `--border` | `#334155` | hairlines, card and frame borders |
| `--primary` | `#60A5FA` | links, primary CTA, active tab, focus ring |
| `--on-primary` | `#0F172A` | text on `--primary` |
| `--text` | `#F8FAFC` | body and headings |
| `--text-muted` | `#94A3B8` | secondary text, eyebrows, captions |
| `--status-running` | `#22C55E` | running, success, prompt `$` |
| `--status-paused` | `#F59E0B` | paused, warning (pre-1.0 notice) |
| `--status-restarting` | `#38BDF8` | restarting, in progress |
| `--status-created` | `#A78BFA` | created |
| `--status-stopped` | `#94A3B8` | exited, stopped |
| `--status-error` | `#EF4444` | error, caution notice |
| `--status-update` | `#38BDF8` | image update available |
| `--glow` | `color-mix(in srgb, var(--primary) 25%, transparent)` | the one hero glow |
| `--bg-glass` | `color-mix(in srgb, var(--surface) 80%, transparent)` | sticky header with backdrop blur |

**Contrast (WCAG, checked):** `--text-muted` on `--bg` 7.7:1, on `--card` 6.1:1, on `--muted` 5.2:1. `--primary` on `--bg` 7.7:1. `--on-primary` on `--primary` 7.0:1. `--status-error` on `--bg` 5.2:1 but only 3.9:1 on `--secondary`: use it for icons and borders there, not small text. Never convey status by colour alone; pair it with an icon or label.

## Type
- `--font-sans: 'IBM Plex Sans Variable', system-ui, sans-serif` (`@fontsource-variable/ibm-plex-sans`), body.
- `--font-mono: 'JetBrains Mono Variable', ui-monospace, monospace` (`@fontsource-variable/jetbrains-mono`), h1 to h3, eyebrows, chips, commands, code.
- Headings: mono, weight 600 to 700, tracking `-0.02em`. Body weight 400, line-height 1.6.

| Token | Value |
|---|---|
| `--fs-display` | `clamp(2.25rem, 1.5rem + 3.5vw, 4rem)` (line-height 1.1) |
| `--fs-h2` | `clamp(1.75rem, 1.3rem + 2vw, 2.5rem)` |
| `--fs-h3` | `clamp(1.125rem, 1rem + 0.5vw, 1.375rem)` |
| `--fs-body` | `clamp(1rem, 0.96rem + 0.2vw, 1.125rem)` |
| `--fs-small` | `0.875rem` |
| `--fs-eyebrow` | `0.8125rem` (mono, letter-spacing 0.06em) |

## Spacing (4px density, 16 to 64px)
`--space-1: 4px` · `--space-2: 8px` · `--space-3: 12px` · `--space-4: 16px` · `--space-5: 24px` · `--space-6: 32px` · `--space-7: 48px` · `--space-8: 64px`

Layout: `--container: 1200px`; gutter `--space-4` on mobile, `--space-5` from 640px. `--section-y: clamp(4rem, 3rem + 4vw, 6rem)`. Breakpoints 640 / 960px, mobile first. QA widths 375 / 768 / 1024 / 1440.

## Radius
`--radius-sm: 8px` (buttons, chips, code blocks) · `--radius-md: 12px` (cards, frames, terminal cards) · `--radius-pill: 999px` (status chips).

## Surfaces
Flat: borders define surfaces, no card shadows, no hover lifts. One shadow for the hero frame: `--shadow-frame: 0 24px 64px color-mix(in srgb, var(--bg) 80%, transparent)`. Dot-grid background: `radial-gradient(var(--muted) 1px, transparent 1px)` on a 24px grid. Focus ring: `2px solid var(--primary)`, offset 2px, always visible on `:focus-visible`; `--on-primary` and inset on `--primary` surfaces (selected tab, skip link).

## Motion
| Token | Value | Use |
|---|---|---|
| `--dur-fast` | `150ms` | hover, focus, exits |
| `--dur-base` | `200ms` | tab cross-fade, mobile nav |
| `--dur-slow` | `300ms` | scroll reveals |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | all entrances |
| `--dur-flow` | `1.6s` linear infinite | architecture edge dashoffset (CSS) |

- JS motion goes through `src/motion.ts` only (library `motion`, vanilla `animate` / `inView` / `stagger`). Read the duration tokens there in seconds; exits faster than entrances.
- CSS animations: only the blinking cursor and the edge dashoffset.
- **Reduced motion:** `src/motion.ts` exits early when `matchMedia('(prefers-reduced-motion: reduce)')` matches (content shows immediately); CSS wraps both animations in `@media (prefers-reduced-motion: no-preference)`.

## Components
### Shared
| File | Contract |
|---|---|
| `src/motion.ts` | `reveal(el, opts?)` and `revealStagger(container, selector)` via `inView`; `fade(el)` for tab panels and nav. No-op under reduced motion. Replaces `src/directives/reveal.ts`. |
| `src/tabs.ts` | `useTabs(prefix, ids, onSelect)`: active tab, arrow/Home/End keys and panel fade for `Tour.vue` and `Install.vue`. |
| `src/styles/base.css` `.btn` | Shared button: `.btn.primary` (CTA) and `.btn.secondary`, 44px min height, `--radius-sm`. Used by `Hero.vue` and the content and error pages. |
| `ui/AppFrame.vue` | Props `src`, `alt`, `width`, `height`, `eager?`, `glow?`, `ratio?` (visible aspect ratio, crops from the top). Plain app-window frame (`--surface` bar, `--border`, `--radius-md`). Always sets `width`/`height`; `loading="lazy"` unless `eager`. Optional glow. |
| `ui/TerminalCard.vue` | Props `title`, `lines: { text: string; kind?: 'prompt' \| 'out' \| 'dim' }[]`. Mono, `--surface` body, `$` in `--status-running` on prompt lines, blinking cursor. |
| `ui/CodeBlock.vue` | Props `lines: string[]`, `prompt?`. Mono block, keyboard-scrollable labelled region, with a copy button; copies without the `$` prompt; emits `copied` with `{ success }`. The parent turns that into `install_command_copied`. |
| `ui/InstallNotices.vue` | The pre-1.0 and caution notices, shared by `GetStarted.vue` and `Install.vue`. |
| `ui/PageIntro.vue` | Props `eyebrow`, `title`. Top of a content page: `.container`, eyebrow, the page's only `h1`, then a default slot for the lead and optional `.btn`s. Left aligned. |
| `ui/PageSection.vue` | Props `id`, `title`. `<section data-track-view>` with `.container`, an `h2` and a default slot. Prose is capped at 48rem, `.table-wrap` may reach 64rem. Styles slotted lists, inline code and tables; put a table in `<div class="table-wrap">` with a `data-label` on each `td`, its rows stack below 960px. No reveal. |

### Sections (`src/components/sections/`)
| File | Contract |
|---|---|
| `SiteHeader.vue` | Sticky, `--bg-glass` + blur. Logo, anchors, version chip, `Ctrl K` hint, GitHub button; mobile toggle with `aria-expanded` that moves focus to the first link; skip link to `#main`. |
| `Hero.vue` | H1, sub, two CTAs, eager `AppFrame` with glow. |
| `Problem.vue` | Three `TerminalCard`s plus the Overview `AppFrame`. |
| `Tour.vue` | `role=tablist`, roving `tabindex`, arrow/Home/End keys, one `AppFrame` per tab, cross-fade via `src/motion.ts`. |
| `Features.vue` | 12 tiles, inline Lucide SVG paths, staggered reveal. |
| `Architecture.vue` | Inline SVG with token colours, flowing edges, bullets, mono stack tags. |
| `GetStarted.vue` | Home page install teaser: `InstallNotices`, one `CodeBlock`, button to `/install/`. |
| `Install.vue` | Full steps, used by `/install/`. `InstallNotices`, two tabs (same tablist pattern), `CodeBlock`s, "More hosts" and GitHub guide links. |
| `SiteFooter.vue` | "Guides" nav (`/install/`, `/multi-host/`, `/compose/`) and "Project links" nav (repo links), license and author. Both navs are wrapped in `.links`. |

Sections that should fire `section_viewed` carry `id` and `data-track-view`.
