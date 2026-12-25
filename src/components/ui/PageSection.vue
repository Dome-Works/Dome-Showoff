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
.body > :deep(:not(.table-wrap)) {
  max-width: 48rem;
}
.body :deep(:is(ul, ol)) {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-3);
  padding-left: var(--space-5);
}
/* direct parents only: these styles also reach the code inside CodeBlock */
.body :deep(:is(p, li, td, th) > code) {
  padding: 0 var(--space-1);
  background: var(--secondary);
  border-radius: var(--radius-sm);
  font-size: 0.9em;
  overflow-wrap: anywhere;
}
/* Tables: <div class="table-wrap"><table>. Below 960px the rows stack; `data-label` on each td names its column. */
.body :deep(.table-wrap) {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
}
.body :deep(table) {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--fs-small);
}
.body :deep(:is(th, td)) {
  padding: var(--space-3) var(--space-4);
  text-align: left;
  vertical-align: top;
}
.body :deep(th) {
  font-weight: 600;
}
.body :deep(tbody tr) {
  border-top: 1px solid var(--border);
}
@media (max-width: 959px) {
  .body :deep(:is(table, tbody, tr, th, td)) {
    display: block;
  }
  .body :deep(thead) {
    position: absolute;
    clip-path: inset(50%);
    width: 1px;
    height: 1px;
    overflow: hidden;
  }
  .body :deep(tbody tr) {
    padding-block: var(--space-3);
  }
  .body :deep(tbody tr:first-child) {
    border-top: 0;
  }
  .body :deep(tbody :is(th, td)) {
    padding-block: var(--space-1);
  }
  .body :deep(td)::before {
    content: attr(data-label) ': ';
    color: var(--text-muted);
  }
}
@media (min-width: 960px) {
  .body :deep(:is(th, td) > code) {
    white-space: nowrap;
    overflow-wrap: normal;
  }
}
</style>
