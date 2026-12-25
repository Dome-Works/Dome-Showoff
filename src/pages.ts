import type { Component } from 'vue'
import Compose from './pages/Compose.vue'
import Home from './pages/Home.vue'
import InstallGuide from './pages/InstallGuide.vue'
import MultiHost from './pages/MultiHost.vue'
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
  {
    path: '/install/',
    title: 'Install DOME with Docker Compose',
    description:
      'Install DOME with Docker Compose, pin a version, set environment variables, back up your data and reset the admin password.',
    component: InstallGuide,
  },
  {
    path: '/multi-host/',
    title: 'Manage Docker on multiple hosts with DOME',
    description:
      'Manage Docker containers and Compose stacks on multiple hosts from one web interface. Run a Socket on each host and add it in DOME.',
    component: MultiHost,
  },
  {
    path: '/compose/',
    title: 'Docker Compose web UI: edit and deploy stacks | DOME',
    description:
      'A self-hosted web UI for Docker Compose. Create, edit and deploy stacks in the browser, on any Docker host connected to DOME.',
    component: Compose,
  },
]

// served as dist/404.html for unknown URLs, so it is kept out of pages and the sitemap
export const notFound: Page = {
  path: '/404.html',
  title: 'Page not found | DOME',
  description: 'This page does not exist or has moved.',
  component: NotFound,
}
