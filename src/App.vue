<script setup lang="ts">
import type { Component } from 'vue'
import SiteHeader from './components/sections/SiteHeader.vue'
import SiteFooter from './components/sections/SiteFooter.vue'

defineProps<{ page: Component }>()
</script>

<template>
  <SiteHeader />
  <main id="main" tabindex="-1">
    <component :is="page" />
  </main>
  <SiteFooter />
</template>
