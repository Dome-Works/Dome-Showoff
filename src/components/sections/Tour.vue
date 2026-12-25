<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { reveal } from '../../motion'
import { useTabs } from '../../tabs'
import { track } from '../../analytics'
import AppFrame from '../ui/AppFrame.vue'

type TourTab = {
  id: string
  label: string
  title: string
  text: string
  src: string
  alt: string
  link?: { href: string; label: string }
}

const tabs: TourTab[] = [
  {
    id: 'topology',
    label: 'Topology',
    title: 'Containers grouped by Compose stack',
    text: 'A diagram per host that shows its containers grouped by Compose stack.',
    src: '/media/topology.jpg',
    alt: 'DOME Topology tab for the host nas: the managed stacks media and monitoring, each linked to its running containers, next to a services tree of all hosts.',
  },
  {
    id: 'containers',
    label: 'Containers',
    title: 'Every container in one table',
    text: 'A sortable, filterable table. Start or stop one or several containers, or delete a container and optionally its anonymous volumes.',
    src: '/media/containers.jpg',
    alt: 'DOME Containers tab for the host nas: a table with name, status, uptime, stack, image and size for media-jellyfin-1, monitoring-ntfy-1 (exited) and monitoring-uptime-kuma-1.',
  },
  {
    id: 'stacks',
    label: 'Stacks',
    title: 'Edit and deploy Compose stacks',
    text: 'Create, edit and deploy Compose stacks in a built-in editor. Bring down and delete stacks. Stacks found on the host but not made in DOME are read-only.',
    src: '/media/compose-editor.jpg',
    alt: 'DOME Stacks tab for the host nas with the Edit compose file dialog open on the monitoring stack, showing its uptime-kuma and ntfy services in a dark code editor.',
    link: { href: '/compose/', label: 'Edit and deploy Compose stacks in the browser' },
  },
  {
    id: 'command-palette',
    label: 'Command palette',
    title: 'Jump anywhere with Ctrl+K',
    text: 'A command palette (Ctrl+K or Cmd+K) to jump to any page, host, stack, container or volume, and to run actions on it.',
    src: '/media/command-palette.jpg',
    alt: 'DOME command palette open over the Topology tab with the search jellyfin, listing the container media-jellyfin-1 and its volumes media_jellyfin-cache and media_jellyfin-config.',
  },
  {
    id: 'hosts',
    label: 'Hosts',
    title: 'Every Socket at a glance',
    text: "Reachability, pairing and version status for every Socket, with a reminder when a Socket's version differs from the Server's.",
    src: '/media/hosts.jpg',
    alt: 'DOME Hosts page: a table of the hosts edge-pi, local and nas, each online, with its Socket address, version and date added, and an Add host button.',
  },
]

const { active, select, onKey } = useTabs(
  'tour',
  tabs.map((t) => t.id),
  (id) => track('tour_tab_selected', { tab: id }),
)

const head = ref<HTMLElement>()
const body = ref<HTMLElement>()
onMounted(() => {
  if (head.value) reveal(head.value)
  if (body.value) reveal(body.value, { delay: 0.1 })
})
</script>

<template>
  <section id="tour" class="tour" data-track-view>
    <div class="container">
      <div ref="head" class="head">
        <p class="eyebrow">// 02 · tour</p>
        <h2>See which containers run where.</h2>
        <p class="sub">Every host has its own Topology, Containers, Stacks and Settings tabs.</p>
      </div>

      <div ref="body">
        <div class="tablist" role="tablist" aria-label="DOME tour" @keydown="onKey">
          <button
            v-for="(t, i) in tabs"
            :id="`tour-tab-${t.id}`"
            :key="t.id"
            type="button"
            role="tab"
            class="tab"
            :aria-selected="i === active"
            :aria-controls="`tour-panel-${t.id}`"
            :tabindex="i === active ? 0 : -1"
            @click="select(i)"
          >
            {{ t.label }}
          </button>
        </div>

        <!-- All panels share one grid cell: the tallest sets the height (no shift), and lazy images load while hidden. -->
        <div class="panels">
          <div
            v-for="(t, i) in tabs"
            :id="`tour-panel-${t.id}`"
            :key="t.id"
            role="tabpanel"
            class="panel"
            :class="{ off: i !== active }"
            :aria-labelledby="`tour-tab-${t.id}`"
            :tabindex="i === active ? 0 : -1"
          >
            <div class="copy">
              <h3>{{ t.title }}</h3>
              <p>{{ t.text }}</p>
              <a v-if="t.link" class="guide" :href="t.link.href">{{ t.link.label }}</a>
            </div>
            <AppFrame :src="t.src" :alt="t.alt" :width="1600" :height="850" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tour {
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
.tablist {
  display: flex;
  gap: var(--space-1);
  padding: var(--space-1);
  background: var(--secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  overflow-x: auto;
  scrollbar-width: thin;
  width: fit-content;
  max-width: 100%;
}
@media (max-width: 639px) {
  /* show every tab on phones instead of a rail that hides three of them */
  .tablist {
    flex-wrap: wrap;
  }
}
.tab {
  flex: none;
  min-height: 44px;
  padding: 0 var(--space-4);
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: var(--fs-small);
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color var(--dur-fast) var(--ease-out),
    color var(--dur-fast) var(--ease-out);
}
/* inset, so the scrolling tab rail does not clip the ring */
.tab:focus-visible {
  outline-offset: -2px;
}
.tab:hover {
  background: var(--muted);
  color: var(--text);
}
.tab[aria-selected='true'] {
  background: var(--primary);
  color: var(--on-primary);
  font-weight: 600;
}
.tab[aria-selected='true']:focus-visible {
  outline-offset: -4px;
  outline-color: var(--on-primary);
}
.panels {
  display: grid;
  margin-top: var(--space-5);
}
.panel {
  grid-area: 1 / 1;
  display: grid;
  gap: var(--space-5);
  align-content: start;
  min-width: 0;
}
.off {
  visibility: hidden;
}
.copy {
  max-width: 44rem;
  display: grid;
  gap: var(--space-2);
}
.copy p {
  color: var(--text-muted);
}
.guide {
  display: inline-flex;
  align-items: center;
  justify-self: start;
  min-height: 44px;
  font-family: var(--font-mono);
  font-size: var(--fs-small);
}
</style>
