import CallToAction from '../components/CallToAction'
import PageHeader from '../components/PageHeader'
import pricing from '../data/pricing.json'
import rental from '../data/rental.json'
import rooms from '../data/rooms.json'
import site from '../data/site.json'
import { formatKr } from '../lib/format'
import { usePageTitle } from '../lib/hooks'

export default function Utleie() {
  usePageTitle('Utleie')
  const { columns } = pricing

  return (
    <>
      <PageHeader eyebrow="Utleie" title="Priser, regler og booking" lead={rental.intro} />

      <section className="section section--flush">
        <div className="container split split--top">
          <div className="card card--accent">
            <h2 className="card__title">{rental.bookingHelp.title}</h2>
            <ol className="steps">
              {rental.bookingHelp.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="muted">{rental.bookingHelp.shortTerm}</p>
            <a className="button" href={site.phone.href}>
              Ring {site.phone.label}
            </a>
          </div>
          <div className="card">
            <h2 className="card__title">{rental.fixedRentals.title}</h2>
            <p>{rental.fixedRentals.text}</p>
            <p className="muted">{pricing.hours}</p>
          </div>
        </div>
      </section>

      <section className="section" id="priser">
        <div className="container">
          <div className="section__head">
            <h2>Priser</h2>
            <p>Vask av gulv og toaletter er inkludert. Kjøkken og hall er alltid med i prisen.</p>
          </div>

          <div className="table-wrap">
            <table className="price-table">
              <caption className="visually-hidden">Leiepriser per rom</caption>
              <thead>
                <tr>
                  <th scope="col">Rom</th>
                  <th scope="col">{columns.weekday}</th>
                  <th scope="col">{columns.weekend}</th>
                  <th scope="col">{columns.singleWeekendDay}</th>
                </tr>
              </thead>
              <tbody>
                {pricing.rooms.map((room) => (
                  <tr key={room.name}>
                    <th scope="row">
                      {room.name}
                      {room.note && <small>{room.note}</small>}
                    </th>
                    <td data-label={columns.weekday}>{formatKr(room.weekday)}</td>
                    <td data-label={columns.weekend}>{formatKr(room.weekend)}</td>
                    <td data-label={columns.singleWeekendDay}>{formatKr(room.singleWeekendDay)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="packages">
            {pricing.packages.map((item) => (
              <li className="package" key={item.title}>
                <h3>{item.title}</h3>
                {item.price !== undefined && (
                  <p className="package__price">
                    {formatKr(item.price)} <span>{item.priceNote}</span>
                  </p>
                )}
                <p>{item.text}</p>
              </li>
            ))}
          </ul>

          <div className="split split--top">
            <div className="card">
              <h3 className="card__title">Tillegg og utleie av utstyr</h3>
              <dl className="extras">
                {pricing.extras.map((extra) => (
                  <div key={extra.label}>
                    <dt>{extra.label}</dt>
                    <dd>
                      {formatKr(extra.price)} <span>{extra.unit}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="card">
              <h3 className="card__title">Inkludert i leien</h3>
              <ul className="ticks">
                {pricing.included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section__head">
            <h2>Rom og utstyr</h2>
            <p>Det du bør vite om romstørrelser, bord, stoler og kjøkken.</p>
          </div>
          <div className="faq">
            {rooms.map((room) => (
              <details key={room.id} className="faq__item">
                <summary>
                  {room.name} <span className="badge">{room.capacity}</span>
                </summary>
                <ul className="ticks">
                  {room.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split split--top">
          <div>
            <h2>{rental.tenantDuties.title}</h2>
            <ul className="ticks">
              {rental.tenantDuties.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h2 className="card__title">{rental.youthRules.title}</h2>
            <p>{rental.youthRules.intro}</p>
            <ul className="ticks">
              {rental.youthRules.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <ul className="notes">
              {rental.youthRules.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CallToAction title="Har du spørsmål?" text="Vi hjelper gjerne. Ring utleietelefonen, så finner vi en løsning." />
    </>
  )
}
