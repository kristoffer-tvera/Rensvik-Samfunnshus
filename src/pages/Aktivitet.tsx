import CallToAction from '../components/CallToAction'
import PageHeader from '../components/PageHeader'
import activities from '../data/activities.json'
import { usePageTitle } from '../lib/hooks'

export default function Aktivitet() {
  usePageTitle('Aktivitet')
  const { highlight, tenants, weekly } = activities

  return (
    <>
      <PageHeader eyebrow="Aktivitet" title="Liv i huset hele året" lead={activities.intro} />

      <section className="section section--flush">
        <div className="container">
          <article className="feature">
            <div>
              <p className="badge">{highlight.short}</p>
              <h2>{highlight.name}</h2>
              <p>{highlight.text}</p>
              <ul className="ticks">
                {highlight.offers.map((offer) => (
                  <li key={offer}>{offer}</li>
                ))}
              </ul>
              <p className="muted">{highlight.membership}</p>
              <a className="text-link" href={highlight.link.href} target="_blank" rel="noreferrer">
                {highlight.link.label}
                <span className="visually-hidden"> (åpnes i ny fane)</span> →
              </a>
            </div>
            <div className="card">
              <h3 className="card__title">{highlight.board.title}</h3>
              <ul className="plain">
                {highlight.board.members.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container split split--top">
          <div>
            <h2>{tenants.title}</h2>
            <ul className="tags">
              {tenants.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="muted">{tenants.extra}</p>
          </div>
          <div className="card">
            <h2 className="card__title">{weekly.title}</h2>
            <p>{weekly.text}</p>
          </div>
        </div>
      </section>

      <CallToAction title="Vil dere bruke huset?" text="Lag, foreninger og bedrifter er velkomne. Ring, så finner vi en tid som passer." />
    </>
  )
}
