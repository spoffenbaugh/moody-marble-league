import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { SEASONS } from '../data/seasons'

const PAGES = [
  { label: 'Home', to: '/' },
  { label: 'Teams', to: '/teams' },
  { label: 'Articles', to: '/articles' },
  { label: 'Scores', to: '/scores' },
  { label: 'History', to: '/history' },
]

function Brand() {
  return (
    <Link to="/" className="brand">
      <img src="/images/small/mml-logo.webp" alt="" />
      <span>Moody <b>Marble League</b></span>
    </Link>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="site-header">
      <div className="wrap">
        <Brand />
        <button className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={open ? 'open' : ''} aria-label="Main" onClick={close}>
          {PAGES.map(p => <NavLink key={p.to} to={p.to} end={p.to === '/'}>{p.label}</NavLink>)}
          <div className="nav-seasons">
            {SEASONS.map(s => (
              <Link key={s.id} to={`/history/${s.id}`}><span>{s.tournament}</span><small>{s.year}</small></Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Brand />
        <p>Founded in Spokane, Washington in 2016 by Jeff, Joel and Sam.</p>
        <nav aria-label="Footer">{PAGES.map(p => <Link key={p.to} to={p.to}>{p.label}</Link>)}</nav>
      </div>
    </footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}
