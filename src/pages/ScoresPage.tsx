import { useState } from 'react'
import { Link } from 'react-router-dom'

// ─── TYPES ─────────────────────────────────────────────────────────────────────
interface TeamScore {
  name: string
  logo: string
  score: number
  // Per-event scores — add more events as the season progresses
  events: number[]
}

interface Division {
  name: string
  icon: string
  teams: TeamScore[]
}

// ─── LOGO MAP ──────────────────────────────────────────────────────────────────
function logo(name: string): string {
  const map: Record<string, string> = {
    Accio:                   '/images/teams/accio.png',
    Angels:                  '/images/teams/angels.png',
    'Big Cats':              '/images/teams/big-cats.png',
    'Club Baby Seal':        '/images/teams/club-baby-seal.png',
    'Deep Sky':              '/images/teams/deep-sky.png',
    'Double Truffle':        '/images/teams/double-truffle.png',
    Expressos:               '/images/teams/expressos.png',
    Fracture:                '/images/teams/fracture.png',
    GotToGo:                 '/images/teams/gottogo.png',
    HemoGoblins:             '/images/teams/hemo-goblins.png',
    Jawbreakers:             '/images/teams/jawbreakers.png',
    Mowers:                  '/images/teams/mowers.png',
    Navigators:              '/images/teams/navigators.png',
    Orcas:                   '/images/teams/orcas.png',
    Pengys:                  '/images/teams/pengys.png',
    'Peppermint Barks':      '/images/teams/peppermint-barks.png',
    Peregrine:               '/images/teams/peregrine.png',
    Purps:                   '/images/teams/purps.png',
    "Sam's Senior Sitizens": '/images/teams/sams-senior-sitizens.png',
    'Sauce Boss':            '/images/teams/sauce-boss.png',
    Sin:                     '/images/teams/sin.png',
    Sorbetbes:               '/images/teams/sorbetbes.png',
    Spartans:                '/images/teams/spartans.png',
    Specter:                 '/images/teams/specter.png',
    Tankers:                 '/images/teams/tankers.png',
    'Tinsel Tango':          '/images/teams/tinsel-tango.png',
    Trinitarians:            '/images/teams/trinitarians.png',
    'Turquoise Tempest':     '/images/teams/turquoise-tempest.png',
    Twisters:                '/images/teams/twisters.png',
    'Vanilla Thunder':       '/images/teams/vanilla-thunder.png',
    'Yak Attack':            '/images/teams/yak-attack.png',
    'Yellow Fever':          '/images/teams/yellow-fever.png',
    Zoomies:                 '/images/teams/zoomies.png',
  }
  return map[name] ?? '/images/mml-logo.png'
}

// ─── EVENT NAMES ───────────────────────────────────────────────────────────────
// Add event names here as the season progresses. Must match the events[] array length.
const EVENT_NAMES = ['Heat 1', 'Heat 2', 'Heat 3', 'Heat 4', 'Heat 5', 'Heat 6']

