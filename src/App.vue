<script setup lang="ts">
import SiteHeader from './components/sections/SiteHeader.vue'
import Hero from './components/sections/Hero.vue'
import Problem from './components/sections/Problem.vue'
import Tour from './components/sections/Tour.vue'
import Features from './components/sections/Features.vue'
import Architecture from './components/sections/Architecture.vue'
import Install from './components/sections/Install.vue'
import SiteFooter from './components/sections/SiteFooter.vue'
</script>

<template>
  <SiteHeader />
  <main id="main" tabindex="-1">
    <Hero />
    <Problem />
    <Tour />
    <Features />
    <Architecture />
    <Install />
  </main>
  <SiteFooter />
</template>
