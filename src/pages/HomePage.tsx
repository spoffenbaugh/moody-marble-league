import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageTitle, TeamLink } from '../components/page'
import { articles } from '../data/articles'
import { SEASONS } from '../data/seasons'
import { allTime, teams } from '../data/teams'
import { teamLogo, teamPath } from '../teamLogos'
import { ArticleCard } from './ArticlesPage'

// The next tournament. Months count from 0, so 1 is February.
const START = new Date(2027, 1, 11)
const END = new Date(2027, 1, 16)

function countdown(now: Date) {
  if (now >= END) return { big: 'Finished', small: 'MML 7 is in the books' }
  if (now >= START) return { big: 'Live now', small: 'February 11–15' }
  const days = Math.ceil((START.getTime() - now.getTime()) / 86_400_000)
  return { big: String(days), small: days === 1 ? 'day to go' : 'days to go' }
}

// Teams need this many tournaments to make the all-time list.
const MIN_TOURNAMENTS = 3
const ranked = allTime.filter(t => t.seasons >= MIN_TOURNAMENTS)

const SLIDES = [
  { eyebrow: 'MML 7: Lucky Seven · February 11–15, 2027', title: 'Thirty-two teams. Eighteen events. One champion.', deck: 'The Moody Marble League returns in February, with live scores and elimination odds after every event.', to: '/scores', cta: 'Open live scores', logo: 'MML' },
  { eyebrow: 'Reigning champions', title: 'From Broncos to Sorbetbes', deck: 'Nine years, a name change, and finally the championship that rewrote their history.', to: '/articles/broncos-to-sorbetbes', cta: 'Read the story', logo: 'Sorbetbes' },
  { eyebrow: 'Three championships', title: 'The HemoGoblins Legacy', deck: 'Three titles, one shadow, and a dynasty that still defines every future contender.', to: '/articles/hemogoblins-legacy', cta: 'Read the story', logo: 'HemoGoblins' },
  { eyebrow: 'Six seasons, no championship', title: 'The Trinitarians Curse', deck: 'A 7.67 average finish, one podium, and no trophy.', to: '/articles/trinitarians-curse', cta: 'Read the story', logo: 'Trinitarians' },
]

function Banner() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    if (paused) return
    const timer = setTimeout(() => setCurrent(c => (c + 1) % SLIDES.length), 8000)
    return () => clearTimeout(timer)
  }, [current, paused])
  const slide = SLIDES[current]
  return (
    <section className="hero banner" aria-label="Featured" onFocus={() => setPaused(true)} onPointerEnter={() => setPaused(true)}>
      <div className="wrap hero-grid" key={current}>
        <div>
          <p className="eyebrow light">{slide.eyebrow}</p>
          <h1>{slide.title}</h1>
          <p className="deck">{slide.deck}</p>
          <Link to={slide.to} className="button">{slide.cta}</Link>
        </div>
        <img className="hero-logo" src={teamLogo(slide.logo, true)} alt="" />
      </div>
      <div className="wrap banner-dots">
        {SLIDES.map((s, i) => (
          <button key={s.title} aria-label={`Show ${s.title}`} aria-current={i === current} onClick={() => { setCurrent(i); setPaused(true) }} />
        ))}
      </div>
    </section>
  )
}

function NextTournament() {
  const [now] = useState(() => new Date())
  const { big, small } = countdown(now)
  return (
    <section className="wrap section next">
      <div className="next-count"><b>{big}</b><span>{small}</span></div>
      <div>
        <p className="eyebrow">MML 7: Lucky Seven · February 11–15, 2027</p>
        <h2>Two cuts, then everyone starts over</h2>
        <ol className="stages">
          <li><b>Events 1–8</b>All 32 teams race. Last place in each division goes out.</li>
          <li><b>Events 9–13</b>24 teams race on. Third place in each division goes out.</li>
          <li><b>Events 14–18</b>16 finalists, one table, and every score back to zero.</li>
        </ol>
      </div>
    </section>
  )
}

function Champion() {
  const last = SEASONS[SEASONS.length - 1]
  return (
    <section className="champion-band">
      <div className="wrap champion-grid">
        <Link to={teamPath(last.champion)} className="champion-now">
          <img src={teamLogo(last.champion, true)} alt="" loading="lazy" />
          <div>
            <p className="eyebrow light">Reigning champion</p>
            <h2>{last.champion}</h2>
            <p>Won {last.tournament} in {last.year}</p>
          </div>
        </Link>
        <ol className="past-champions" aria-label="Every champion">
          {[...SEASONS].reverse().slice(1).map(s => (
            <li key={s.id}><span>{s.year}</span><TeamLink name={s.champion} /><Link to={`/history/${s.id}`}>{s.tournament}</Link></li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <main>
      <PageTitle />
      <Banner />
      <NextTournament />
      <Champion />
      <section className="wrap section home-table">
        <div>
          <h2>The best of all time</h2>
          <p>Ranked by average finish, for teams that have played at least {MIN_TOURNAMENTS} tournaments. Lower is better.</p>
          <p>{teams.filter(t => t.seasons > 0).length} teams have raced in {SEASONS.length} seasons since 2016.</p>
          <Link to="/teams" className="text-link">See every team</Link>
        </div>
        <table className="table">
          <thead><tr><th>Rank</th><th>Team</th><th className="num">Seasons</th><th className="num">Titles</th><th className="num">Avg. finish</th></tr></thead>
          <tbody>
            {ranked.slice(0, 10).map((t, i) => (
              <tr key={t.name}>
                <td>{i + 1}</td>
                <td><TeamLink name={t.name} /></td>
                <td className="num">{t.seasons}</td>
                <td className="num">{t.championships || '–'}</td>
                <td className="num"><b>{t.average}</b></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="wrap section home-stories">
        <div className="section-head"><h2>Stories</h2><Link to="/articles" className="text-link">All articles</Link></div>
        <div className="cards">{articles.slice(0, 3).map(a => <ArticleCard key={a.slug} article={a} />)}</div>
      </section>
    </main>
  )
}