// ─── SEASON DATA ───────────────────────────────────────────────────────────────
// scores: total aggregate. events: per-heat scores (all 0 until played).
// When connecting to Google Sheets later, only this data block changes.
const REGULAR_SEASON_DIVISIONS: Division[] = [
  {
    name: 'South West', icon: '🌵',
    teams: [
      { name: 'Accio',          logo: logo('Accio'),          score: 0, events: [0,0,0,0,0,0] },
      { name: 'GotToGo',        logo: logo('GotToGo'),        score: 0, events: [0,0,0,0,0,0] },
      { name: 'Double Truffle', logo: logo('Double Truffle'), score: 0, events: [0,0,0,0,0,0] },
      { name: 'Tinsel Tango',   logo: logo('Tinsel Tango'),   score: 0, events: [0,0,0,0,0,0] },
    ],
  },
  {
    name: 'Rocky Mountains', icon: '⛰️',
    teams: [
      { name: 'Sorbetbes', logo: logo('Sorbetbes'), score: 0, events: [0,0,0,0,0,0] },
      { name: 'Angels',    logo: logo('Angels'),    score: 0, events: [0,0,0,0,0,0] },
      { name: 'Peregrine', logo: logo('Peregrine'), score: 0, events: [0,0,0,0,0,0] },
      { name: 'Specter',   logo: logo('Specter'),   score: 0, events: [0,0,0,0,0,0] },
    ],
  },
  {
    name: 'Great Plains', icon: '🌾',
    teams: [
      { name: 'Deep Sky',  logo: logo('Deep Sky'),  score: 0, events: [0,0,0,0,0,0] },
      { name: 'Pengys',    logo: logo('Pengys'),    score: 0, events: [0,0,0,0,0,0] },
      { name: 'Expressos', logo: logo('Expressos'), score: 0, events: [0,0,0,0,0,0] },
      { name: 'Fracture',  logo: logo('Fracture'),  score: 0, events: [0,0,0,0,0,0] },
    ],
  },
  {
    name: 'South Central', icon: '🔥',
    teams: [
      { name: 'HemoGoblins', logo: logo('HemoGoblins'), score: 0, events: [0,0,0,0,0,0] },
      { name: 'Sin',         logo: logo('Sin'),         score: 0, events: [0,0,0,0,0,0] },
      { name: 'Mowers',      logo: logo('Mowers'),      score: 0, events: [0,0,0,0,0,0] },
      { name: 'Sauce Boss',  logo: logo('Sauce Boss'),  score: 0, events: [0,0,0,0,0,0] },
    ],
  },
  {
    name: 'Pacific Coast', icon: '🌊',
    teams: [
      { name: 'Tankers',               logo: logo('Tankers'),               score: 0, events: [0,0,0,0,0,0] },
      { name: 'Jawbreakers',           logo: logo('Jawbreakers'),           score: 0, events: [0,0,0,0,0,0] },
      { name: "Sam's Senior Sitizens", logo: logo("Sam's Senior Sitizens"), score: 0, events: [0,0,0,0,0,0] },
      { name: 'Twisters',              logo: logo('Twisters'),              score: 0, events: [0,0,0,0,0,0] },
    ],
  },
  {
    name: 'Great Lakes', icon: '💧',
    teams: [
      { name: 'Purps',             logo: logo('Purps'),             score: 0, events: [0,0,0,0,0,0] },
      { name: 'Vanilla Thunder',   logo: logo('Vanilla Thunder'),   score: 0, events: [0,0,0,0,0,0] },
      { name: 'Zoomies',           logo: logo('Zoomies'),           score: 0, events: [0,0,0,0,0,0] },
      { name: 'Turquoise Tempest', logo: logo('Turquoise Tempest'), score: 0, events: [0,0,0,0,0,0] },
    ],
  },
  {
    name: 'New England', icon: '🍂',
    teams: [
      { name: 'Trinitarians',     logo: logo('Trinitarians'),     score: 0, events: [0,0,0,0,0,0] },
      { name: 'Peppermint Barks', logo: logo('Peppermint Barks'), score: 0, events: [0,0,0,0,0,0] },
      { name: 'Spartans',         logo: logo('Spartans'),         score: 0, events: [0,0,0,0,0,0] },
      { name: 'Yak Attack',       logo: logo('Yak Attack'),       score: 0, events: [0,0,0,0,0,0] },
    ],
  },
  {
    name: 'South East', icon: '🌴',
    teams: [
      { name: 'Orcas',        logo: logo('Orcas'),        score: 0, events: [0,0,0,0,0,0] },
      { name: 'Navigators',   logo: logo('Navigators'),   score: 0, events: [0,0,0,0,0,0] },
      { name: 'Big Cats',     logo: logo('Big Cats'),     score: 0, events: [0,0,0,0,0,0] },
      { name: 'Yellow Fever', logo: logo('Yellow Fever'), score: 0, events: [0,0,0,0,0,0] },
    ],
  },
]

