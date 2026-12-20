<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { reveal } from '../../motion'

type Node = { x: number; y: number; w: number; h: number; label: string; sub?: string }
type Edge = { d: string; label?: string; lx?: number; ly?: number }

// Same graph as the DOME README mermaid, drawn twice: wide (>= 1024px) and stacked (mobile).
// Each viewBox is sized so 14-unit text renders at 12px or more where it is shown.
const layouts: { id: string; viewBox: string; nodes: Node[]; edges: Edge[] }[] = [
  {
    id: 'h',
    viewBox: '0 0 1140 300',
    nodes: [
      { x: 10, y: 122, w: 140, h: 56, label: 'Browser' },
      { x: 200, y: 114, w: 180, h: 72, label: 'Client', sub: '(nginx + React)' },
      { x: 450, y: 122, w: 160, h: 56, label: 'Server API' },
      { x: 470, y: 236, w: 120, h: 48, label: 'SQLite' },
      { x: 750, y: 40, w: 170, h: 56, label: 'Socket on host A' },
      { x: 750, y: 204, w: 170, h: 56, label: 'Socket on host B' },
      { x: 980, y: 40, w: 150, h: 56, label: 'Docker Engine A' },
      { x: 980, y: 204, w: 150, h: 56, label: 'Docker Engine B' },
    ],
    edges: [
      { d: 'M150 150H200' },
      { d: 'M380 150H450', label: '/api', lx: 415, ly: 136 },
      { d: 'M530 178V236' },
      { d: 'M610 150C680 150 680 68 750 68', label: 'HTTPS + key', lx: 680, ly: 100 },
      { d: 'M610 150C680 150 680 232 750 232', label: 'HTTPS + key', lx: 680, ly: 200 },
      { d: 'M920 68H980' },
      { d: 'M920 232H980' },
    ],
  },
  {
    id: 'v',
    viewBox: '0 0 360 448',
    nodes: [
      { x: 100, y: 8, w: 160, h: 44, label: 'Browser' },
      { x: 90, y: 88, w: 180, h: 64, label: 'Client', sub: '(nginx + React)' },
      { x: 100, y: 188, w: 160, h: 44, label: 'Server API' },
      { x: 286, y: 188, w: 68, h: 44, label: 'SQLite' },
      { x: 8, y: 316, w: 164, h: 44, label: 'Socket on host A' },
      { x: 188, y: 316, w: 164, h: 44, label: 'Socket on host B' },
      { x: 8, y: 396, w: 164, h: 44, label: 'Docker Engine A' },
      { x: 188, y: 396, w: 164, h: 44, label: 'Docker Engine B' },
    ],
    edges: [
      { d: 'M180 52V88' },
      { d: 'M180 152V188', label: '/api', lx: 210, ly: 170 },
      { d: 'M260 210H286' },
      { d: 'M150 232C150 274 90 274 90 316', label: 'HTTPS + key', lx: 60, ly: 274 },
      { d: 'M210 232C210 274 270 274 270 316', label: 'HTTPS + key', lx: 300, ly: 274 },
      { d: 'M90 360V396' },
      { d: 'M270 360V396' },
    ],
  },
]

const bullets = [
  'The Client only talks to the Server.',
  'The Server never connects to a Docker Engine. It calls each Socket over HTTPS.',
  'Each Socket only talks to the Docker Engine on its own host, through the local Unix socket.',
  "The Server pairs with each Socket using the Socket's key and pins the Socket's certificate.",
]

const stack = [
  {
    part: 'Client',
    items: ['React 19', 'TypeScript', 'Vite', 'React Router', 'TanStack Query', 'React Flow', 'Tailwind CSS', 'shadcn/ui (Radix UI)', 'Monaco editor'],
  },
  { part: 'Server', items: ['.NET 11', 'ASP.NET Core', 'FastEndpoints', 'Entity Framework Core', 'SQLite', 'Refit'] },
  { part: 'Socket', items: ['.NET 11', 'ASP.NET Core', 'Docker.DotNet', 'Docker Compose v2'] },
  { part: 'Tests', items: ['xUnit v3', 'FakeItEasy', 'FsCheck'] },
  { part: 'Delivery', items: ['Docker images on GitHub Container Registry', 'nginx for the Client'] },
]

const head = ref<HTMLElement>()
const body = ref<HTMLElement>()
onMounted(() => {
  if (head.value) reveal(head.value)
  if (body.value) reveal(body.value, { delay: 0.1 })
})
</script>

