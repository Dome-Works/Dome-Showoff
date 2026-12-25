import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import type { Page } from './pages'

export { notFound, pages } from './pages'
export { VERSION, REPO_URL } from './site'

export function render(page: Page): Promise<string> {
  return renderToString(createSSRApp(App, { page: page.component }))
}
