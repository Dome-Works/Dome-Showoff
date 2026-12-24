<script setup lang="ts">
defineProps<{ title: string; lines: { text: string; kind?: 'prompt' | 'out' | 'dim' }[] }>()
</script>

<template>
  <figure class="term">
    <figcaption class="bar"><span class="dots" aria-hidden="true"><span /><span /><span /></span>{{ title }}</figcaption>
    <!-- Vue keeps whitespace inside <pre>, so the line spans stay on one template line each. -->
    <pre><code><span v-for="(l, i) in lines" :key="i" :class="['line', l.kind ?? 'out']"><span v-if="l.kind === 'prompt'" class="ps">$ </span>{{ l.text }}
</span><span class="line" aria-hidden="true"><span class="ps">$ </span><span class="cursor" /></span></code></pre>
  </figure>
</template>

<style scoped>
.term {
  min-width: 0;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  overflow: hidden;
}
.bar {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-4);
  border-bottom: 1px solid var(--border);
  background: var(--card);
  font-family: var(--font-mono);
  font-size: var(--fs-small);
  color: var(--text-muted);
}
.dots {
  display: flex;
  gap: var(--space-2);
}
.dots span {
  width: 10px;
  height: 10px;
  border-radius: var(--radius-pill);
  background: var(--muted);
}
pre {
  padding: var(--space-4);
  font-size: 0.8125rem;
  line-height: 1.7;
  /* wrap instead of scrolling, so long commands never widen the page */
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.prompt {
  color: var(--text);
}
.out {
  color: var(--text-muted);
}
.dim {
  color: color-mix(in srgb, var(--text-muted) 85%, transparent);
}
.ps {
  color: var(--status-running);
}
.cursor {
  display: inline-block;
  width: 0.6em;
  height: 1.1em;
  vertical-align: text-bottom;
  background: var(--text-muted);
}
@media (prefers-reduced-motion: no-preference) {
  .cursor {
    animation: blink 1.1s steps(1) infinite;
  }
}
@keyframes blink {
  50% {
    opacity: 0;
  }
}
</style>
