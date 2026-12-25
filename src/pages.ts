import type { Component } from 'vue'
import Home from './pages/Home.vue'
import NotFound from './pages/NotFound.vue'

export type Page = { path: string; title: string; description: string; component: Component; preload?: string }

export const pages: Page[] = [
  {
    path: '/',
    title: 'DOME: Your entire Docker infrastructure, under one roof.',
    description:
      'DOME is a self-hosted web app that shows and manages the Docker containers and Compose stacks on all your hosts from one place.',
    component: Home,
    preload: '/media/topology.jpg',
  },
]

// served as dist/404.html for unknown URLs, so it is kept out of pages and the sitemap
export const notFound: Page = {
  path: '/404.html',
  title: 'Page not found | DOME',
  description: 'This page does not exist or has moved.',
  component: NotFound,
}
