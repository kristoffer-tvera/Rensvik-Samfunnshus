import { Link } from 'wouter'
import PageHeader from '../components/PageHeader'
import { usePageTitle } from '../lib/hooks'

export default function NotFound() {
  usePageTitle('Fant ikke siden')
  return (
    <>
      <PageHeader eyebrow="404" title="Vi fant ikke siden" lead="Lenken kan være gammel, eller adressen kan være skrevet feil." />
      <section className="section section--flush">
        <div className="container">
          <Link className="button" href="/">
            Til forsiden
          </Link>
        </div>
      </section>
    </>
  )
}
