<script setup lang="ts">
import AppFrame from '../components/ui/AppFrame.vue'
import PageIntro from '../components/ui/PageIntro.vue'
import PageSection from '../components/ui/PageSection.vue'

// Copy from "Content facts" in DESIGN.md.
</script>

<template>
  <PageIntro eyebrow="// compose" title="A web UI for Docker Compose stacks">
    <p>Create, edit and deploy Compose stacks in your browser, on any host connected to DOME.</p>
    <a class="btn primary" href="/install/">Install DOME</a>
  </PageIntro>

  <div class="container shot">
    <AppFrame
      src="/media/compose-editor.jpg"
      alt="Compose file of the monitoring stack on nas, open for editing in DOME with Cancel and Save buttons. It defines the uptime-kuma and ntfy services and a kuma-data volume."
      :width="1600"
      :height="850"
      eager
    />
    <p class="caption">Editing the Compose file of a stack in the browser.</p>
  </div>

  <PageSection id="edit-deploy" title="Edit and deploy">
    <p>Work on your stacks from the Stacks tab of each host.</p>
    <ul>
      <li>Create a stack and write its Compose file in the built-in editor.</li>
      <li>Edit the file of a stack you made in DOME, then deploy it.</li>
      <li>Bring a stack down.</li>
      <li>Delete stacks you no longer need.</li>
      <li>
        Press Ctrl+K or Cmd+K to open the command palette. From there, start, stop or deploy the selected container or
        stack.
      </li>
    </ul>
  </PageSection>

  <PageSection id="stack-contents" title="See what a stack runs">
    <p>Check what runs on a host before and after you deploy. Each host has its own tabs.</p>
    <ul>
      <li>The Topology tab shows a diagram of the containers, grouped by Compose stack.</li>
      <li>The Containers tab is a table you can sort and filter.</li>
      <li>For every mounted volume, see its name, mount path, size and read-only or read-write status.</li>
    </ul>
  </PageSection>

  <div class="container">
    <AppFrame
      src="/media/topology.jpg"
      alt="Topology diagram of the host nas: the media stack links to media-jellyfin-1, and the monitoring stack links to its uptime-kuma and ntfy containers, all running."
      :width="1600"
      :height="850"
    />
    <p class="caption">The media and monitoring stacks on nas, each with its containers.</p>
  </div>

  <PageSection id="compose-files" title="Where Compose files live">
    <p>
      The Socket, the small agent on each host, writes stack Compose files to <code>/var/lib/dome/compose</code> on that
      host. <code>DOME_COMPOSE_ROOT</code> sets this folder.
    </p>
    <p>
      The path must be the same inside and outside the container, so that bind mounts in your stacks resolve. Keep the
      default.
    </p>
    <p>
      The shipped <code>docker-compose.yml</code> fixes the path inside the container, so changing only
      <code>DOME_COMPOSE_ROOT</code> makes the two paths differ.
    </p>
    <p><a href="/install/#configuration">See all environment variables</a></p>
  </PageSection>

  <PageSection id="image-updates" title="Spot image updates">
    <p>An icon shows when a newer tag of a public Docker Hub or GHCR image exists.</p>
    <p>Private images and other registries are not checked.</p>
  </PageSection>

  <PageSection id="limits" title="Good to know">
    <ul>
      <li>Stacks found on the host but not made in DOME are read-only.</li>
      <li>The topology does not show networks or dependencies between containers.</li>
      <li>Stack and container data loads on demand, not from live Docker events.</li>
      <li>
        Do you run more than one host? <a href="/multi-host/">Manage Docker on multiple hosts</a> from one web interface.
      </li>
    </ul>
  </PageSection>
</template>

<style scoped>
.shot {
  margin-top: var(--space-7);
}
.caption {
  margin-top: var(--space-3);
  color: var(--text-muted);
  font-size: var(--fs-small);
}
</style>