const FINALS_DIVISIONS: Division[] = [
  {
    name: 'Finals Bracket A', icon: '🏆',
    teams: [
      { name: 'Accio',       logo: logo('Accio'),       score: 0, events: [0,0,0] },
      { name: 'Sorbetbes',   logo: logo('Sorbetbes'),   score: 0, events: [0,0,0] },
      { name: 'Deep Sky',    logo: logo('Deep Sky'),    score: 0, events: [0,0,0] },
      { name: 'HemoGoblins', logo: logo('HemoGoblins'), score: 0, events: [0,0,0] },
    ],
  },
  {
    name: 'Finals Bracket B', icon: '🏆',
    teams: [
      { name: 'Tankers',      logo: logo('Tankers'),      score: 0, events: [0,0,0] },
      { name: 'Purps',        logo: logo('Purps'),        score: 0, events: [0,0,0] },
      { name: 'Trinitarians', logo: logo('Trinitarians'), score: 0, events: [0,0,0] },
      { name: 'Orcas',        logo: logo('Orcas'),        score: 0, events: [0,0,0] },
    ],
  },
]

const ELIMINATED_TEAMS = [
  { name: 'Tinsel Tango',          round: 'Regular Season' },
  { name: 'Specter',               round: 'Regular Season' },
  { name: 'Fracture',              round: 'Regular Season' },
  { name: 'Sauce Boss',            round: 'Regular Season' },
  { name: 'Twisters',              round: 'Regular Season' },
  { name: 'Zoomies',               round: 'Regular Season' },
  { name: 'Yak Attack',            round: 'Regular Season' },
  { name: 'Big Cats',              round: 'Regular Season' },
  { name: 'Double Truffle',        round: 'Regular Season' },
  { name: 'Peregrine',             round: 'Regular Season' },
  { name: 'Expressos',             round: 'Regular Season' },
  { name: 'Mowers',                round: 'Regular Season' },
  { name: "Sam's Senior Sitizens", round: 'Regular Season' },
  { name: 'Vanilla Thunder',       round: 'Regular Season' },
  { name: 'Spartans',              round: 'Regular Season' },
  { name: 'Navigators',            round: 'Regular Season' },
]

// ─── HELPERS ───────────────────────────────────────────────────────────────────
function posColor(pos: number) {
  if (pos <= 2) return { dot: '#22c55e', score: '#22c55e', bg: 'rgba(34,197,94,0.07)',  text: '#16a34a' }
  if (pos === 3) return { dot: '#f59e0b', score: '#f59e0b', bg: 'rgba(245,158,11,0.07)', text: '#b45309' }
  return             { dot: '#ef4444', score: '#ef4444', bg: 'rgba(239,68,68,0.07)',   text: '#dc2626' }
}

