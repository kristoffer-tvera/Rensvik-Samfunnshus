import { renderToString } from 'react-dom/server'
import { Router } from 'wouter'
import App from './App'
import { buildHead, routePaths } from './lib/seo'

/** Paths that are prerendered to their own HTML file. */
export const routes = routePaths

/** Renders one page to static HTML plus the <head> tags that belong to it. */
export function render(path: string) {
  const html = renderToString(
    <Router ssrPath={path}>
      <App />
    </Router>,
  )
  return { html, head: buildHead(path) }
}
