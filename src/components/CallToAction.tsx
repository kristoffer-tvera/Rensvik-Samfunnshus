import { Link } from 'wouter'
import site from '../data/site.json'

interface CallToActionProps {
  title: string
  text: string
  /** Show the secondary "Se priser" link. Turn off on the pricing page itself. */
  showPrices?: boolean
}

export default function CallToAction({ title, text, showPrices = true }: CallToActionProps) {
  return (
    <section className="cta">
      <div className="container cta__inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta__actions">
          <a className="button" href={site.phone.href}>
            Ring {site.phone.label}
          </a>
          {showPrices && (
            <Link className="button button--ghost" href="/utleie">
              Se priser
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
