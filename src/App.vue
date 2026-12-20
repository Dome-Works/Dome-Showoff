<!-- TEMPORARY specimen page for S2 (tokens, type, focus, motion). Replaced in S4. -->
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { reveal } from './motion'

const colors = ['bg', 'surface', 'card', 'secondary', 'muted', 'border', 'primary', 'on-primary', 'text', 'text-muted']
const statuses = ['running', 'paused', 'restarting', 'created', 'stopped', 'error', 'update']
const revealEl = ref<HTMLElement>()
onMounted(() => revealEl.value && reveal(revealEl.value))
</script>

<template>
  <main class="container">
    <header class="brand">
      <svg viewBox="0 0 24 24" width="32" height="32" fill="none" aria-hidden="true">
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
    </header>

    <section>
      <p class="eyebrow">// 01 · type</p>
      <h1>Your entire Docker infrastructure, under one roof.</h1>
      <h2>Heading two</h2>
      <h3>Heading three</h3>
      <p>Body text in IBM Plex Sans. DOME is a self-hosted web app that shows and manages the Docker containers and Compose stacks on all your hosts from one place.</p>
      <p class="small">Small text, used for captions.</p>
      <p><code>$ docker compose up -d</code></p>
    </section>

    <section>
      <p class="eyebrow">// 02 · colours</p>
      <ul class="swatches">
        <li v-for="c in colors" :key="c"><span class="chip" :style="{ background: `var(--${c})` }" />--{{ c }}</li>
      </ul>
      <ul class="swatches">
        <li v-for="s in statuses" :key="s">
          <span class="chip" :style="{ background: `var(--status-${s})` }" />
          <span class="status" :style="{ color: `var(--status-${s})` }">{{ s }}</span>
        </li>
      </ul>
    </section>

    <section>
      <p class="eyebrow">// 03 · controls (tab through)</p>
      <div class="row">
        <button class="btn primary">Get started</button>
        <button class="btn secondary">View on GitHub</button>
        <a href="#">A text link</a>
      </div>
    </section>

    <section ref="revealEl" class="card">
      <p class="eyebrow">// 04 · motion</p>
      <p>This card rises in with reveal() from src/motion.ts, and stays still under reduced motion.</p>
    </section>
  </main>
</template>

<style scoped>
main {
  padding-block: var(--space-7);
  display: grid;
  gap: var(--space-7);
}
section {
  display: grid;
  gap: var(--space-4);
}
.brand {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  font-family: var(--font-mono);
  font-weight: 700;
}
.small {
  font-size: var(--fs-small);
  color: var(--text-muted);
}
.swatches {
  list-style: none;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: var(--space-3);
  font-family: var(--font-mono);
  font-size: var(--fs-small);
}
.swatches li {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.chip {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
}
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-4);
}
.btn {
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: var(--space-2) var(--space-4);
  cursor: pointer;
  transition: background-color var(--dur-fast) var(--ease-out);
}
.primary {
  background: var(--primary);
  color: var(--on-primary);
  border-color: var(--primary);
  font-weight: 600;
}
.secondary {
  background: var(--secondary);
}
.secondary:hover {
  background: var(--muted);
}
.card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: var(--space-5);
}
</style>
