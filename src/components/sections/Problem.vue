<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { reveal, revealStagger } from '../../motion'
import AppFrame from '../ui/AppFrame.vue'
import TerminalCard from '../ui/TerminalCard.vue'

const ps = "docker ps -a --format '{{.Names}}  {{.Status}}'"
const hosts = [
  {
    title: 'ssh nas',
    lines: [
      { text: ps, kind: 'prompt' },
      { text: 'media-jellyfin-1          Up 9 minutes' },
      { text: 'monitoring-uptime-kuma-1  Up 6 minutes' },
      { text: 'monitoring-ntfy-1         Exited (0) 6 minutes ago', kind: 'dim' },
    ],
  },
  {
    title: 'ssh local',
    lines: [
      { text: `${ps} | grep dome`, kind: 'prompt' },
      { text: 'dome-client  Up 3 days' },
      { text: 'dome-server  Up 3 days' },
      { text: 'dome-socket  Up 3 days' },
    ],
  },
  {
    title: 'ssh edge-pi',
    lines: [
      { text: ps, kind: 'prompt' },
      { text: 'proxy-traefik-1  Up 2 hours' },
      { text: 'proxy-whoami-1   Exited (0) 2 hours ago', kind: 'dim' },
    ],
  },
] as const

const head = ref<HTMLElement>()
const cards = ref<HTMLElement>()
const after = ref<HTMLElement>()
onMounted(() => {
  if (head.value) reveal(head.value)
  if (cards.value) revealStagger(cards.value, '.term')
  if (after.value) reveal(after.value)
})
</script>

<template>
  <section id="problem" class="problem" data-track-view>
    <div class="container">
      <div ref="head" class="head">
        <p class="eyebrow">// 01 · problem</p>
        <h2>Stop SSH-ing into every host.</h2>
        <p class="sub">
          One dashboard for every Docker host. A small agent, the Socket, runs on each host and talks to the local
          Docker Engine.
        </p>
      </div>

      <p class="label">// before</p>
      <div ref="cards" class="cards">
        <TerminalCard v-for="h in hosts" :key="h.title" :title="h.title" :lines="[...h.lines]" />
      </div>

      <div ref="after" class="after">
        <p class="label">// after</p>
        <AppFrame
          src="/media/overview.jpg"
          alt="DOME Overview page: 3 of 3 hosts online and 11 of 13 containers running, with a card per host (edge-pi, local, nas) showing its status, Socket address and running containers."
          :width="1600"
          :height="850"
          ratio="1600 / 420"
        />
        <p class="caption">
          A card per host with its status, running containers and available image updates. Hosts that need attention
          come first.
        </p>
        <a class="guide" href="/multi-host/">Manage Docker on multiple hosts</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.problem {
  padding-block: var(--section-y);
}
.head {
  max-width: 44rem;
  display: grid;
  gap: var(--space-4);
}
.sub,
.caption {
  color: var(--text-muted);
}
.label {
  margin: var(--space-7) 0 var(--space-3);
  font-family: var(--font-mono);
  font-size: var(--fs-eyebrow);
  letter-spacing: 0.06em;
  color: var(--primary);
}
.cards {
  display: grid;
  gap: var(--space-4);
}
@media (min-width: 960px) {
  .cards {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
.caption {
  margin-top: var(--space-4);
  max-width: 44rem;
  font-size: var(--fs-small);
}
.guide {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-top: var(--space-2);
  font-family: var(--font-mono);
  font-size: var(--fs-small);
}
</style>
