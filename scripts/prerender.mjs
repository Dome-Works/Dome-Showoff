import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'

const dist = new URL('../dist/', import.meta.url)
const marker = '<!--app-html-->'
const template = await readFile(new URL('index.html', dist), 'utf8')
if (!template.includes(marker)) throw new Error(`prerender: ${marker} is missing from dist/index.html`)

const { pages, render } = await import(new URL('.ssr/entry-server.js', dist))

for (const page of pages) {
  const html = await render(page)
  const h1 = html.match(/<h1/g)?.length ?? 0
  if (h1 !== 1) throw new Error(`prerender: ${page.path} has ${h1} <h1 elements, expected exactly 1`)
  const dir = new URL(`.${page.path.replace(/\/?$/, '/')}`, dist)
  await mkdir(dir, { recursive: true })
  // replacer function: keeps `$` sequences in the HTML literal
  await writeFile(new URL('index.html', dir), template.replace(marker, () => html))
}

await rm(new URL('.ssr/', dist), { recursive: true })
