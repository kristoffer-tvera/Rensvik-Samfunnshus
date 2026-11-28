import { useState } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'

export interface Photo {
  src: string
  alt: string
  category: string
  width: number
  height: number
}

/** Filterable masonry grid that opens a lightbox on click. */
export default function Gallery({ photos, categories }: { photos: Photo[]; categories: string[] }) {
  const [category, setCategory] = useState(categories[0])
  const [index, setIndex] = useState(-1)

  const visible = category === categories[0] ? photos : photos.filter((photo) => photo.category === category)

  return (
    <>
      <div className="chips" role="group" aria-label="Filtrer bilder">
        {categories.map((name) => (
          <button
            key={name}
            type="button"
            className="chip"
            aria-pressed={name === category}
            onClick={() => setCategory(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <ul className="gallery">
        {visible.map((photo, i) => (
          <li key={photo.src}>
            <button type="button" className="gallery__item" onClick={() => setIndex(i)}>
              <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" />
              <span className="visually-hidden">Åpne bilde i stor visning</span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={visible.map((photo) => ({ src: photo.src, alt: photo.alt }))}
        labels={{
          Previous: 'Forrige bilde',
          Next: 'Neste bilde',
          Close: 'Lukk',
        }}
      />
    </>
  )
}
