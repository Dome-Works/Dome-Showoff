<script setup lang="ts">
// Top of a content page: the eyebrow, the page's only h1, then lead text and optional buttons.
defineProps<{ eyebrow: string; title: string }>()
</script>

<template>
  <div class="intro">
    <div class="container">
      <div class="copy">
        <p class="eyebrow">{{ eyebrow }}</p>
        <h1>{{ title }}</h1>
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.intro {
  padding-top: var(--space-8);
}
.copy {
  max-width: 52rem;
  display: grid;
  justify-items: start;
  gap: var(--space-5);
}
.copy > :deep(p:not(.eyebrow)) {
  max-width: 40rem;
  color: var(--text-muted);
}
</style>
