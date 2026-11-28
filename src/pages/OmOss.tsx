import PageHeader from '../components/PageHeader'
import board from '../data/board.json'
import site from '../data/site.json'
import { formatPhone, splitPhones } from '../lib/format'
import { usePageTitle } from '../lib/hooks'

export default function OmOss() {
  usePageTitle('Om oss')
  const { organisation } = site

  return (
    <>
      <PageHeader
        eyebrow="Om oss"
        title="Et hus bygget av og for bygda"
        lead="Huset ble bygget på dugnad og innviet høsten 1991. Siden har det vært et samlingspunkt i Rensvik."
      />

      <section className="section section--flush">
        <div className="container">
          <div className="section__head">
            <h2>Styret</h2>
            <p>Ta gjerne kontakt med en av oss.</p>
          </div>
          <ul className="people">
            {board.members.map((member) => (
              <li className="person" key={member.name}>
                <p className="person__role">{member.role}</p>
                <p className="person__name">{member.name}</p>
                {'phone' in member && member.phone && (
                  <p className="person__phone">
                    {splitPhones(member.phone).map((phone, index) => (
                      <span key={phone}>
                        {index > 0 && ' / '}
                        <a href={`tel:+47${phone.replace(/\s/g, '')}`}>{formatPhone(phone)}</a>
                      </span>
                    ))}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container split split--top">
          <div className="card">
            <h2 className="card__title">Selskapet</h2>
            <dl className="facts-list">
              <div>
                <dt>Navn</dt>
                <dd>{organisation.legalName}</dd>
              </div>
              <div>
                <dt>Organisasjonsnr.</dt>
                <dd>{organisation.number}</dd>
              </div>
              <div>
                <dt>Bank</dt>
                <dd>
                  {organisation.bank.name}
                  <br />
                  {organisation.bank.account}
                </dd>
              </div>
            </dl>
            <p className="muted">{organisation.since}</p>
          </div>
          <div className="card">
            <h2 className="card__title">Besøk oss</h2>
            <address>
              {site.address.street}
              <br />
              {site.address.postcode} {site.address.city}
            </address>
            <p className="muted">{site.description}</p>
            <a className="text-link" href={site.address.mapUrl} target="_blank" rel="noreferrer">
              Åpne i kart<span className="visually-hidden"> (åpnes i ny fane)</span> →
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
