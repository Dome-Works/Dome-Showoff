<script setup lang="ts">
// ratio: optional visible aspect ratio (e.g. "1600 / 460") that crops the shot from the top.
defineProps<{ src: string; alt: string; width: number; height: number; eager?: boolean; glow?: boolean; ratio?: string }>()
</script>

<template>
  <figure class="frame" :class="{ glow }">
    <div class="bar" aria-hidden="true"><span /><span /><span /></div>
    <img
      :src="src"
      :alt="alt"
      :width="width"
      :height="height"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      decoding="async"
      :class="{ crop: ratio }"
      :style="ratio ? { aspectRatio: ratio } : undefined"
    />
  </figure>
</template>

<style scoped>
.frame {
  position: relative;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  overflow: hidden;
}
.glow {
  overflow: visible;
  box-shadow: var(--shadow-frame);
}
/* The one hero glow: a soft primary halo behind the frame. */
.glow::before {
  content: '';
  position: absolute;
  inset: 8% 4% -4%;
  z-index: -1;
  background: var(--glow);
  filter: blur(64px);
  border-radius: inherit;
}
.bar {
  display: flex;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--border);
}
.bar span {
  width: 10px;
  height: 10px;
  border-radius: var(--radius-pill);
  background: var(--muted);
}
img {
  width: 100%;
  height: auto;
}
.crop {
  object-fit: cover;
  object-position: top;
}
.glow img {
  border-radius: 0 0 var(--radius-md) var(--radius-md);
}
</style>
