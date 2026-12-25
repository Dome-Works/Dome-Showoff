<script setup lang="ts">
defineProps<{ id: string; title: string }>()
</script>

<template>
  <section :id="id" class="page-section" data-track-view>
    <div class="container">
      <div class="body">
        <h2>{{ title }}</h2>
        <slot />
      </div>
    </div>
  </section>
</template>

<style scoped>
.page-section {
  padding-block: var(--space-7);
  scroll-margin-top: var(--space-6); /* anchor links: keep the heading clear of the sticky header */
}
/* minmax(0, 1fr): code blocks and tables scroll inside themselves, never the page */
.body {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-4);
  max-width: 64rem;
}
/* prose stays readable; tables may use the full width */
h2,
.body > :slotted(:not(.table-wrap)) {
  max-width: 48rem;
}
:slotted(:is(ul, ol)) {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-3);
  padding-left: var(--space-5);
}
/* direct parents only: slot styles also reach the code inside CodeBlock */
:slotted(:is(p, li, td, th) > code) {
  padding: 0 var(--space-1);
  background: var(--secondary);
  border-radius: var(--radius-sm);
  font-size: 0.9em;
  overflow-wrap: anywhere;
}
/* Wide tables: <div class="table-wrap" tabindex="0" role="region" aria-label="…"><table> */
:slotted(.table-wrap) {
  overflow-x: auto;
  scrollbar-width: thin;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
}
:slotted(table) {
  width: 100%;
  min-width: 56rem;
  border-collapse: collapse;
  font-size: var(--fs-small);
}
:slotted(:is(th, td)) {
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--border);
  text-align: left;
  vertical-align: top;
}
:slotted(tbody tr:last-child > *) {
  border-bottom: 0;
}
:slotted(th) {
  font-weight: 600;
}
:slotted(:is(th, td) > code) {
  white-space: nowrap;
  overflow-wrap: normal;
}
</style>
