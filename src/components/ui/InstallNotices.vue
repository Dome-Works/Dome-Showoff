<template>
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
</template>

<style scoped>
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
</style>
