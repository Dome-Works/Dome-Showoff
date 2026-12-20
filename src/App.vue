<script setup lang="ts">
import SiteHeader from './components/sections/SiteHeader.vue'
import Hero from './components/sections/Hero.vue'
import Problem from './components/sections/Problem.vue'
import Tour from './components/sections/Tour.vue'
import Features from './components/sections/Features.vue'
import Architecture from './components/sections/Architecture.vue'
import SiteFooter from './components/sections/SiteFooter.vue'
</script>

<template>
  <SiteHeader />
  <main>
    <Hero />
    <Problem />
    <Tour />
    <Features />
    <Architecture />
    <!-- S7 to S8: Install, Roadmap -->
  </main>
  <SiteFooter />
</template>
