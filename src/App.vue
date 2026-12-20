<script setup lang="ts">
import SiteHeader from './components/sections/SiteHeader.vue'
import Hero from './components/sections/Hero.vue'
import Problem from './components/sections/Problem.vue'
import Tour from './components/sections/Tour.vue'
import SiteFooter from './components/sections/SiteFooter.vue'
</script>

<template>
  <SiteHeader />
  <main>
    <Hero />
    <Problem />
    <Tour />
    <!-- S6 to S8: Features, Architecture, Install, Roadmap -->
  </main>
  <SiteFooter />
</template>
