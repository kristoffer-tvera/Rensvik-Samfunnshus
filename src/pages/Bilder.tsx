import Gallery from '../components/Gallery'
import PageHeader from '../components/PageHeader'
import gallery from '../data/gallery.json'
import { usePageTitle } from '../lib/hooks'

export default function Bilder() {
  usePageTitle('Bilder')
  return (
    <>
      <PageHeader
        eyebrow="Bilder"
        title="Se hvordan huset ser ut"
        lead="Bildearkivet oppdateres fortløpende. Klikk på et bilde for å se det større."
      />
      <section className="section section--flush">
        <div className="container">
          <Gallery photos={gallery.photos} categories={gallery.categories} />
        </div>
      </section>
    </>
  )
}
