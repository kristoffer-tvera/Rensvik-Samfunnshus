// Prerenders every route to static HTML so crawlers (and visitors without
// JavaScript) get real content, titles, meta tags and structured data.
//
// Runs after `vite build` (client) and `vite build --ssr` (server bundle):
//   dist/index.html          template produced by the client build
//   dist-server/entry-server.js   exports render(path) and routes
//
// Output (nginx maps extensionless URLs to these with `try_files $uri.html`):
//   /          -> dist/index.html
//   /utleie    -> dist/utleie.html
//   (unknown)  -> dist/404.html, served with a real 404 status

import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const distDir = path.resolve('dist')
const serverEntry = path.resolve('dist-server/entry-server.js')

const HEAD_MARKER = '<!--seo-head-->'
const APP_MARKER = '<!--app-html-->'

const { render, routes } = await import(pathToFileURL(serverEntry).href)
const template = await readFile(path.join(distDir, 'index.html'), 'utf8')

for (const marker of [HEAD_MARKER, APP_MARKER]) {
  if (!template.includes(marker)) {
    throw new Error(`dist/index.html is missing ${marker}`)
  }
}

async function writePage(route, fileName) {
  const { html, head } = render(route)
  if (!html || html.length < 200) {
    throw new Error(`Rendering ${route} produced no content`)
  }
  // Function replacers: the rendered HTML may contain "$" sequences.
  const page = template.replace(HEAD_MARKER, () => head).replace(APP_MARKER, () => html)
  await writeFile(path.join(distDir, fileName), page)
  console.log(`prerendered ${route.padEnd(12)} -> dist/${fileName}`)
}

for (const route of routes) {
  await writePage(route, route === '/' ? 'index.html' : `${route.slice(1)}.html`)
}

// Any path that is not a known route renders the NotFound page.
await writePage('/__not-found__', '404.html')
