import { Link, useParams } from 'react-router-dom'
import { NotFound, PageHero, PageTitle } from '../components/page'
import { DIVISION_ORDER, allTime, ordinal, teamSeasonResults, teams, type TeamInfo } from '../data/teams'
import { slugify, teamLogo, teamPath } from '../teamLogos'

const divisions = DIVISION_ORDER.map(name => ({ name, teams: allTime.filter(t => t.division === name) })).filter(d => d.teams.length > 0)
const active = divisions.filter(d => d.name !== 'Relegated')

function TeamCard({ team }: { team: TeamInfo }) {
  return (
    <Link to={teamPath(team.name)} className="card team-card" style={{ borderTopColor: team.color }}>
      <img src={teamLogo(team.name)} alt="" loading="lazy" />
      <div>
        <h3>{team.name}</h3>
        {team.championships > 0 && <p className="titles">{team.championships}× champion</p>}
        <p>{team.owner} · {team.seasons === 0 ? 'New for MML 7' : `${team.seasons} ${team.seasons === 1 ? 'season' : 'seasons'}`}</p>
      </div>
      {team.seasons > 0 && <p className="average"><b>{team.average}</b> avg. finish</p>}
    </Link>
  )
}

export function TeamsPage() {
  return (
    <main>
      <PageTitle title="Teams" />
      <PageHero eyebrow={`${teams.length} teams · ${active.length} active divisions`} title="Teams">
        <p className="deck">Each division is sorted by average finish across every season.</p>
        <nav className="jump" aria-label="Divisions">
          {divisions.map(d => <a key={d.name} href={`#${slugify(d.name)}`}>{d.name}</a>)}
        </nav>
      </PageHero>
      <div className="wrap section">
        {divisions.map(d => (
          <section key={d.name} id={slugify(d.name)} className="division">
            <h2>{d.name}</h2>
            <div className="cards four">{d.teams.map(t => <TeamCard key={t.name} team={t} />)}</div>
          </section>
        ))}
      </div>
    </main>
  )
}

export function TeamPage() {
  const { slug } = useParams()
  const team = teams.find(t => slugify(t.name) === slug)
  if (!team) return <NotFound what="Team" to="/teams" label="All teams" />
  const results = teamSeasonResults[team.name] ?? []
  const best = Math.min(...results.map(r => r.place))
  return (
    <main>
      <PageTitle title={team.name} />
      <PageHero
        eyebrow={team.division === 'Relegated' ? 'Relegated' : `${team.division} Division`}
        title={team.name}
        back={{ to: '/teams', label: 'All teams' }}
        logo={teamLogo(team.name, true)}
      >
        <p className="deck">Owner: {team.owner}</p>
      </PageHero>
      <div className="team-stripe" style={{ background: team.color }} />
      <div className="wrap narrow section">
        <dl className="stats">
          <div><dd>{team.seasons}</dd><dt>{team.seasons === 1 ? 'Season' : 'Seasons'}</dt></div>
          <div><dd>{team.average}</dd><dt>Average finish</dt></div>
          <div><dd>{results.length ? ordinal(best) : '–'}</dd><dt>Best finish</dt></div>
          <div><dd>{team.championships}</dd><dt>{team.championships === 1 ? 'Championship' : 'Championships'}</dt></div>
        </dl>
        <h2>Season results</h2>
        {results.length === 0 && <p>New for MML 7: Lucky Seven. No results yet.</p>}
        {results.length > 0 && <table className="table">
          <thead><tr><th>Year</th><th>Tournament</th><th className="num">Finish</th></tr></thead>
          <tbody>
            {results.map(r => (
              <tr key={r.season} className={r.place === 1 ? 'champion' : ''}>
                <td>{r.year}</td>
                <td><Link to={`/history/${r.season.toLowerCase()}`}>{r.tournament}</Link></td>
                <td className="num"><b>{ordinal(r.place)}</b></td>
              </tr>
            ))}
          </tbody>
        </table>}
      </div>
    </main>
  )
}
