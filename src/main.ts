import { createApp } from 'vue'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource-variable/ibm-plex-sans'
import './styles/tokens.css'
import './styles/base.css'
import App from './App.vue'
import { initAnalytics } from './analytics'

createApp(App).mount('#app')
initAnalytics()
