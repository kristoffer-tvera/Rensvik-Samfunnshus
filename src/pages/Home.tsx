import { Link } from 'wouter'
import CallToAction from '../components/CallToAction'
import home from '../data/home.json'
import rooms from '../data/rooms.json'
import site from '../data/site.json'
import { usePageTitle } from '../lib/hooks'

export default function Home() {
  usePageTitle()
  const { hero, facts, occasions, accessibility, cta } = home

  return (
    <>
      <section className="hero" style={{ backgroundImage: `url(${hero.image})` }}>
        <div className="hero__overlay">
          <div className="container hero__content">
            <p className="eyebrow eyebrow--light">{hero.eyebrow}</p>
            <h1>{hero.title}</h1>
            <p className="lead lead--light">{hero.lead}</p>
            <div className="hero__actions">
              <Link className="button" href="/utleie">
                Se priser og regler
              </Link>
              <Link className="button button--glass" href="/bilder">
                Se bilder
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container facts" aria-label="Fakta om huset">
        {facts.map((fact) => (
          <div className="fact" key={fact.label}>
            <p className="fact__value">{fact.value}</p>
            <p className="fact__label">{fact.label}</p>
            <p className="fact__detail">{fact.detail}</p>
          </div>
        ))}
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>{occasions.title}</h2>
            <p>{occasions.lead}</p>
          </div>
          <ul className="occasions">
            {occasions.items.map((item) => (
              <li className="occasion" key={item.title}>
                <img src={item.image} alt="" loading="lazy" />
                <div className="occasion__text">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section__head">
            <h2>Rommene</h2>
            <p>Fire rom å velge mellom. Kjøkken og hall er alltid inkludert i leieprisen.</p>
          </div>
          <ul className="rooms">
            {rooms.map((room) => (
              <li className="room" key={room.id}>
                <img src={room.image} alt="" loading="lazy" />
                <div className="room__body">
                  <p className="badge">{room.capacity}</p>
                  <h3>{room.name}</h3>
                  <p>{room.summary}</p>
                  <ul className="ticks">
                    {room.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <h2>{accessibility.title}</h2>
            <p>{accessibility.text}</p>
          </div>
          <div className="card">
            <h2 className="card__title">Finn frem</h2>
            <address>
              {site.address.street}
              <br />
              {site.address.postcode} {site.address.city}
            </address>
            <p className="muted">Ved riksvei 70, like ved Rensvik Skole.</p>
            <a className="text-link" href={site.address.mapUrl} target="_blank" rel="noreferrer">
              Åpne i kart<span className="visually-hidden"> (åpnes i ny fane)</span> →
            </a>
          </div>
        </div>
      </section>

      <CallToAction title={cta.title} text={cta.text} />
    </>
  )
}
