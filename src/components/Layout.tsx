import { useState, type ReactNode } from 'react'
import { Link, useLocation } from 'wouter'
import site from '../data/site.json'
import { usePageMeta, useScrollToTop } from '../lib/hooks'

function NavLink({ path, label, onNavigate }: { path: string; label: string; onNavigate: () => void }) {
  const [location] = useLocation()
  const active = path === '/' ? location === '/' : location.startsWith(path)
  return (
    <Link href={path} className="nav__link" aria-current={active ? 'page' : undefined} onClick={onNavigate}>
      {label}
    </Link>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="header">
      <div className="container header__inner">
        <Link href="/" className="brand" onClick={close}>
          <span className="brand__mark" aria-hidden="true">R</span>
          <span className="brand__name">{site.name}</span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="visually-hidden">{open ? 'Lukk meny' : 'Åpne meny'}</span>
          <span className="menu-toggle__bars" aria-hidden="true" />
        </button>

        <nav id="main-nav" className={`nav${open ? ' nav--open' : ''}`} aria-label="Hovedmeny">
          {site.nav.map((item) => (
            <NavLink key={item.path} path={item.path} label={item.label} onNavigate={close} />
          ))}
          <a className="button button--small nav__cta" href={site.phone.href}>
            Ring {site.phone.label}
          </a>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  const { address, organisation, phone } = site
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <p className="footer__brand">{site.name}</p>
          <p className="footer__muted">{site.description}</p>
          <p className="footer__muted">{site.built}.</p>
        </div>

        <div>
          <h2 className="footer__heading">Kontakt</h2>
          <p>
            <span className="footer__muted">{phone.caption}</span>
            <br />
            <a href={phone.href}>{phone.label}</a>
          </p>
          <address>
            {address.street}
            <br />
            {address.postcode} {address.city}
            <br />
            <a href={address.mapUrl} target="_blank" rel="noreferrer">
              Vis i kart<span className="visually-hidden"> (åpnes i ny fane)</span>
            </a>
          </address>
        </div>

        <div>
          <h2 className="footer__heading">Glemt noe?</h2>
          <p className="footer__muted">{site.lostAndFound}</p>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>
          © {new Date().getFullYear()} {organisation.legalName} · Org.nr. {organisation.number}
        </span>
        <span>
          Bank: {organisation.bank.name}, kontonr. {organisation.bank.account}
        </span>
      </div>
    </footer>
  )
}

export default function Layout({ children }: { children: ReactNode }) {
  useScrollToTop()
  usePageMeta()
  return (
    <>
      <a className="skip-link" href="#innhold">
        Hopp til innhold
      </a>
      <Header />
      <main id="innhold">{children}</main>
      <Footer />
    </>
  )
}
