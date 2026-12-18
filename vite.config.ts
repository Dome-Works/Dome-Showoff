import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// GitHub Pages can't set headers, so CSP ships as a <meta>. Build only: Vite dev needs inline styles + HMR websocket.
// PostHog: eu.i = ingest, eu-assets.i = remote config/scripts.
const CSP = [
  "default-src 'self'",
  "script-src 'self' https://eu-assets.i.posthog.com",
  "connect-src 'self' https://eu.i.posthog.com https://eu-assets.i.posthog.com",
  "img-src 'self' https://app.aikido.dev https://sonarcloud.io",
  "style-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ')

export default defineConfig({
  base: '/',
  plugins: [
    vue(),
    {
      name: 'csp',
      apply: 'build',
      transformIndexHtml: () => [{ tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' }],
    },
  ],
})
