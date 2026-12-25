<template>
  <section class="not-found">
    <div class="container">
      <div class="copy">
        <p class="eyebrow">// 404</p>
        <h1>Page not found.</h1>
        <p class="sub">This page does not exist or has moved.</p>
        <a class="btn primary" href="/">Back to home</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.not-found {
  padding-block: var(--space-8) var(--section-y);
}
.copy {
  max-width: 52rem;
  margin-inline: auto;
  text-align: center;
  display: grid;
  justify-items: center;
  gap: var(--space-5);
}
.sub {
  max-width: 40rem;
  color: var(--text-muted);
}
</style>
