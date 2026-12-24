<script setup lang="ts">
import { ref } from 'vue'

const props = withDefaults(defineProps<{ lines: string[]; prompt?: boolean }>(), { prompt: true })
const emit = defineEmits<{ copied: [{ success: boolean }] }>()

const code = ref<HTMLElement>()
const status = ref('')
let timer: ReturnType<typeof setTimeout> | undefined

async function copy() {
  let success = false
  try {
    await navigator.clipboard.writeText(props.lines.join('\n'))
    success = true
  } catch {
    // No Clipboard API (e.g. plain HTTP) or permission denied: select the commands so a keypress copies them.
    // The `$` prompts are user-select: none, so they stay out of that copy too.
    if (code.value) getSelection()?.selectAllChildren(code.value)
  }
  const modifier = /Mac|iPhone|iPad/.test(navigator.userAgent) ? 'Cmd' : 'Ctrl'
  status.value = success ? 'Copied' : `Press ${modifier}+C to copy`
  clearTimeout(timer)
  timer = setTimeout(() => (status.value = ''), 2000)
  emit('copied', { success })
}
</script>

<template>
  <div class="block">
    <!-- Vue keeps whitespace inside <pre>, so each line stays on one template line. -->
    <pre ref="code" tabindex="0" role="region" :aria-label="`Command: ${lines[0]}`"><span v-for="(l, i) in lines" :key="i" class="line"><span v-if="prompt" class="ps" aria-hidden="true">$ </span><code>{{ l }}</code>
</span></pre>
    <div class="actions">
      <span class="status" :class="{ ok: status === 'Copied' }" aria-live="polite">{{ status }}</span>
      <button type="button" class="copy" :aria-label="`Copy: ${lines[0]}`" @click="copy">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <template v-if="status === 'Copied'"><path d="M20 6 9 17l-5-5" /></template>
          <template v-else>
            <rect x="8" y="8" width="14" height="14" rx="2" />
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
          </template>
        </svg>
      </button>
    </div>
  </div>
</template>

<style scoped>
.block {
  display: flex;
  align-items: flex-start;
  min-width: 0;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
}
pre {
  flex: 1;
  min-width: 0;
  padding: var(--space-3) var(--space-4);
  font-size: 0.875rem;
  line-height: 1.7;
  /* long commands scroll inside the block, never the page */
  overflow-x: auto;
  scrollbar-width: thin;
}
.line {
  color: var(--text);
}
.ps {
  color: var(--status-running);
  user-select: none;
}
.actions {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-1);
}
.status {
  font-family: var(--font-mono);
  font-size: var(--fs-small);
  color: var(--text-muted);
  white-space: nowrap;
}
.status.ok {
  color: var(--status-running);
}
.copy {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
  transition:
    background-color var(--dur-fast) var(--ease-out),
    color var(--dur-fast) var(--ease-out);
}
.copy:hover {
  background: var(--muted);
  color: var(--text);
}
svg {
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