// ─── DIVISION DETAIL VIEW ──────────────────────────────────────────────────────
function DivisionDetail({ division, onBack }: { division: Division; onBack: () => void }) {
  const sorted = [...division.teams].sort((a, b) => b.score - a.score)
  const maxScore = Math.max(...sorted.map(t => t.score), 1)

  // Simple elimination risk: 4th place = 100%, 3rd = ~60%, 2nd = ~15%, 1st = ~5%
  const elimRisk = [5, 15, 60, 100]

  return (
    <div>
      {/* Back button */}
      <button onClick={onBack}
        style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'none', border: '1px solid #e5e7eb', padding: '7px 14px', cursor: 'pointer', fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#6b7280', marginBottom: 20, transition: 'all 0.15s' }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = '#1a2a6e'; e.currentTarget.style.color = '#1a2a6e' }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.color = '#6b7280' }}
      >
        ← Back to All Divisions
      </button>

      {/* Division header */}
      <div style={{ background: '#1a2a6e', padding: '18px 24px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 22 }}>{division.icon}</span>
        <div>
          <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)' }}>2027 Season · Division</div>
          <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 26, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#fff', lineHeight: 1 }}>{division.name}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>

        {/* ── Per-event scores table ── */}
        <div>
          <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 14, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#1a2a6e', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 14, height: 2, background: '#C8102E', display: 'inline-block' }} />
            Event Scores
          </div>
          <div style={{ background: '#fff', border: '1px solid #e5e7eb', overflow: 'hidden' }}>
            {/* Header row */}
            <div style={{ display: 'grid', gridTemplateColumns: `28px 28px 1fr repeat(${EVENT_NAMES.length}, 56px) 64px`, padding: '7px 14px', background: '#f4f6fb', borderBottom: '1px solid #e5e7eb', gap: 6, alignItems: 'center' }}>
              <span />
              <span />
              <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#9ca3af' }}>Team</span>
              {EVENT_NAMES.map(e => (
                <span key={e} style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#9ca3af', textAlign: 'center' }}>{e}</span>
              ))}
              <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#9ca3af', textAlign: 'right' }}>Total</span>
            </div>

            {sorted.map((team, idx) => {
              const { dot, score: scoreColor, bg } = posColor(idx + 1)
              return (
                <div key={team.name} style={{ display: 'grid', gridTemplateColumns: `28px 28px 1fr repeat(${EVENT_NAMES.length}, 56px) 64px`, padding: '10px 14px', borderBottom: idx < sorted.length - 1 ? '1px solid #f3f4f6' : 'none', background: bg, alignItems: 'center', gap: 6 }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: dot, display: 'inline-block' }} />
                  <img src={team.logo} alt={team.name} style={{ width: 22, height: 22, objectFit: 'contain' }} />
                  <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 14, textTransform: 'uppercase', letterSpacing: '0.03em', color: '#111827' }}>{team.name}</span>
                  {team.events.map((ev, ei) => (
                    <span key={ei} style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 14, color: ev > 0 ? '#1a2a6e' : '#d1d5db', textAlign: 'center' }}>{ev}</span>
                  ))}
                  <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 18, color: scoreColor, textAlign: 'right' }}>{team.score}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── Elimination Risk Panel ── */}
        <div>
          <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 14, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#1a2a6e', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 14, height: 2, background: '#C8102E', display: 'inline-block' }} />
            Elimination Risk
          </div>
          <div style={{ background: '#fff', border: '1px solid #e5e7eb', padding: '16px', overflow: 'hidden' }}>
            <div style={{ fontFamily: "'Barlow', Arial, sans-serif", fontSize: 11, color: '#9ca3af', marginBottom: 14, lineHeight: 1.4 }}>
              Estimated elimination probability based on current standings. Will update dynamically once connected to live scores.
            </div>
            {sorted.map((team, idx) => {
              const risk = elimRisk[idx]
              const barColor = risk >= 80 ? '#ef4444' : risk >= 40 ? '#f59e0b' : '#22c55e'
              return (
                <div key={team.name} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 5 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                      <img src={team.logo} alt={team.name} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                      <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#374151' }}>{team.name}</span>
                    </div>
                    <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 14, color: barColor }}>{risk}%</span>
                  </div>
                  {/* Bar track */}
                  <div style={{ height: 6, background: '#f3f4f6', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${risk}%`, background: barColor, borderRadius: 3, transition: 'width 0.5s ease' }} />
                  </div>
                </div>
              )
            })}
            <div style={{ marginTop: 16, paddingTop: 12, borderTop: '1px solid #f3f4f6', fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#d1d5db' }}>
              ⚠ Placeholder values — connect Google Sheet to activate live risk model
            </div>
          </div>

          {/* Score bar chart */}
          <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 14, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#1a2a6e', margin: '20px 0 10px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 14, height: 2, background: '#C8102E', display: 'inline-block' }} />
            Score Comparison
          </div>
          <div style={{ background: '#fff', border: '1px solid #e5e7eb', padding: '16px' }}>
            {sorted.map((team, idx) => {
              const { dot } = posColor(idx + 1)
              const pct = maxScore > 0 ? (team.score / maxScore) * 100 : 0
              return (
                <div key={team.name} style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#374151' }}>{team.name}</span>
                    <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 14, color: dot }}>{team.score}</span>
                  </div>
                  <div style={{ height: 8, background: '#f3f4f6', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${pct || 2}%`, background: dot, borderRadius: 2, transition: 'width 0.5s ease' }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── DIVISION CARD ─────────────────────────────────────────────────────────────
function DivisionCard({ division, onViewDivision }: { division: Division; onViewDivision: () => void }) {
  const sorted = [...division.teams].sort((a, b) => b.score - a.score)
  return (
    <div style={{ background: '#111827', border: '1px solid #1e3a5f', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>

      {/* Dark tech header */}
      <div style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)', padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #1e3a5f', position: 'relative', overflow: 'hidden' }}>
        {/* Subtle grid line decorations */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 40px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 3, background: '#C8102E', opacity: 0.7 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, position: 'relative', zIndex: 1 }}>
          <span style={{ fontSize: 16 }}>{division.icon}</span>
          <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 14, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#e2e8f0' }}>{division.name}</span>
        </div>
        <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 9, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(148,163,184,0.5)', position: 'relative', zIndex: 1 }}>
          S7 · 2027
        </div>
      </div>

      {/* Column labels */}
      <div style={{ display: 'grid', gridTemplateColumns: '20px 28px 1fr 44px', padding: '5px 16px', background: '#0f172a', borderBottom: '1px solid #1e293b', gap: 6 }}>
        <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#475569' }}>#</span>
        <span />
        <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#475569' }}>Team</span>
        <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#475569', textAlign: 'right' }}>PTS</span>
      </div>

      {/* Team rows */}
      {sorted.map((team, idx) => {
        const pos = idx + 1
        const { dot, score: scoreColor } = posColor(pos)
        const rowBg = pos <= 2 ? 'rgba(34,197,94,0.05)' : pos === 3 ? 'rgba(245,158,11,0.05)' : 'rgba(239,68,68,0.05)'
        return (
          <div key={team.name} style={{ display: 'grid', gridTemplateColumns: '20px 28px 1fr 44px', padding: '9px 16px', borderBottom: idx < sorted.length - 1 ? '1px solid #1e293b' : 'none', background: rowBg, alignItems: 'center', gap: 6 }}>
            <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 800, fontSize: 11, color: dot, letterSpacing: '0.05em' }}>{pos}</span>
            <img src={team.logo} alt={team.name} style={{ width: 22, height: 22, objectFit: 'contain', filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.5))' }} />
            <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#e2e8f0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{team.name}</span>
            <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 17, color: scoreColor, textAlign: 'right' }}>{team.score}</span>
          </div>
        )
      })}

      {/* Footer: legend + view button */}
      <div style={{ marginTop: 'auto', padding: '8px 16px', background: '#0f172a', borderTop: '1px solid #1e293b', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 10 }}>
          {[{ dot: '#22c55e', label: 'Adv' }, { dot: '#f59e0b', label: 'Bub' }, { dot: '#ef4444', label: 'Out' }].map(({ dot, label }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: dot, display: 'inline-block' }} />
              <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 8, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#475569' }}>{label}</span>
            </div>
          ))}
        </div>
        <button
          onClick={onViewDivision}
          style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#60a5fa', background: 'none', border: 'none', cursor: 'pointer', padding: '2px 0', transition: 'color 0.15s' }}
          onMouseEnter={e => { e.currentTarget.style.color = '#93c5fd' }}
          onMouseLeave={e => { e.currentTarget.style.color = '#60a5fa' }}
        >
          View Division →
        </button>
      </div>
    </div>
  )
}

