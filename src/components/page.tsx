import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { teamLogo, teamPath } from '../teamLogos'

/** Sets the browser tab title. */
export function PageTitle({ title }: { title?: string }) {
  useEffect(() => {
    document.title = title ? `${title} | Moody Marble League` : 'Moody Marble League'
  }, [title])
  return null
}

interface PageHeroProps { eyebrow: string; title: string; children?: ReactNode; back?: { to: string; label: string }; logo?: string }

/** The navy band at the top of a page. */
export function PageHero({ eyebrow, title, children, back, logo }: PageHeroProps) {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          {back && <Link to={back.to} className="hero-back">← {back.label}</Link>}
          <p className="eyebrow light">{eyebrow}</p>
          <h1>{title}</h1>
          {children}
        </div>
        {logo && <img className="hero-logo" src={logo} alt="" />}
      </div>
    </section>
  )
}

/** Logo and name, linked to the team's page. */
export function TeamLink({ name }: { name: string }) {
  return (
    <Link to={teamPath(name)} className="team-link">
      <img src={teamLogo(name)} alt="" loading="lazy" />
      <span>{name}</span>
    </Link>
  )
}

export function NotFound({ what = 'Page', to = '/', label = 'Home' }: { what?: string; to?: string; label?: string }) {
  return (
    <main>
      <PageTitle title={`${what} not found`} />
      <PageHero eyebrow="Off the track" title={`${what} not found`}>
        <p className="deck">There is nothing at this address.</p>
        <Link to={to} className="button">{label}</Link>
      </PageHero>
    </main>
  )
}
