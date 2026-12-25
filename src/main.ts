import { createApp, createSSRApp } from 'vue'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource-variable/ibm-plex-sans'
import './styles/tokens.css'
import './styles/base.css'
import App from './App.vue'
import { initAnalytics } from './analytics'
import { notFound, pages } from './pages'

const path = location.pathname.replace(/index\.html$/, '')
const page = pages.find((p) => p.path === path) ?? notFound

// dev serves an empty shell, so there is nothing to hydrate there
const create = import.meta.env.DEV ? createApp : createSSRApp
create(App, { page: page.component }).mount('#app')
initAnalytics()
