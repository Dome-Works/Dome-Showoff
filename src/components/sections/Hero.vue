<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { REPO_URL } from '../../site'
import { reveal } from '../../motion'
import AppFrame from '../ui/AppFrame.vue'

const copy = ref<HTMLElement>()
const shot = ref<HTMLElement>()
onMounted(() => {
  if (copy.value) reveal(copy.value)
  if (shot.value) reveal(shot.value, { delay: 0.1 })
})
</script>

<template>
  <section class="hero">
    <div class="container">
      <div ref="copy" class="copy">
        <p class="eyebrow">// docker orchestration &amp; management engine</p>
        <h1>Your entire Docker infrastructure, <span class="accent">under one roof.</span></h1>
        <p class="sub">
          DOME is a self-hosted web app that shows and manages the Docker containers and Compose stacks on all your
          hosts from one place.
        </p>
        <div class="ctas">
          <a class="btn primary" href="#install">Get started</a>
          <a class="btn secondary" :href="REPO_URL">View on GitHub</a>
        </div>
      </div>
      <div ref="shot" class="shot">
        <AppFrame
          src="/media/topology.jpg"
          alt="DOME Topology tab for the host nas: the media and monitoring Compose stacks with their running containers, and a services tree of all hosts on the right."
          :width="1600"
          :height="850"
          eager
          glow
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding-block: var(--space-8) var(--section-y);
  overflow-x: clip;
}
.copy {
  max-width: 52rem;
  margin-inline: auto;
  text-align: center;
  display: grid;
  justify-items: center;
  gap: var(--space-5);
}
.accent {
  color: var(--primary);
}
.sub {
  max-width: 40rem;
  color: var(--text-muted);
}
.ctas {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-3);
}
.btn {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 var(--space-5);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  font-weight: 600;
  text-decoration: none;
  transition: background-color var(--dur-fast) var(--ease-out);
}
.primary {
  background: var(--primary);
  border-color: var(--primary);
  color: var(--on-primary);
}
.primary:hover {
  background: color-mix(in srgb, var(--primary) 85%, var(--text));
}
.secondary {
  background: var(--secondary);
  color: var(--text);
}
.secondary:hover {
  background: var(--muted);
}
.shot {
  position: relative;
  z-index: 0; /* keeps the glow behind the frame but above the page */
  margin-top: var(--space-7);
}
</style>