<template>
  <section id="architecture" class="architecture" data-track-view>
    <div class="container">
      <div ref="head" class="head">
        <p class="eyebrow">// 04 · architecture</p>
        <h2>A Socket on every host.</h2>
        <p class="sub">
          The Socket runs on each host and talks to the local Docker Engine. The Server stores your hosts and collects
          their data from the Sockets. The Client is the web interface in the browser.
        </p>
      </div>

      <div ref="body">
        <svg
          v-for="l in layouts"
          :key="l.id"
          :class="['diagram', `diagram-${l.id}`]"
          :viewBox="l.viewBox"
          role="img"
          :aria-labelledby="`arch-title-${l.id} arch-desc-${l.id}`"
        >
          <title :id="`arch-title-${l.id}`">DOME architecture</title>
          <desc :id="`arch-desc-${l.id}`">
            The Browser opens the Client (nginx + React). The Client calls the Server API on /api. The Server API stores
            its data in SQLite and calls the Socket on host A and the Socket on host B over HTTPS with each Socket's key.
            Each Socket talks only to the Docker Engine on its own host.
          </desc>
          <defs>
            <marker
              :id="`arch-arrow-${l.id}`"
              viewBox="0 0 10 10"
              refX="10"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto"
            >
              <path class="arrow" d="M0 0L10 5L0 10Z" />
            </marker>
          </defs>
          <path
            v-for="e in l.edges"
            :key="e.d"
            class="edge"
            :d="e.d"
            :marker-end="`url(#arch-arrow-${l.id})`"
          />
          <g v-for="n in l.nodes" :key="n.label">
            <rect class="node" :x="n.x" :y="n.y" :width="n.w" :height="n.h" rx="10" />
            <text class="label" :x="n.x + n.w / 2" :y="n.y + n.h / 2 - (n.sub ? 11 : 0)">{{ n.label }}</text>
            <text v-if="n.sub" class="label sub-label" :x="n.x + n.w / 2" :y="n.y + n.h / 2 + 13">{{ n.sub }}</text>
          </g>
          <template v-for="e in l.edges" :key="`${e.d}-label`">
            <text v-if="e.label" class="label edge-label" :x="e.lx" :y="e.ly">{{ e.label }}</text>
          </template>
        </svg>

        <div class="details">
          <ul class="bullets">
            <li v-for="b in bullets" :key="b">{{ b }}</li>
          </ul>
          <dl class="stack">
            <div v-for="s in stack" :key="s.part" class="row">
              <dt>{{ s.part }}</dt>
              <dd>
                <span v-for="t in s.items" :key="t" class="tag">{{ t }}</span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.architecture {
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

/* Diagram: stacked below 1024px, wide from 1024px */
.diagram {
  width: 100%;
  height: auto;
}
.diagram-v {
  max-width: 30rem;
  margin-inline: auto;
}
.diagram-h {
  display: none;
}
@media (min-width: 1024px) {
  .diagram-h {
    display: block;
  }
  .diagram-v {
    display: none;
  }
}
.node {
  fill: var(--card);
  stroke: var(--border);
  stroke-width: 1.5;
}
.edge {
  fill: none;
  stroke: var(--primary);
  stroke-width: 1.5;
}
.arrow {
  fill: var(--primary);
}
.label {
  fill: var(--text);
  font-family: var(--font-mono);
  font-size: 14px;
  text-anchor: middle;
  dominant-baseline: central;
}
.sub-label {
  fill: var(--text-muted);
}
.edge-label {
  fill: var(--text-muted);
  stroke: var(--bg);
  stroke-width: 6px;
  stroke-linejoin: round;
  paint-order: stroke;
}
/* Static edges are solid; the dashed flow runs only when motion is welcome. */
@media (prefers-reduced-motion: no-preference) {
  .edge {
    stroke-dasharray: 6 6;
    animation: arch-flow var(--dur-flow) linear infinite;
  }
}
@keyframes arch-flow {
  to {
    stroke-dashoffset: -12;
  }
}

.details {
  display: grid;
  gap: var(--space-7);
  margin-top: var(--space-7);
}
@media (min-width: 960px) {
  .details {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
}
.bullets {
  display: grid;
  align-content: start;
  gap: var(--space-3);
  padding-left: var(--space-5);
  color: var(--text-muted);
}
.bullets li::marker {
  color: var(--primary);
}
.stack {
  display: grid;
  gap: var(--space-4);
}
.row {
  display: grid;
  gap: var(--space-2);
}
dt {
  font-family: var(--font-mono);
  font-size: var(--fs-eyebrow);
  letter-spacing: 0.06em;
  color: var(--primary);
}
dd {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin: 0;
}
.tag {
  padding: var(--space-1) var(--space-2);
  background: var(--secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  font-family: var(--font-mono);
  font-size: var(--fs-small);
  color: var(--text);
}
</style>
