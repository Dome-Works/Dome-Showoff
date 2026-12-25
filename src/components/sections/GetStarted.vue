<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { reveal } from '../../motion'
import { track } from '../../analytics'
import { REPO_URL } from '../../site'
import CodeBlock from '../ui/CodeBlock.vue'
import InstallNotices from '../ui/InstallNotices.vue'

const head = ref<HTMLElement>()
const body = ref<HTMLElement>()
onMounted(() => {
  if (head.value) reveal(head.value)
  if (body.value) reveal(body.value, { delay: 0.1 })
})
</script>

<template>
  <!-- Short on purpose: the full steps live on /install/. -->
  <section id="install" class="get-started" data-track-view>
    <div class="container">
      <div ref="head" class="head">
        <p class="eyebrow">// 05 · install</p>
        <h2>Get started with Docker Compose.</h2>
        <p class="sub">
          Download <a :href="`${REPO_URL}/blob/main/docker-compose.yml`"><code>docker-compose.yml</code></a> and start
          DOME. The install guide covers the rest, from the admin account to your first host.
        </p>
      </div>

      <div ref="body" class="body">
        <InstallNotices />
        <CodeBlock
          :lines="['docker compose up -d']"
          @copied="(e) => track('install_command_copied', { success: e.success, step: 'start', method: 'published' })"
        />
        <a class="btn primary" href="/install/">Open the install guide</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.get-started {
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
.body {
  max-width: 48rem;
}
.btn {
  margin-top: var(--space-5);
}
</style>
