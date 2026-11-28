import { Link } from 'wouter'
import site from '../data/site.json'

export default function CallToAction({ title, text }: { title: string; text: string }) {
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
          <Link className="button button--ghost" href="/utleie">
            Se priser
          </Link>
        </div>
      </div>
    </section>
  )
}
