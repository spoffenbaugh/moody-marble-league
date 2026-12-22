import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { NotFound, PageHero, PageTitle, TeamLink } from '../components/page'
import { SEASONS, type SeasonData } from '../data/seasons'
import { ordinal } from '../data/teams'
import { teamLogo } from '../teamLogos'

export function TimelinePage() {
  return (
    <main>
      <PageTitle title="History" />
      <PageHero eyebrow="Since 2016" title="League history">
        <p className="deck">Every tournament, every champion, and the full story of each season.</p>
      </PageHero>
      <div className="wrap narrow section">
        <ol className="timeline">
          {SEASONS.map(s => (
            <li key={s.id}>
              <Link to={`/history/${s.id}`} className="card season-card">
                <div>
                  <p className="eyebrow">{s.season} · {s.year} · {s.location}</p>
                  <h2>{s.tournament}</h2>
                  <p>{s.tagline}</p>
                </div>
                <div className="season-champion">
                  <img src={teamLogo(s.champion)} alt="" loading="lazy" />
                  <p><small>Champion</small><b>{s.champion}</b></p>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </main>
  )
}

/** The season's story is its own page file, shown here without its own header, footer and standings. */
function Story({ season }: { season: SeasonData }) {
  const observer = useRef<ResizeObserver | null>(null)
  return (
    <iframe
      className="story"
      src={season.articleFile}
      title={`${season.tournament}: the full story`}
      scrolling="no"
      ref={frame => { if (!frame) observer.current?.disconnect() }}
      onLoad={e => {
        const frame = e.currentTarget
        const doc = frame.contentDocument
        if (!doc) return
        const style = doc.createElement('style')
        style.textContent = '.masthead, .hero, .standings-section, .article-footer, .rule-ornamental { display: none !important; } .article-body { padding-top: 0; } .container { max-width: none; padding: 0; } @media (max-width: 700px) { table { display: block; overflow-x: auto; } .division-grid { grid-template-columns: 1fr; } }'
        doc.head.appendChild(style)
        const fit = () => { frame.style.height = `${doc.body.offsetHeight}px` }
        observer.current?.disconnect()
        observer.current = new ResizeObserver(fit)
        observer.current.observe(doc.body)
        fit()
      }}
    />
  )
}

export function SeasonPage() {
  const { id } = useParams()
  const [wide] = useState(() => window.matchMedia('(min-width: 900px)').matches)
  const index = SEASONS.findIndex(s => s.id === id)
  const season = SEASONS[index]
  if (!season) return <NotFound what="Season" to="/history" label="All seasons" />
  const before = SEASONS[index - 1], after = SEASONS[index + 1]
  return (
    <main>
      <PageTitle title={season.tournament} />
      <PageHero
        eyebrow={`${season.season} · ${season.year} · ${season.location}`}
        title={season.tournament}
        back={{ to: '/history', label: 'All seasons' }}
        logo={teamLogo(season.champion, true)}
      >
        <p className="deck">{season.story}</p>
        <ol className="podium">
          {season.standings.slice(0, 3).map(r => <li key={r.place}><b>{ordinal(r.place)}</b><TeamLink name={r.team} /></li>)}
        </ol>
      </PageHero>
      <div className="wrap section season-body">
        <Story key={season.id} season={season} />
        <details className="season-standings" open={wide}>
          <summary>Final standings</summary>
          <ol>
            {season.standings.map(r => (
              <li key={r.place} className={r.place === 1 ? 'champion' : ''}><b>{ordinal(r.place)}</b><TeamLink name={r.team} /></li>
            ))}
          </ol>
        </details>
      </div>
      <nav className="wrap season-nav" aria-label="Other seasons">
        {before ? <Link to={`/history/${before.id}`}><small>Previous season</small>{before.tournament}</Link> : <span />}
        {after && <Link to={`/history/${after.id}`}><small>Next season</small>{after.tournament}</Link>}
      </nav>
    </main>
  )
}
