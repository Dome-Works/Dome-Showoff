<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { reveal } from '../../motion'
import { useTabs } from '../../tabs'
import { track } from '../../analytics'
import { REPO_URL } from '../../site'
import CodeBlock from '../ui/CodeBlock.vue'

// `html` holds static copy from DESIGN.md only (inline code and links), never user input.
type Step = { id: string; html: string; cmd?: string[]; after?: string; host?: boolean }

// The defaults are the home page texts. `guide` adds a link to the install guide.
withDefaults(defineProps<{ eyebrow?: string; heading?: string; guide?: boolean }>(), {
  eyebrow: '// 05 · install',
  heading: 'Get started with Docker Compose.',
  guide: false,
})

const published: Step[] = [
  {
    id: 'download',
    html: `Download <a href="${REPO_URL}/blob/main/docker-compose.yml"><code>docker-compose.yml</code></a> or clone the repository.`,
  },
  { id: 'start', html: 'Start DOME:', cmd: ['docker compose up -d'] },
  { id: 'open', html: 'Open <code>http://localhost:5200</code> and create the admin account.' },
  {
    id: 'key',
    html: "Get the Socket's key:",
    cmd: ['docker logs dome-socket'],
    after: 'Copy the key from the <code>DOME SOCKET KEY</code> block.',
  },
  { id: 'host', html: 'Go to <strong>Hosts</strong>, choose <strong>Add host</strong> and enter:', host: true },
]

const source: Step[] = [
  {
    id: 'build',
    html: 'Clone the repository and build DOME:',
    cmd: [
      'git clone https://github.com/Dome-Works/DOME.git',
      'cd DOME',
      'docker compose -f dev.docker-compose.yml up --build -d',
    ],
  },
  ...published.slice(2), // then steps 3 to 5 of the published images
]

const tabs = [
  { id: 'published', label: 'Published images', steps: published },
  { id: 'source', label: 'From source', steps: source },
] as const
type Method = (typeof tabs)[number]['id']

const keyStep = (steps: Step[]) => steps.findIndex((s) => s.id === 'key') + 1

const { active, select, onKey } = useTabs(
  'install',
  tabs.map((t) => t.id),
  (id) => track('install_tab_selected', { method: id }),
)

function onCopied(success: boolean, step: string, method: Method) {
  track('install_command_copied', { success, step, method })
}

const head = ref<HTMLElement>()
const body = ref<HTMLElement>()
onMounted(() => {
  if (head.value) reveal(head.value)
  if (body.value) reveal(body.value, { delay: 0.1 })
})
</script>

