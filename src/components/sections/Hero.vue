<script setup lang="ts">
import { REPO_URL } from '../../site'
import AppFrame from '../ui/AppFrame.vue'
// No reveal here: the hero is above the fold and holds the LCP image.
</script>

<template>
  <section id="hero" class="hero">
    <div class="container">
      <div class="copy">
        <p class="eyebrow">// docker orchestration &amp; management engine</p>
        <h1>Your entire Docker infrastructure, <span class="accent">under one roof.</span></h1>
        <p class="sub">
          DOME is a self-hosted web app that shows and manages the Docker containers and Compose stacks on all your
          hosts from one place.
        </p>
        <div class="ctas">
          <a class="btn primary" href="/install/">Get started</a>
          <a class="btn secondary" :href="REPO_URL">View on GitHub</a>
        </div>
      </div>
      <div class="shot">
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
.shot {
  position: relative;
  z-index: 0; /* keeps the glow behind the frame but above the page */
  margin-top: var(--space-7);
}
</style>