// ─── ELIMINATED TAB ────────────────────────────────────────────────────────────
function EliminatedTab() {
  return (
    <div>
      <div style={{ background: '#0f172a', border: '1px solid #1e293b', padding: '12px 18px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 20 }}>🚫</span>
        <div>
          <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#ef4444' }}>Eliminated Teams</div>
          <div style={{ fontFamily: "'Barlow', Arial, sans-serif", fontSize: 12, color: '#64748b', marginTop: 2 }}>Teams that did not advance past the Regular Season.</div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 10 }}>
        {ELIMINATED_TEAMS.map((t) => (
          <div key={t.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: '#0f172a', border: '1px solid #1e293b', borderLeft: '3px solid #ef4444' }}>
            <img src={logo(t.name)} alt={t.name} style={{ width: 28, height: 28, objectFit: 'contain', opacity: 0.5 }} />
            <div>
              <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#94a3b8' }}>{t.name}</div>
              <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 600, fontSize: 9, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#ef4444', marginTop: 1 }}>{t.round}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── SCORES PAGE ───────────────────────────────────────────────────────────────
type MainTab = 'regular' | 'finals' | 'eliminated'

export default function ScoresPage() {
  const [tab, setTab] = useState<MainTab>('regular')
  const [viewingDivision, setViewingDivision] = useState<Division | null>(null)

  const tabs: { id: MainTab; label: string; num: string }[] = [
    { id: 'regular',    label: 'Regular Season', num: '1' },
    { id: 'finals',     label: 'Finals',         num: '2' },
    { id: 'eliminated', label: 'Eliminated',     num: '3' },
  ]

  const divisions = tab === 'regular' ? REGULAR_SEASON_DIVISIONS : tab === 'finals' ? FINALS_DIVISIONS : []

  return (
    <div style={{ display: 'flex', background: '#0a0f1e', minHeight: 'calc(100vh - 64px)' }}>

      {/* ── Sidebar ─────────────────────────────────────────────── */}
      <aside style={{ width: 196, flexShrink: 0, background: '#0d1427', borderRight: '1px solid #1e293b', display: 'flex', flexDirection: 'column' }}>
        {/* Season badge */}
        <div style={{ padding: '18px 16px 14px', borderBottom: '1px solid #1e293b' }}>
          <div style={{ background: '#C8102E', color: '#fff', fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', padding: '3px 8px', display: 'inline-block', marginBottom: 6 }}>Season 7</div>
          <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 28, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#f1f5f9', lineHeight: 1 }}>2027</div>
          <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 600, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#475569', marginTop: 3 }}>Season in progress</div>
        </div>

        {/* Nav */}
        <div style={{ padding: '10px 0' }}>
          <div style={{ padding: '4px 16px 6px', fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 9, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#334155' }}>Navigate</div>
          {([
            { to: '/',        icon: '⌂', label: 'Home'    },
            { to: '/teams',   icon: '◈', label: 'Teams'   },
            { to: '/history', icon: '◷', label: 'History' },
          ] as const).map(({ to, icon, label }) => (
            <Link key={to} to={to}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 16px', textDecoration: 'none', fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#64748b', transition: 'all 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = '#e2e8f0' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#64748b' }}
            >
              <span style={{ fontSize: 13, width: 16, textAlign: 'center', flexShrink: 0 }}>{icon}</span>{label}
            </Link>
          ))}
        </div>

        <div style={{ height: 1, background: '#1e293b', margin: '0 16px' }} />

        {/* Quick info */}
        <div style={{ padding: '10px 16px' }}>
          <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 9, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#334155', marginBottom: 8 }}>Quick Info</div>
          {[{ label: 'Total Teams', value: '32' }, { label: 'Divisions', value: '8' }, { label: 'Per Division', value: '4' }].map(({ label, value }) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0', borderBottom: '1px solid #1e293b' }}>
              <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 600, fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#475569' }}>{label}</span>
              <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 15, color: '#94a3b8' }}>{value}</span>
            </div>
          ))}
        </div>

        <div style={{ flex: 1 }} />

        {/* Legend */}
        <div style={{ padding: '10px 16px 16px', borderTop: '1px solid #1e293b' }}>
          <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 9, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#334155', marginBottom: 8 }}>Legend</div>
          {[{ dot: '#22c55e', label: '1st–2nd · Advance' }, { dot: '#f59e0b', label: '3rd · Bubble' }, { dot: '#ef4444', label: '4th · Eliminated' }].map(({ dot, label }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: dot, display: 'inline-block', flexShrink: 0, boxShadow: `0 0 6px ${dot}66` }} />
              <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 600, fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#475569' }}>{label}</span>
            </div>
          ))}
        </div>
      </aside>

      {/* ── Main ────────────────────────────────────────────────── */}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>

        {/* Tech header bar */}
        <div style={{ background: 'linear-gradient(135deg, #0d1427 0%, #0f2044 50%, #0d1427 100%)', borderBottom: '1px solid #1e3a5f', padding: '0 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72, flexShrink: 0, position: 'relative', overflow: 'hidden' }}>
          {/* Grid decoration */}
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 1px, transparent 1px, transparent 60px), repeating-linear-gradient(0deg, rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 1px, transparent 1px, transparent 60px)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, #C8102E, #1a2a6e, #C8102E)', opacity: 0.8 }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 10, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#475569', marginBottom: 3 }}>Moody Marble League · Season 7 · 2027</div>
            <h1 style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 28, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#f1f5f9', lineHeight: 1, margin: 0 }}>
              {viewingDivision ? `${viewingDivision.name} Division` : 'Live Scoring'}
            </h1>
          </div>

          {/* Live badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.3)', padding: '7px 16px', position: 'relative', zIndex: 1 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', display: 'inline-block', boxShadow: '0 0 8px #22c55e' }} />
            <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 800, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#22c55e' }}>Season Active</span>
          </div>
        </div>

        {/* Tab bar — only show when not in division detail */}
        {!viewingDivision && (
          <div style={{ background: '#0d1427', borderBottom: '1px solid #1e293b', display: 'flex', padding: '0 28px', flexShrink: 0 }}>
            {tabs.map(({ id, label, num }) => {
              const active = tab === id
              return (
                <button key={id} onClick={() => setTab(id)}
                  style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '13px 18px', border: 'none', borderBottom: active ? '2px solid #C8102E' : '2px solid transparent', marginBottom: -1, background: 'transparent', cursor: 'pointer', fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: active ? 800 : 600, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.15em', color: active ? '#e2e8f0' : '#475569', whiteSpace: 'nowrap', transition: 'color 0.15s' }}>
                  <span style={{ background: active ? '#C8102E' : '#1e293b', color: active ? '#fff' : '#475569', fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 10, width: 18, height: 18, borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{num}</span>
                  {label}
                </button>
              )
            })}
          </div>
        )}

        {/* Content */}
        <div style={{ flex: 1, padding: '22px 28px', overflowY: 'auto', background: '#0a0f1e' }}>

          {viewingDivision ? (
            <DivisionDetail division={viewingDivision} onBack={() => setViewingDivision(null)} />
          ) : tab === 'eliminated' ? (
            <EliminatedTab />
          ) : (
            <>
              {/* Status bar */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 20, padding: '7px 14px', background: '#0d1427', border: '1px solid #1e293b', borderLeft: '2px solid #1a2a6e' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#3b82f6', display: 'inline-block', boxShadow: '0 0 6px #3b82f6' }} />
                <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#64748b' }}>
                  {tab === 'regular' ? 'Top 2 per division advance · 3rd on the bubble · 4th eliminated' : 'Top 2 advance to championship · 3rd on the bubble · 4th out'}
                </span>
              </div>

              {/* LOCKED 4×2 grid — always exactly 4 columns */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
                {divisions.map((div) => (
                  <DivisionCard key={div.name} division={div} onViewDivision={() => setViewingDivision(div)} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}