<template>
  <section id="install" class="install" data-track-view>
    <div class="container">
      <div ref="head" class="head">
        <p class="eyebrow">{{ eyebrow }}</p>
        <h2>{{ heading }}</h2>
        <p class="sub">Run the published images, or build DOME from source.</p>
      </div>

      <div ref="body">
        <div class="notices">
          <p class="notice">
            <strong>Pre-1.0:</strong> DOME is in active development and is not production-ready before version 1.0.
            Breaking changes can occur between releases.
          </p>
          <p class="notice caution">
            <strong>Caution:</strong> The DOME Socket has privileged access to the Docker Engine. Run DOME on a trusted
            homelab or private network. Do not expose the Server, Socket or Client to the internet without extra access
            controls.
          </p>
        </div>

        <div class="tablist" role="tablist" aria-label="Install method" @keydown="onKey">
          <button
            v-for="(t, i) in tabs"
            :id="`install-tab-${t.id}`"
            :key="t.id"
            type="button"
            role="tab"
            class="tab"
            :aria-selected="i === active"
            :aria-controls="`install-panel-${t.id}`"
            :tabindex="i === active ? 0 : -1"
            @click="select(i)"
          >
            {{ t.label }}
          </button>
        </div>

        <!-- All panels share one grid cell: the tallest sets the height, so switching tabs does not shift the page. -->
        <div class="panels">
          <div
            v-for="(t, i) in tabs"
            :id="`install-panel-${t.id}`"
            :key="t.id"
            role="tabpanel"
            class="panel"
            :class="{ off: i !== active }"
            :aria-labelledby="`install-tab-${t.id}`"
            :tabindex="i === active ? 0 : -1"
          >
            <ol class="steps">
              <li v-for="s in t.steps" :key="s.id" class="step">
                <p v-html="s.html" />
                <CodeBlock v-if="s.cmd" :lines="s.cmd" @copied="(e) => onCopied(e.success, s.id, t.id)" />
                <p v-if="s.after" v-html="s.after" />
                <dl v-if="s.host" class="fields">
                  <dt>Name</dt>
                  <dd><code>Local</code></dd>
                  <dt>Address</dt>
                  <dd><code>https://socket:8080</code></dd>
                  <dt>Key</dt>
                  <dd>The key from step {{ keyStep(t.steps) }}</dd>
                </dl>
              </li>
            </ol>
            <p class="done">DOME pairs with the Socket and the host status turns green.</p>
            <div v-if="t.id === 'published'" class="update">
              <p>To update:</p>
              <CodeBlock
                :lines="['docker compose pull', 'docker compose up -d']"
                @copied="(e) => onCopied(e.success, 'update', t.id)"
              />
            </div>
          </div>
        </div>

        <div class="more">
          <p>
            <a href="/multi-host/#add-host">More hosts</a>: run a Socket on every Docker host (the
            <code>socket</code> service from <code>docker-compose.yml</code>); the Server must reach it over HTTPS.
          </p>
          <a v-if="guide" class="guide" href="/install/">Install guide: configuration, backups and updates</a>
          <a class="guide" :href="`${REPO_URL}#getting-started`">Full guide on GitHub</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.install {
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
.notices {
  display: grid;
  gap: var(--space-3);
  max-width: 48rem;
  margin-bottom: var(--space-5);
}
.notice {
  padding: var(--space-3) var(--space-4);
  background: var(--surface);
  border: 1px solid var(--status-paused);
  border-radius: var(--radius-sm);
  font-size: var(--fs-small);
}
.caution {
  border-color: var(--status-error);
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
  max-width: 48rem;
}
.off {
  visibility: hidden;
}
.steps {
  display: grid;
  gap: var(--space-5);
  padding: 0;
  list-style: none;
  counter-reset: step;
}
.step {
  position: relative;
  display: grid;
  gap: var(--space-3);
  min-width: 0;
  padding-left: calc(28px + var(--space-4));
  counter-increment: step;
}
.step::before {
  content: counter(step);
  position: absolute;
  left: 0;
  top: 0;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border: 1px solid var(--border);
  border-radius: var(--radius-pill);
  background: var(--secondary);
  font-family: var(--font-mono);
  font-size: var(--fs-small);
  color: var(--primary);
}
:deep(code) {
  font-size: 0.9em;
  overflow-wrap: anywhere;
}
.step p :deep(code),
.fields code,
.more code {
  padding: 0 var(--space-1);
  background: var(--secondary);
  border-radius: var(--radius-sm);
}
.fields {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: var(--space-2) var(--space-5);
  width: fit-content;
  max-width: 100%;
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
  font-size: var(--fs-small);
}
dt {
  font-family: var(--font-mono);
  color: var(--text-muted);
}
dd {
  margin: 0;
}
.done {
  color: var(--status-running);
}
.update {
  display: grid;
  gap: var(--space-3);
}
.more {
  display: grid;
  gap: var(--space-3);
  justify-items: start;
  max-width: 48rem;
  margin-top: var(--space-7);
  padding-top: var(--space-5);
  border-top: 1px solid var(--border);
  color: var(--text-muted);
}
.guide {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-family: var(--font-mono);
  font-size: var(--fs-small);
}
</style>
