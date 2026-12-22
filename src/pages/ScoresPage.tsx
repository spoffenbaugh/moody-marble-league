// src/pages/ScoresPage.tsx
// Live scores. The season sheet does all the scoring; this page only displays it.

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ODDS_AFTER } from '../../api/scores'
import { byDivision, byOwner, isOut, useScores, type Division, type ScoresResponse, type Stage, type Team } from '../hooks/useScores'
import { PageTitle } from '../components/page'
import { LineChart, type Line } from './LineChart'
import { teamLogo, teamPath } from '../teamLogos'
import './scores.css'

const COLORS = ['#f5b301', '#60a5fa', '#f87171', '#4ade80']
const STAGE_LABEL: Record<Stage, string> = {
  events_1_8: 'Events 1-8',
  events_9_13: 'Events 9-13',
  finals: 'Finals',
  complete: 'Season complete',
}

function eventLabel(data: ScoresResponse, event: number) {
  const name = data.eventNames[event - 1]
  return name ? `Event ${event}: ${name}` : `Event ${event}`
}

function percent(odds: number) {
  return `${(odds * 100).toFixed([0, 0.5, 1].includes(odds) ? 0 : 1)}%`
}

/** Where a division place stands against the next cutoff. */
function zone(team: Team, stage: Stage): 'safe' | 'danger' | 'out' {
  if (isOut(team)) return 'out'
  if (stage === 'finals' || stage === 'complete') return 'safe'
  const lastSafe = stage === 'events_1_8' ? 3 : 2
  return team.divisionRank > lastSafe ? 'danger' : 'safe'
}

function TeamName({ team, large }: { team: Team; large?: boolean }) {
  return (
    <Link to={teamPath(team.name)} className={large ? 'sc-team large' : 'sc-team'}>
      <img src={teamLogo(team.name)} alt="" />
      <span><b>{team.name}</b>{!large && <small>{team.owner}</small>}</span>
    </Link>
  )
}

function Move({ change }: { change: number | null }) {
  if (!change) return <span className="sc-move">-</span>
  return change > 0
    ? <span className="sc-move up" aria-label={`Up ${change}`}>▲{change}</span>
    : <span className="sc-move down" aria-label={`Down ${-change}`}>▼{-change}</span>
}

/** Latest chance of being cut at the coming cutoff. Null once a team is out, in the finals, or before odds exist. */
function cutOdds(team: Team, stage: Stage): number | null {
  if (isOut(team) || stage === 'finals' || stage === 'complete') return null
  return team.oddsHistory.slice(...oddsSpan(stage === 'events_9_13')).filter(v => v !== null).at(-1) ?? null
}

function CutOdds({ odds }: { odds: number | null }) {
  if (odds === null) return <span className="sc-cut">-</span>
  return <span className="sc-cut" aria-label={`${percent(odds)} chance of being cut`}>{percent(odds)}</span>
}

function Status({ team }: { team: Team }) {
  return <span className={`sc-status ${isOut(team) ? 'out' : team.status === 'Finalist' ? 'finalist' : ''}`}>{team.status}</span>
}

// ─── DIVISIONS ─────────────────────────────────────────────────────────────────
function Divisions({ divisions, stage, onOpen }: { divisions: Division[]; stage: Stage; onOpen: (name: string) => void }) {
  const note = {
    events_1_8: 'Last place in each division is out after Event 8',
    events_9_13: 'Third place in each division is out after Event 13',
    finals: 'The top two in each division reached the finals',
    complete: 'The top two in each division reached the finals',
  }[stage]
  const hasOdds = divisions.some(d => d.teams.some(t => cutOdds(t, stage) !== null))
  return (
    <>
      <p className="sc-note">{note}{hasOdds && '. The percentage is each team\'s chance of being cut.'}</p>
      <div className="sc-cards">
        {divisions.map(d => (
          <section key={d.name} className="sc-card">
            <h2>{d.name}</h2>
            <ol>
              {d.teams.map(t => (
                <li key={t.id} className={zone(t, stage)}>
                  <span className="sc-pos">{t.divisionRank}</span>
                  <TeamName team={t} />
                  <CutOdds odds={cutOdds(t, stage)} />
                  <span className="sc-points">{t.seasonPoints}</span>
                </li>
              ))}
            </ol>
            <button onClick={() => onOpen(d.name)}>View division</button>
          </section>
        ))}
      </div>
    </>
  )
}

