<script setup lang="ts">
import { REPO_URL } from '../../site'

const guides = [
  { href: '/install/', label: 'Install guide' },
  { href: '/multi-host/', label: 'Multiple hosts' },
  { href: '/compose/', label: 'Compose stacks' },
]
const links = [
  { href: `${REPO_URL}/releases`, label: 'Releases' },
  { href: `${REPO_URL}/blob/main/CHANGELOG.md`, label: 'Changelog' },
  { href: `${REPO_URL}/discussions`, label: 'Discussions' },
  { href: `${REPO_URL}/issues`, label: 'Issues' },
  { href: `${REPO_URL}/blob/main/SECURITY.md`, label: 'Security' },
]
</script>

<template>
  <footer>
    <div class="container row">
      <p class="license">DOME · GPL-3.0</p>
      <div class="links">
        <nav aria-label="Guides">
          <a v-for="l in guides" :key="l.label" :href="l.href">{{ l.label }}</a>
        </nav>
        <nav aria-label="Project links">
          <a v-for="l in links" :key="l.label" :href="l.href">{{ l.label }}</a>
        </nav>
      </div>
      <p class="author">Made by <a href="https://github.com/MathijsNabbe">MathijsNabbe</a></p>
    </div>
  </footer>
</template>

<style scoped>
footer {
  background: var(--surface);
  border-top: 1px solid var(--border);
  padding-block: var(--space-6);
  font-size: var(--fs-small);
  color: var(--text-muted);
}
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}
.license {
  font-family: var(--font-mono);
}
.links {
  display: flex;
  flex-wrap: wrap;
  gap: 0 var(--space-6);
}
nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0 var(--space-4);
}
a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--text-muted);
  text-decoration: none;
}
a:hover {
  color: var(--text);
}
.author a {
  color: var(--primary);
}
</style>
