import { useEffect } from 'react'
import { useLocation } from 'wouter'
import { getPageMeta } from './seo'

function setTag(selector: string, create: () => HTMLElement, attribute: string, value: string | undefined) {
  let element = document.head.querySelector<HTMLElement>(selector)
  if (value === undefined) {
    element?.remove()
    return
  }
  if (!element) {
    element = create()
    document.head.appendChild(element)
  }
  element.setAttribute(attribute, value)
}

function metaByName(name: string, value: string | undefined) {
  setTag(
    `meta[name="${name}"]`,
    () => Object.assign(document.createElement('meta'), { name }),
    'content',
    value,
  )
}

function metaByProperty(property: string, value: string | undefined) {
  setTag(
    `meta[property="${property}"]`,
    () => {
      const element = document.createElement('meta')
      element.setAttribute('property', property)
      return element
    },
    'content',
    value,
  )
}

/**
 * Keeps <title>, description, canonical and social tags in sync with the route
 * during client-side navigation. On first load they are already in the
 * prerendered HTML, so this is a no-op for crawlers that skip JavaScript.
 */
export function usePageMeta() {
  const [location] = useLocation()

  useEffect(() => {
    const meta = getPageMeta(location)
    document.title = meta.title
    metaByName('description', meta.description)
    metaByName('robots', meta.noindex ? 'noindex' : undefined)
    metaByProperty('og:title', meta.title)
    metaByProperty('og:description', meta.description)
    metaByProperty('og:url', meta.canonical)
    metaByName('twitter:title', meta.title)
    metaByName('twitter:description', meta.description)
    setTag(
      'link[rel="canonical"]',
      () => Object.assign(document.createElement('link'), { rel: 'canonical' }),
      'href',
      meta.canonical,
    )
  }, [location])
}

/** Scrolls to the top whenever the route changes. */
export function useScrollToTop() {
  const [location] = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [location])
}
