import { Link } from 'wouter'
import site from '../data/site.json'

interface CallToActionProps {
  title: string
  text: string
  /** Show the secondary "Se priser" link. Turn off on the pricing page itself. */
  showPrices?: boolean
  /** Show the phone number as a secondary option. Reserved for special cases and unanswered questions. */
  showPhone?: boolean
  /** Label for the primary booking button. */
  bookLabel?: string
}

export default function CallToAction({ title, text, showPrices = true, showPhone = false, bookLabel = 'Gå til booking' }: CallToActionProps) {
  return (
    <section className="cta">
      <div className="container cta__inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta__actions">
          <Link className="button" href="/utleie">
            {bookLabel}
          </Link>
          {showPrices && (
            <Link className="button button--ghost" href="/utleie">
              Se priser
            </Link>
          )}
          {showPhone && (
            <a className="button button--ghost" href={site.phone.href}>
              Ring {site.phone.label}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
