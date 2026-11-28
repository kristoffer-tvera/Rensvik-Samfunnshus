import { useEffect } from 'react'
import { useLocation } from 'wouter'
import site from '../data/site.json'

/** Sets the document title, e.g. "Utleie · Rensvik Samfunnshus". */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${site.name}` : `${site.name} · ${site.tagline}`
  }, [title])
}

/** Scrolls to the top whenever the route changes. */
export function useScrollToTop() {
  const [location] = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [location])
}