function DivisionDetail({ division, data, onBack }: { division: Division; data: ScoresResponse; onBack: () => void }) {
  const played = data.eventNames.map((_, i) => i + 1).filter(e => division.teams.some(t => t.places[e - 1] !== null))
  return (
    <>
      <button className="sc-back" onClick={onBack}>← All divisions</button>
      <h2 className="sc-heading">{division.name}</h2>
      {played.length === 0 ? <p className="sc-empty">No results yet.</p> : (
        <div className="sc-scroll">
          <table>
            <thead>
              <tr>
                <th className="left">Team</th>
                {played.map(e => <th key={e} title={eventLabel(data, e)}>E{e}</th>)}
                <th>Season</th>
                {division.teams.some(t => t.finalsRank) && <th>Finals</th>}
              </tr>
            </thead>
            <tbody>
              {division.teams.map(t => (
                <tr key={t.id} className={isOut(t) ? 'out' : ''}>
                  <td className="left"><TeamName team={t} /></td>
                  {played.map(e => (
                    <td key={e}>
                      {t.points[e - 1] ?? '-'}
                      {t.places[e - 1] !== null && <small>#{t.places[e - 1]}</small>}
                    </td>
                  ))}
                  <td className="strong">{t.seasonPoints}</td>
                  {division.teams.some(x => x.finalsRank) && <td className="strong">{t.finalsRank ? t.finalsPoints : '-'}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="sc-foot">Points for each event, with the finishing place underneath.</p>
      <OddsCard division={division} second={data.stage !== 'events_1_8'} />
    </>
  )
}

// ─── OVERALL AND FINALS ────────────────────────────────────────────────────────
function Overall({ teams }: { teams: Team[] }) {
  return (
    <div className="sc-scroll">
      <table>
        <thead><tr><th>#</th><th className="left">Team</th><th className="left wide-only">Division</th><th>Move</th><th>Points</th><th className="left">Status</th></tr></thead>
        <tbody>
          {[...teams].sort((a, b) => a.seasonRank - b.seasonRank).map(t => (
            <tr key={t.id} className={isOut(t) ? 'out' : ''}>
              <td className="strong">{t.seasonRank}</td>
              <td className="left"><TeamName team={t} large /></td>
              <td className="left wide-only">{t.division}</td>
              <td><Move change={isOut(t) ? null : t.rankChange} /></td>
              <td className="strong">{t.seasonPoints}</td>
              <td className="left"><Status team={t} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Finals({ data }: { data: ScoresResponse }) {
  const finalists = data.teams.filter(t => t.finalsRank !== null).sort((a, b) => a.finalsRank! - b.finalsRank!)
  if (finalists.length === 0) {
    return <p className="sc-empty">The finals start after Event 13. Sixteen teams, five events, and every score back to zero.</p>
  }
  const events = [14, 15, 16, 17, 18]
  const champion = data.stage === 'complete' ? finalists[0] : null
  return (
    <>
      {champion && (
        <div className="sc-champion">
          <img src={teamLogo(champion.name)} alt="" />
          <div><small>{data.season} champion</small><strong>{champion.name}</strong></div>
        </div>
      )}
      <p className="sc-note">Sixteen teams in one table, starting from zero</p>
      <div className="sc-scroll">
        <table>
          <thead><tr><th>#</th><th className="left">Team</th>{events.map(e => <th key={e} title={eventLabel(data, e)}>E{e}</th>)}<th>Points</th></tr></thead>
          <tbody>
            {finalists.map(t => (
              <tr key={t.id}>
                <td className="strong">{t.finalsRank}</td>
                <td className="left"><TeamName team={t} /></td>
                {events.map(e => (
                  <td key={e}>{t.points[e - 1] ?? '-'}{t.places[e - 1] !== null && <small>#{t.places[e - 1]}</small>}</td>
                ))}
                <td className="strong">{t.finalsPoints}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

// ─── SEASON GRAPH ──────────────────────────────────────────────────────────────
function SeasonGraph({ data, divisions }: { data: ScoresResponse; divisions: Division[] }) {
  const [pick, setPick] = useState(`d:${divisions[0].name}`)
  const chosen = data.teams.filter(t => pick === `d:${t.division}` || pick === `t:${t.id}`)
  if (data.eventsCompleted === 0) return <p className="sc-empty">The graph starts after Event 1.</p>

  const lines: Line[] = [
    ...data.teams.filter(t => !chosen.includes(t)).map(t => ({ name: t.name, values: t.ranks })),
    ...chosen.map((t, i) => ({ name: t.name, values: t.ranks, color: COLORS[i] })),
  ]
  return (
    <>
      <label className="sc-pick">
        Follow
        <select value={pick} onChange={e => setPick(e.target.value)}>
          <optgroup label="Divisions">
            {divisions.map(d => <option key={d.name} value={`d:${d.name}`}>{d.name}</option>)}
          </optgroup>
          <optgroup label="Teams">
            {[...data.teams].sort((a, b) => a.name.localeCompare(b.name)).map(t => <option key={t.id} value={`t:${t.id}`}>{t.name}</option>)}
          </optgroup>
        </select>
      </label>
      <Legend teams={chosen} detail={t => t.seasonRank ? `now #${t.seasonRank}` : ''} />
      <LineChart
        title="Overall rank after each event"
        lines={lines}
        labels={Array.from({ length: 13 }, (_, i) => `E${i + 1}`)}
        min={1} max={32} ticks={[1, 8, 16, 24, 32]} topIsMin
        markers={[{ at: 7, label: 'First cutoff' }, { at: 12, label: 'Second cutoff' }]}
        format={v => `#${v}`}
      />
      <p className="sc-foot">Rank among all 32 teams, 1st at the top. A line ends when a team is eliminated.</p>
    </>
  )
}

function Legend({ teams, detail }: { teams: Team[]; detail: (t: Team) => string }) {
  return (
    <ul className="sc-legend">
      {teams.map((t, i) => <li key={t.id}><i style={{ background: COLORS[i] }} />{t.name} <small>{detail(t)}</small></li>)}
    </ul>
  )
}

// ─── ELIMINATION ODDS ──────────────────────────────────────────────────────────
function OddsCard({ division, second }: { division: Division; second: boolean }) {
  const [from, to] = oddsSpan(second)
  const events = ODDS_AFTER.slice(from, to)
  const teams = division.teams.filter(t => t.oddsHistory.slice(from, to).some(v => v !== null)).sort((a, b) => a.id - b.id)
  if (teams.length === 0) return null
  const latest = (t: Team) => t.oddsHistory.slice(from, to).filter(v => v !== null).at(-1)!
  return (
    <section className="sc-card sc-odds">
      <h2>{division.name}</h2>
      <Legend teams={teams} detail={t => percent(latest(t))} />
      <LineChart
        title={`${division.name}: chance of being cut`}
        lines={teams.map((t, i) => ({ name: t.name, values: t.oddsHistory.slice(from, to), color: COLORS[i] }))}
        labels={events.map(e => `E${e}`)}
        min={0} max={1} ticks={[0, 0.5, 1]} dots small
        format={percent}
      />
    </section>
  )
}

/** Odds checkpoints for each cutoff: after events 2-8, then after events 10-13. */
function oddsSpan(second: boolean): [number, number] {
  const split = ODDS_AFTER.indexOf(10)
  return second ? [split, ODDS_AFTER.length] : [0, split]
}

function Odds({ data, divisions }: { data: ScoresResponse; divisions: Division[] }) {
  const has = (second: boolean) => {
    const [from, to] = oddsSpan(second)
    return data.teams.some(t => t.oddsHistory.slice(from, to).some(v => v !== null))
  }
  const [choice, setChoice] = useState<boolean | null>(null)
  if (!has(false)) return <p className="sc-empty">Odds appear after Event 2.</p>
  const second = choice ?? has(true)
  return (
    <>
      <div className="sc-switch">
        <button aria-pressed={!second} onClick={() => setChoice(false)}>First cutoff</button>
        <button aria-pressed={second} disabled={!has(true)} onClick={() => setChoice(true)}>Second cutoff</button>
      </div>
      <p className="sc-note">Chance of being cut after Event {second ? 13 : 8}, checked after each event. 0% and 100% are certain.</p>
      <div className="sc-cards wide">{divisions.map(d => <OddsCard key={d.name} division={d} second={second} />)}</div>
    </>
  )
}

// ─── OWNERS AND ELIMINATED ─────────────────────────────────────────────────────
function Owners({ teams }: { teams: Team[] }) {
  return (
    <div className="sc-scroll">
      <table>
        <thead><tr><th>#</th><th className="left">Owner</th><th>Points per team</th><th>Total</th><th>Teams left</th></tr></thead>
        <tbody>
          {byOwner(teams).map((o, i) => (
            <tr key={o.owner}>
              <td className="strong">{i + 1}</td><td className="left"><b>{o.owner}</b></td>
              <td className="strong">{o.average.toFixed(1)}</td><td>{o.total}</td><td>{o.alive} of {o.teams}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Eliminated({ teams }: { teams: Team[] }) {
  const groups = [8, 13].map(event => ({
    event,
    teams: teams.filter(t => t.status === `Out after ${event}`).sort((a, b) => a.seasonRank - b.seasonRank),
  })).filter(g => g.teams.length > 0)
  if (groups.length === 0) return <p className="sc-empty">Nobody is out yet. The first cutoff is after Event 8.</p>
  return groups.map(g => (
    <section key={g.event} className="sc-group">
      <h2 className="sc-heading">Out after Event {g.event}</h2>
      <ul className="sc-outlist">
        {g.teams.map(t => <li key={t.id}><TeamName team={t} /><span>{t.seasonPoints} pts · #{t.seasonRank}</span></li>)}
      </ul>
    </section>
  ))
}

// ─── EVENTS ────────────────────────────────────────────────────────────────────
const EVENT_GROUPS = [
  { label: 'Events 1-8', from: 1, to: 8 },
  { label: 'Events 9-13', from: 9, to: 13 },
  { label: 'Finals', from: 14, to: 18 },
].map(g => ({ label: g.label, events: Array.from({ length: g.to - g.from + 1 }, (_, i) => g.from + i) }))

/** Teams with a place in the event, winner first. */
function eventResults(data: ScoresResponse, event: number) {
  return data.teams.filter(t => t.places[event - 1] !== null).sort((a, b) => a.places[event - 1]! - b.places[event - 1]!)
}

/** A list beside the page on wide screens, a drop-down everywhere else. */
function EventPicker({ data, event, onPick }: { data: ScoresResponse; event: number | null; onPick: (event: number | null) => void }) {
  return (
    <>
      <nav className="sc-events" aria-label="Event results">
        {EVENT_GROUPS.map(g => (
          <section key={g.label}>
            <h2>{g.label}</h2>
            {g.events.map(e => {
              const winner = eventResults(data, e).find(t => t.places[e - 1] === 1)
              return (
                <button key={e} aria-current={event === e ? 'page' : undefined} onClick={() => onPick(e)}>
                  <span className="sc-event-no">{e}</span>
                  <span className="sc-event-name">
                    {data.eventNames[e - 1] || `Event ${e}`}
                    {winner && <small>Won by {winner.name}</small>}
                    {!winner && e === data.eventsCompleted + 1 && <small>Next</small>}
                  </span>
                  {winner && <img src={teamLogo(winner.name)} alt="" />}
                </button>
              )
            })}
          </section>
        ))}
      </nav>
      <label className="sc-pick sc-event-select">
        Event results
        <select value={event ?? ''} onChange={e => onPick(e.target.value ? Number(e.target.value) : null)}>
          <option value="">Choose an event</option>
          {EVENT_GROUPS.map(g => (
            <optgroup key={g.label} label={g.label}>
              {g.events.map(e => <option key={e} value={e}>{eventLabel(data, e)}</option>)}
            </optgroup>
          ))}
        </select>
      </label>
    </>
  )
}

function EventResults({ data, event }: { data: ScoresResponse; event: number }) {
  const results = eventResults(data, event)
  return (
    <>
      <h2 className="sc-heading first">{eventLabel(data, event)}</h2>
      {results.length === 0 ? <p className="sc-empty">No results yet. They appear here once this event has been run.</p> : (
        <div className="sc-scroll">
          <table>
            <thead><tr><th>Place</th><th className="left">Team</th><th className="left wide-only">Division</th><th>Points earned</th></tr></thead>
            <tbody>
              {results.map(t => (
                <tr key={t.id}>
                  <td className="strong">{t.places[event - 1]}</td>
                  <td className="left"><TeamName team={t} large /></td>
                  <td className="left wide-only">{t.division}</td>
                  <td className="strong">{t.points[event - 1] ?? '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {results.length > 0 && event <= 13 && <p className="sc-foot">Points include the bonus for placing within the division.</p>}
    </>
  )
}

// ─── PAGE ──────────────────────────────────────────────────────────────────────
const TABS = ['Divisions', 'Overall', 'Finals', 'Season graph', 'Elimination odds', 'Owners', 'Eliminated'] as const

export default function ScoresPage() {
  const { data, error } = useScores()
  const [picked, setPicked] = useState<typeof TABS[number] | null>(null)
  const [open, setOpen] = useState<string | null>(null)
  const [event, setEvent] = useState<number | null>(null)

  if (!data) return <main className="sc-page"><p className="sc-empty" role="status">{error ?? 'Loading scores...'}</p></main>

  const { teams, stage, eventsCompleted } = data
  const divisions = byDivision(teams)
  const tab = picked ?? (stage === 'finals' || stage === 'complete' ? 'Finals' : 'Divisions')
  const detail = divisions.find(d => d.name === open)
  const tournament = data.tournament === 'To be named' ? '' : data.tournament

  return (
    <main className="sc-page">
      <PageTitle title="Live scores" />
      <header className="sc-header">
        <div>
          <p>{[tournament || data.season, data.year].filter(Boolean).join(' · ')}</p>
          <h1>Live scores</h1>
        </div>
        <dl>
          <div><dt>Stage</dt><dd>{STAGE_LABEL[stage]}</dd></div>
          <div>
            <dt>{eventsCompleted < 18 ? 'Next' : 'Last'}</dt>
            <dd>{eventLabel(data, Math.min(18, eventsCompleted + 1))}</dd>
          </div>
          <div><dt>Teams left</dt><dd>{teams.filter(t => !isOut(t)).length}</dd></div>
        </dl>
      </header>

      <nav className="sc-tabs" aria-label="Scores">
        {TABS.map(name => (
          <button key={name} aria-current={event === null && tab === name ? 'page' : undefined} onClick={() => { setPicked(name); setOpen(null); setEvent(null) }}>{name}</button>
        ))}
      </nav>

      <div className="sc-layout">
        <EventPicker data={data} event={event} onPick={setEvent} />
        <div className="sc-body">
          {error && <p className="sc-error" role="status">Showing the last scores received. Reconnecting...</p>}
          {event !== null ? <EventResults data={data} event={event} /> : <>
          {tab === 'Divisions' && (detail
            ? <DivisionDetail division={detail} data={data} onBack={() => setOpen(null)} />
            : <Divisions divisions={divisions} stage={stage} onOpen={setOpen} />)}
          {tab === 'Overall' && <Overall teams={teams} />}
          {tab === 'Finals' && <Finals data={data} />}
          {tab === 'Season graph' && <SeasonGraph data={data} divisions={divisions} />}
          {tab === 'Elimination odds' && <Odds data={data} divisions={divisions} />}
          {tab === 'Owners' && <Owners teams={teams} />}
          {tab === 'Eliminated' && <Eliminated teams={teams} />}
          </>}
          <p className="sc-updated">Updated {new Date(data.lastFetched).toLocaleTimeString()}. Refreshes by itself.</p>
        </div>
      </div>
    </main>
  )
}
