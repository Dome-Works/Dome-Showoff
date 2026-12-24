<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { REPO_URL, VERSION } from '../../site'
import { fade } from '../../motion'

const links = [
  { href: '#tour', label: 'Tour' },
  { href: '#features', label: 'Features' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#install', label: 'Install' },
]

const open = ref(false)
const nav = ref<HTMLElement>()
const toggle = ref<HTMLButtonElement>()

async function setOpen(v: boolean) {
  open.value = v
  if (v) {
    await nextTick()
    if (nav.value) fade(nav.value)
    // the links come before the toggle in the DOM, so Tab from the toggle would skip them
    nav.value?.querySelector('a')?.focus()
  }
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) {
    void setOpen(false)
    toggle.value?.focus()
  }
}
onMounted(() => document.addEventListener('keydown', onKey))
onBeforeUnmount(() => document.removeEventListener('keydown', onKey))
</script>

<template>
  <!-- class "nav" is what src/analytics.ts uses to tag nav clicks -->
  <header class="nav">
    <a class="skip" href="#main">Skip to content</a>
    <div class="container bar">
      <a class="brand" href="#" aria-label="DOME, back to top">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="var(--bg)" />
          <g stroke="var(--primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M2 17a10 10 0 0 1 20 0" />
            <path d="M1 17h22" />
            <path d="M4.93 9.93h14.14" />
            <path d="M4.93 9.93 8.5 17 12 9.93l3.5 7.07 3.57-7.07" />
            <path d="M12 9.93V7" />
          </g>
        </svg>
        <span>DOME</span>
      </a>
      <span class="chip version">v{{ VERSION }} preview</span>

      <nav id="site-nav" ref="nav" :class="{ open }" aria-label="Sections">
        <a v-for="l in links" :key="l.href" :href="l.href" @click="setOpen(false)">{{ l.label }}</a>
      </nav>

      <div class="actions">
        <!-- Decorative hint at DOME's own command palette; not a working control on this site. -->
        <span class="chip kbd" aria-hidden="true" title="Command palette in DOME">Ctrl K</span>
        <a class="github" :href="REPO_URL" aria-label="DOME on GitHub">
          <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path
              d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"
            />
          </svg>
          <span class="label">GitHub</span>
        </a>
        <button
          ref="toggle"
          class="menu"
          type="button"
          aria-controls="site-nav"
          :aria-expanded="open"
          :aria-label="open ? 'Close menu' : 'Open menu'"
          @click="setOpen(!open)"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path v-if="open" d="M6 6l12 12M18 6 6 18" />
            <path v-else d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--bg-glass);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}
.skip {
  position: absolute;
  top: 0;
  left: var(--space-4);
  z-index: 1;
  padding: var(--space-3) var(--space-4);
  background: var(--primary);
  color: var(--on-primary);
  border-radius: 0 0 var(--radius-sm) var(--radius-sm);
}
.skip:not(:focus) {
  transform: translateY(-100%);
  opacity: 0;
  pointer-events: none;
}
.skip:focus-visible {
  outline-color: var(--on-primary);
  outline-offset: -4px;
}
.bar {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-height: 60px;
}
.brand {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 44px;
  color: var(--text);
  text-decoration: none;
  font-family: var(--font-mono);
  font-weight: 700;
  letter-spacing: 0.08em;
}
.chip {
  font-family: var(--font-mono);
  font-size: var(--fs-eyebrow);
  color: var(--text-muted);
  background: var(--secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 2px var(--space-2);
  white-space: nowrap;
}
.kbd {
  display: none;
}
.actions {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.github,
.menu {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-width: 44px;
  min-height: 44px;
  padding: 0 var(--space-3);
  color: var(--text);
  background: var(--secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  text-decoration: none;
  font-size: var(--fs-small);
  cursor: pointer;
  transition: background-color var(--dur-fast) var(--ease-out);
}
.github:hover,
.menu:hover {
  background: var(--muted);
}
.github .label {
  display: none;
}

/* Mobile: anchors drop down below the bar. */
nav {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  flex-direction: column;
  padding: var(--space-2) var(--space-4) var(--space-4);
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}
nav.open {
  display: flex;
}
nav a {
  display: flex;
  align-items: center;
  min-height: 44px;
  padding-inline: var(--space-2);
  color: var(--text-muted);
  text-decoration: none;
  font-size: var(--fs-small);
  border-radius: var(--radius-sm);
  transition: color var(--dur-fast) var(--ease-out);
}
nav a:hover {
  color: var(--text);
}

@media (min-width: 768px) {
  .menu {
    display: none;
  }
  nav {
    display: flex;
    position: static;
    flex-direction: row;
    gap: var(--space-1);
    padding: 0;
    margin-left: var(--space-4);
    background: none;
    border: 0;
  }
  .github .label {
    display: inline;
  }
}
@media (min-width: 1024px) {
  .kbd {
    display: inline;
  }
}
</style>
