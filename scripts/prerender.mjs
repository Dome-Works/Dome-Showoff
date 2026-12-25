import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'

const dist = new URL('../dist/', import.meta.url)
const origin = 'https://dome-works.nl'
const image = `${origin}/media/og.jpg`
const imageAlt = 'DOME topology view of the host nas, with the media and monitoring stacks linked to their running containers.'
const headMarker = '<!--app-head-->'
const htmlMarker = '<!--app-html-->'
let template = await readFile(new URL('index.html', dist), 'utf8')
for (const marker of [headMarker, htmlMarker]) {
  if (!template.includes(marker)) throw new Error(`prerender: ${marker} is missing from dist/index.html`)
}
// the title in index.html is for the dev server only, each page brings its own
template = template.replace('<title>DOME</title>', '')

const { pages, notFound, render, VERSION, REPO_URL } = await import(new URL('.ssr/entry-server.js', dist))
// every rendered page, including the 404 page, which is not in pages (no sitemap entry)
const all = [...pages, notFound]

for (const key of ['title', 'description']) {
  if (new Set(all.map((page) => page[key])).size !== all.length) {
    throw new Error(`prerender: two pages share a ${key}`)
  }
}

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }
const escape = (value) => value.replace(/[&<>"]/g, (char) => entities[char])
// JSON-LD for the home page; \u003c keeps the JSON from closing the script tag
const structuredData = (page) =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', name: 'DOME', url: `${origin}/` },
      {
        '@type': 'SoftwareApplication',
        name: 'DOME',
        alternateName: 'Docker Orchestration & Management Engine',
        description: page.description,
        url: `${origin}/`,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Linux',
        softwareVersion: VERSION,
        license: 'https://www.gnu.org/licenses/gpl-3.0.html',
        image,
        sameAs: REPO_URL,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      },
    ],
  }).replaceAll('<', String.raw`\u003c`)

function head(page) {
  const title = escape(page.title)
  const description = escape(page.description)
  const base = [`<title>${title}</title>`, `<meta name="description" content="${description}" />`]
  // the 404 page is not indexed: no canonical, social or structured data
  if (page === notFound) return [...base, `<meta name="robots" content="noindex" />`].join('\n    ')
  const url = escape(origin + page.path)
  return [
    ...base,
    page.preload && `<link rel="preload" as="image" href="${escape(page.preload)}" fetchpriority="high" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:site_name" content="DOME" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escape(imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    page.path === '/' && `<script type="application/ld+json">${structuredData(page)}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ')
}

for (const page of all) {
  const html = await render(page)
  const h1 = html.match(/<h1/g)?.length ?? 0
  if (h1 !== 1) throw new Error(`prerender: ${page.path} has ${h1} <h1 elements, expected exactly 1`)
  // the 404 page is a file at the dist root, every other page is an index.html in a folder
  const dir = page === notFound ? dist : new URL(`.${page.path.replace(/\/?$/, '/')}`, dist)
  await mkdir(dir, { recursive: true })
  // replacer functions: keep `$` sequences literal
  const document = template.replace(headMarker, () => head(page)).replace(htmlMarker, () => html)
  const titles = document.match(/<title>/g)?.length ?? 0
  if (titles !== 1) throw new Error(`prerender: ${page.path} has ${titles} <title> elements, expected exactly 1`)
  await writeFile(new URL(page === notFound ? '404.html' : 'index.html', dir), document)
}

const urls = pages.map((page) => `  <url>\n    <loc>${escape(origin + page.path)}</loc>\n  </url>\n`)
await writeFile(
  new URL('sitemap.xml', dist),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('')}</urlset>\n`,
)

await rm(new URL('.ssr/', dist), { recursive: true })
