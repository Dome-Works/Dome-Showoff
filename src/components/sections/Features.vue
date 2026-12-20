<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { reveal, revealStagger } from '../../motion'

// Icons are Lucide shapes as path data (24 viewBox). Backticks in `text` mark mono spans.
const features = [
  {
    name: 'Overview',
    icon: ['M4 3h5a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z', 'M15 3h5a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z', 'M15 12h5a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Z', 'M4 16h5a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z'],
    text: 'A card per host with its status, running containers and available image updates. Hosts that need attention come first.',
  },
  {
    name: 'Multi-host',
    icon: ['M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z', 'M4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2Z', 'M6 6h.01', 'M6 18h.01'],
    text: 'Connect any number of Docker hosts, each through its own Socket.',
  },
  {
    name: 'Topology',
    icon: ['M10 2h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z', 'M3 16h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Z', 'M17 16h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Z', 'M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3', 'M12 12V8'],
    text: 'A diagram per host that shows its containers grouped by Compose stack.',
  },
  {
    name: 'Containers',
    icon: ['M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z', 'm3.3 7 8.7 5 8.7-5', 'M12 22V12'],
    text: 'A sortable, filterable table. Start or stop one or several containers, or delete a container and optionally its anonymous volumes.',
  },
  {
    name: 'Stacks',
    icon: ['M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z', 'm22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65', 'm22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65'],
    text: 'Create, edit and deploy Compose stacks in a built-in editor. Bring down and delete stacks. Stacks found on the host but not made in DOME are read-only.',
  },
  {
    name: 'Volumes',
    icon: ['M22 12H2', 'M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11Z', 'M6 16h.01', 'M10 16h.01'],
    text: 'Name, mount path, size and read-only or read-write status for every mounted volume.',
  },
  {
    name: 'Image updates',
    icon: ['M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0', 'm16 12-4-4-4 4', 'M12 16V8'],
    text: 'An icon shows when a newer tag of a public Docker Hub or GHCR image exists.',
  },
  {
    name: 'Search',
    icon: ['M3 11a8 8 0 1 0 16 0a8 8 0 1 0-16 0', 'm21 21-4.3-4.3'],
    text: 'A command palette (`Ctrl+K` or `Cmd+K`) to jump to any page, host, stack, container or volume, and to run actions on it.',
  },
  {
    name: 'Host status',
    icon: ['M22 12h-4l-3 9L9 3l-3 9H2'],
    text: "Reachability, pairing and version status for every Socket, with a reminder when a Socket's version differs from the Server's.",
  },
  {
    name: 'Sign-in',
    icon: ['M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z', 'M7 11V7a5 5 0 0 1 10 0v4'],
    text: 'One admin account, created during onboarding.',
  },
  {
    name: 'Privacy',
    icon: ['M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 4.45-5.14', 'M10.73 5.08a10.74 10.74 0 0 1 11.2 6.57 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-1.44 2.49', 'M14.08 14.16a3 3 0 0 1-4.24-4.24', 'M17.48 17.5a10.75 10.75 0 0 1-15.42-5.15', 'm2 2 20 20'],
    text: 'Anonymous usage statistics are off by default; you choose during onboarding.',
  },
  {
    name: 'Deployment',
    icon: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'm7 10 5 5 5-5', 'M12 15V3'],
    text: 'Published images for `linux/amd64` and `linux/arm64`. The database updates itself at startup.',
  },
].map((f) => ({ ...f, parts: f.text.split('`') })) // odd indexes are mono

const head = ref<HTMLElement>()
const grid = ref<HTMLElement>()
onMounted(() => {
  if (head.value) reveal(head.value)
  if (grid.value) revealStagger(grid.value, '.card')
})
</script>

<template>
  <section id="features" class="features" data-track-view>
    <div class="container">
      <div ref="head" class="head">
        <p class="eyebrow">// 03 · features</p>
        <h2>Manage every host from one place.</h2>
        <p class="sub">Start, stop and delete containers; create, edit and deploy Compose stacks.</p>
      </div>

      <ul ref="grid" class="grid">
        <li v-for="f in features" :key="f.name" class="card">
          <svg
            class="icon"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path v-for="d in f.icon" :key="d" :d="d" />
          </svg>
          <h3>{{ f.name }}</h3>
          <p>
            <template v-for="(p, i) in f.parts" :key="i">
              <code v-if="i % 2">{{ p }}</code>
              <template v-else>{{ p }}</template>
            </template>
          </p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.features {
  padding-block: var(--section-y);
}
.head {
  max-width: 44rem;
  display: grid;
  gap: var(--space-4);
  margin-bottom: var(--space-7);
}
.sub {
  color: var(--text-muted);
}
.grid {
  list-style: none;
  padding: 0;
  display: grid;
  gap: var(--space-4);
}
@media (min-width: 640px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (min-width: 960px) {
  .grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
.card {
  display: grid;
  align-content: start;
  gap: var(--space-2);
  padding: var(--space-5);
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
}
.icon {
  color: var(--primary);
  margin-bottom: var(--space-2);
}
.card h3 {
  font-size: var(--fs-body);
}
.card p {
  color: var(--text-muted);
  font-size: var(--fs-small);
}
code {
  color: var(--text);
  white-space: nowrap;
}
</style>
