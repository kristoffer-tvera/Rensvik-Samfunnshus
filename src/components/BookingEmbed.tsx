import { useEffect, useRef, useState } from 'react'
import booking from '../data/booking.json'

type Widget = 'form' | 'availability'

const MIN_HEIGHT: Record<Widget, number> = { form: 480, availability: 280 }

/**
 * Renders the hosted booking form or availability calendar.
 *
 * This mirrors what https://booking.bzl.no/embed.js does (an iframe that reports
 * its own height through postMessage), but as a React component, so it mounts and
 * unmounts cleanly and works with prerendering.
 *
 * The booking site must list this website under "Allowed websites" for the form,
 * otherwise the browser refuses to show the iframe (frame-ancestors).
 */
export default function BookingEmbed({ widget, title }: { widget: Widget; title: string }) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [height, setHeight] = useState<number>()

  const query = new URLSearchParams({ embed: '1' })
  if (booking.lang) query.set('lang', booking.lang)
  if (widget === 'availability') {
    query.set('months', String(Math.min(Math.max(booking.availabilityMonths, 1), 6)))
  }
  const path = widget === 'availability' ? '/availability/' : '/public-form/'
  const src = `${booking.origin}${path}${encodeURIComponent(booking.formId)}?${query}`

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      // Only trust our booking origin, and only this very iframe.
      if (event.origin !== booking.origin || event.source !== frame.current?.contentWindow) return
      const data = event.data as { type?: string; height?: unknown } | null
      if (data?.type !== 'timebooking:resize') return
      const next = Number(data.height)
      if (Number.isFinite(next) && next > 0) setHeight(Math.ceil(next))
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  return (
    <iframe
      ref={frame}
      className="booking-embed"
      src={src}
      title={title}
      loading="lazy"
      scrolling="no"
      style={{ height, minHeight: MIN_HEIGHT[widget] }}
    />
  )
}
