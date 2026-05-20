// src/pages/ScoresPage.tsx
// Live scores page — data flows from Google Sheets → /api/scores → useScores → here.

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useScores, type TeamRow } from '../hooks/useScores'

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

const EVENT_NAMES = ['E1','E2','E3','E4','E5','E6','E7','E8','E9','E10','E11','E12','E13','E14','E15','E16']
const PHASE_EVENTS = { regular: [1,2,3,4,5,6,7,8], cutdown: [9,10,11], finals: [12,13,14,15,16] }

const DIVISION_ORDER = [
  'South West','Rocky Mountains','Great Plains','South Central',
  'Pacific Coast','Great Lakes','New England','South East',
]

// ─── HELPERS ───────────────────────────────────────────────────────────────────
function posColor(pos: number) {
  if (pos === 1) return { dot: '#22c55e', score: '#22c55e', bg: 'rgba(34,197,94,0.08)' }
  if (pos === 2) return { dot: '#22c55e', score: '#22c55e', bg: 'rgba(34,197,94,0.05)' }
  if (pos === 3) return { dot: '#f59e0b', score: '#f59e0b', bg: 'rgba(245,158,11,0.07)' }
  return             { dot: '#ef4444', score: '#ef4444', bg: 'rgba(239,68,68,0.07)' }
}

function trendIcon(trend: string) {
  if (trend.includes('HOT'))    return { icon: '▲', color: '#22c55e' }
  if (trend.includes('COLD'))   return { icon: '▼', color: '#ef4444' }
  return                               { icon: '→', color: '#94a3b8' }
}

function statusBadge(status: string) {
  if (status === 'FINALIST')  return { label: 'Finalist',  bg: '#1d4ed8', text: '#bfdbfe' }
  if (status === 'ACTIVE')    return { label: 'Active',    bg: '#166534', text: '#bbf7d0' }
  if (status === 'ELIM R1')   return { label: 'Elim R1',  bg: '#7f1d1d', text: '#fecaca' }
  if (status === 'ELIM R2')   return { label: 'Elim R2',  bg: '#450a0a', text: '#fca5a5' }
  return                              { label: status,     bg: '#1e293b', text: '#94a3b8' }
}

function fmt(n: number) { return n > 0 ? String(n) : '—' }
function fmtDec(n: number) { return n > 0 ? n.toFixed(1) : '—' }

// ─── SKELETON ──────────────────────────────────────────────────────────────────
function Skeleton({ w = '100%', h = 16 }: { w?: string | number; h?: number }) {
  return (
    <div style={{ width: w, height: h, background: 'rgba(255,255,255,0.06)', borderRadius: 3, animation: 'pulse 1.5s ease-in-out infinite' }} />
  )
}

// ─── LOADING STATE ─────────────────────────────────────────────────────────────
function LoadingGrid() {
  return (
    <>
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} style={{ background: '#111827', border: '1px solid #1e3a5f', overflow: 'hidden' }}>
            <div style={{ background: '#0f172a', padding: '12px 16px', borderBottom: '1px solid #1e293b' }}>
              <Skeleton h={14} w="60%" />
            </div>
            {[1,2,3,4].map(j => (
              <div key={j} style={{ padding: '10px 16px', borderBottom: '1px solid #1e293b', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Skeleton w={8} h={8} />
                <Skeleton w={22} h={22} />
                <Skeleton w="50%" h={13} />
                <div style={{ marginLeft: 'auto' }}><Skeleton w={28} h={18} /></div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  )
}

// ─── DIVISION CARD ─────────────────────────────────────────────────────────────
function DivisionCard({ divName, teams, onView, scoreField }: {
  divName: string
  teams: TeamRow[]
  onView: () => void
  scoreField: 'reg_season_score' | 'finals_score' | 'total_score'
}) {
  const sorted = [...teams].sort((a, b) => a.div_rank - b.div_rank)
  const icon   = { 'South West':'🌵','Rocky Mountains':'⛰️','Great Plains':'🌾','South Central':'🔥','Pacific Coast':'🌊','Great Lakes':'💧','New England':'🍂','South East':'🌴' }[divName] ?? '◈'

  return (
    <div style={{ background: '#111827', border: '1px solid #1e3a5f', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)', padding: '11px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #1e293b', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 1px, transparent 1px, transparent 40px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 3, background: '#C8102E', opacity: 0.7 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, position: 'relative', zIndex: 1 }}>
          <span style={{ fontSize: 14 }}>{icon}</span>
          <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#e2e8f0' }}>{divName}</span>
        </div>
        <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 8, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(148,163,184,0.45)', position: 'relative', zIndex: 1 }}>S7 · 2027</span>
      </div>

      {/* Col headers */}
      <div style={{ display: 'grid', gridTemplateColumns: '18px 26px 1fr 44px', padding: '5px 14px', background: '#0f172a', borderBottom: '1px solid #1e293b', gap: 5 }}>
        {['#','','Team','PTS'].map((h, i) => (
          <span key={i} style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#475569', textAlign: h === 'PTS' ? 'right' : 'left' }}>{h}</span>
        ))}
      </div>

      {/* Rows */}
      {sorted.map((team, idx) => {
        const { dot, score: scoreColor, bg } = posColor(idx + 1)
        const { icon: tIcon, color: tColor } = trendIcon(team.trend)
        return (
          <div key={team.team_name} style={{ display: 'grid', gridTemplateColumns: '18px 26px 1fr 44px', padding: '8px 14px', borderBottom: idx < sorted.length - 1 ? '1px solid #1e293b' : 'none', background: bg, alignItems: 'center', gap: 5 }}>
            <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 800, fontSize: 11, color: dot }}>{idx + 1}</span>
            <img src={logo(team.team_name)} alt={team.team_name} style={{ width: 20, height: 20, objectFit: 'contain', filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.5))' }} />
            <div style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#e2e8f0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{team.team_name}</span>
                <span style={{ fontSize: 9, color: tColor, flexShrink: 0 }}>{tIcon}</span>
              </div>
              <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 600, fontSize: 9, letterSpacing: '0.1em', color: '#475569', textTransform: 'uppercase' }}>{team.owner}</div>
            </div>
            <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 17, color: scoreColor, textAlign: 'right' }}>{fmt(team[scoreField] as number)}</span>
          </div>
        )
      })}

      {/* Footer */}
      <div style={{ marginTop: 'auto', padding: '7px 14px', background: '#0f172a', borderTop: '1px solid #1e293b', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 8 }}>
          {[{ dot: '#22c55e', label: 'Adv' }, { dot: '#f59e0b', label: 'Bub' }, { dot: '#ef4444', label: 'Out' }].map(({ dot, label }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: dot, display: 'inline-block' }} />
              <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 8, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#475569' }}>{label}</span>
            </div>
          ))}
        </div>
        <button onClick={onView}
          style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#60a5fa', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          onMouseEnter={e => { e.currentTarget.style.color = '#93c5fd' }}
          onMouseLeave={e => { e.currentTarget.style.color = '#60a5fa' }}
        >View Division →</button>
      </div>
    </div>
  )
}

// ─── DIVISION DETAIL ───────────────────────────────────────────────────────────
function DivisionDetail({ divName, teams, onBack, getEventScores }: {
  divName: string
  teams: TeamRow[]
  onBack: () => void
  getEventScores: (t: TeamRow) => { event: number; score: number; placement: number }[]
}) {
  const sorted    = [...teams].sort((a, b) => a.div_rank - b.div_rank)
  const icon      = { 'South West':'🌵','Rocky Mountains':'⛰️','Great Plains':'🌾','South Central':'🔥','Pacific Coast':'🌊','Great Lakes':'💧','New England':'🍂','South East':'🌴' }[divName] ?? '◈'
  const maxScore  = Math.max(...sorted.map(t => t.reg_season_score), 1)

  // Determine which events have been played (any team has a score > 0)
  const playedEvents = Array.from({ length: 16 }, (_, i) => i + 1).filter(ev =>
    sorted.some(t => (t[`e${ev}_score` as keyof TeamRow] as number) > 0)
  )

  // Elimination risk: simplistic — if season is early, use position
  function elimRisk(pos: number, score: number, leaderScore: number) {
    if (leaderScore === 0) return [5, 15, 55, 95][pos - 1] ?? 95
    const gap = leaderScore - score
    const gapPct = leaderScore > 0 ? (gap / leaderScore) : 0
    if (pos === 1) return Math.min(10,  Math.round(gapPct * 20))
    if (pos === 2) return Math.min(30,  Math.round(gapPct * 40 + 5))
    if (pos === 3) return Math.min(75,  Math.round(gapPct * 60 + 20))
    return               Math.min(100, Math.round(gapPct * 80 + 40))
  }

  const leaderScore = sorted[0]?.reg_season_score ?? 0

  return (
    <div>
      <button onClick={onBack}
        style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'none', border: '1px solid #1e293b', padding: '7px 14px', cursor: 'pointer', fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#64748b', marginBottom: 20 }}
        onMouseEnter={e => { e.currentTarget.style.color = '#e2e8f0'; e.currentTarget.style.borderColor = '#334155' }}
        onMouseLeave={e => { e.currentTarget.style.color = '#64748b'; e.currentTarget.style.borderColor = '#1e293b' }}
      >← Back to All Divisions</button>

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0d1427 0%, #1e3a5f 100%)', padding: '18px 24px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12, borderBottom: '2px solid #C8102E' }}>
        <span style={{ fontSize: 24 }}>{icon}</span>
        <div>
          <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#475569' }}>2027 Season · Division</div>
          <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 28, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#f1f5f9', lineHeight: 1 }}>{divName}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 20 }}>

        {/* Event table */}
        <div>
          <SectionHeading>Event-by-Event Breakdown</SectionHeading>
          <div style={{ background: '#111827', border: '1px solid #1e3a5f', overflow: 'auto' }}>
            <div style={{ minWidth: 480 }}>
              {/* Header */}
              <div style={{ display: 'grid', gridTemplateColumns: `28px 26px 1fr repeat(${Math.max(playedEvents.length, 1)}, 52px) 60px`, padding: '6px 14px', background: '#0f172a', borderBottom: '1px solid #1e293b', gap: 4, alignItems: 'center' }}>
                <span /><span />
                <span style={colLabelStyle}>Team</span>
                {(playedEvents.length ? playedEvents : [0]).map(ev => (
                  <span key={ev} style={{ ...colLabelStyle, textAlign: 'center' }}>{ev ? EVENT_NAMES[ev - 1] : '—'}</span>
                ))}
                <span style={{ ...colLabelStyle, textAlign: 'right' }}>Total</span>
              </div>

              {sorted.map((team, idx) => {
                const { dot, score: scoreColor, bg } = posColor(idx + 1)
                const { icon: tIcon, color: tColor } = trendIcon(team.trend)
                const { label: sLabel, bg: sBg, text: sText } = statusBadge(team.status)
                return (
                  <div key={team.team_name} style={{ display: 'grid', gridTemplateColumns: `28px 26px 1fr repeat(${Math.max(playedEvents.length, 1)}, 52px) 60px`, padding: '9px 14px', borderBottom: idx < sorted.length - 1 ? '1px solid #1e293b' : 'none', background: bg, alignItems: 'center', gap: 4 }}>
                    <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 800, fontSize: 11, color: dot }}>{idx + 1}</span>
                    <img src={logo(team.team_name)} alt={team.team_name} style={{ width: 20, height: 20, objectFit: 'contain' }} />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.03em', color: '#e2e8f0' }}>{team.team_name}</span>
                        <span style={{ fontSize: 10, color: tColor }}>{tIcon}</span>
                        <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', background: sBg, color: sText, padding: '1px 5px' }}>{sLabel}</span>
                      </div>
                      <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 600, fontSize: 9, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 1 }}>
                        {team.owner} · avg {fmtDec(team.season_avg)} · last3 {fmtDec(team.last3_avg)}
                      </div>
                    </div>
                    {(playedEvents.length ? playedEvents : [0]).map(ev => {
                      const s = ev ? (team[`e${ev}_score` as keyof TeamRow] as number) : 0
                      const p = ev ? (team[`e${ev}_placement` as keyof TeamRow] as number) : 0
                      return (
                        <div key={ev} style={{ textAlign: 'center' }}>
                          <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 13, color: s > 0 ? '#e2e8f0' : '#334155' }}>{fmt(s)}</div>
                          {p > 0 && <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 600, fontSize: 9, color: '#475569' }}>#{p}</div>}
                        </div>
                      )
                    })}
                    <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 17, color: scoreColor, textAlign: 'right' }}>{fmt(team.reg_season_score)}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Elimination risk */}
          <div>
            <SectionHeading>Elimination Risk</SectionHeading>
            <div style={{ background: '#111827', border: '1px solid #1e3a5f', padding: '14px 16px' }}>
              {sorted.map((team, idx) => {
                const risk = elimRisk(idx + 1, team.reg_season_score, leaderScore)
                const barColor = risk >= 75 ? '#ef4444' : risk >= 40 ? '#f59e0b' : '#22c55e'
                return (
                  <div key={team.team_name} style={{ marginBottom: 14 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <img src={logo(team.team_name)} alt={team.team_name} style={{ width: 16, height: 16, objectFit: 'contain' }} />
                        <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#94a3b8' }}>{team.team_name}</span>
                      </div>
                      <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 14, color: barColor }}>{risk}%</span>
                    </div>
                    <div style={{ height: 6, background: '#1e293b', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${risk}%`, background: barColor, borderRadius: 3, transition: 'width 0.6s ease' }} />
                    </div>
                  </div>
                )
              })}
              <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 8, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#334155', marginTop: 6 }}>Based on current division standings & point gap</div>
            </div>
          </div>

          {/* Score comparison */}
          <div>
            <SectionHeading>Score Comparison</SectionHeading>
            <div style={{ background: '#111827', border: '1px solid #1e3a5f', padding: '14px 16px' }}>
              {sorted.map((team, idx) => {
                const { dot } = posColor(idx + 1)
                const pct = maxScore > 0 ? (team.reg_season_score / maxScore) * 100 : 2
                const gap = leaderScore - team.reg_season_score
                return (
                  <div key={team.team_name} style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#94a3b8' }}>{team.team_name}</span>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 14, color: dot }}>{fmt(team.reg_season_score)}</span>
                        {gap > 0 && <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 600, fontSize: 9, color: '#475569', marginLeft: 4 }}>-{gap}</span>}
                      </div>
                    </div>
                    <div style={{ height: 7, background: '#1e293b', borderRadius: 2, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${pct || 2}%`, background: dot, borderRadius: 2, transition: 'width 0.5s ease' }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

// ─── OWNER LEADERBOARD ─────────────────────────────────────────────────────────
function OwnerLeaderboard({ ownerStats }: { ownerStats: ReturnType<typeof useScores>['ownerStats'] }) {
  const colors = ['#f59e0b', '#94a3b8', '#92400e']
  return (
    <div style={{ background: '#111827', border: '1px solid #1e3a5f', overflow: 'hidden' }}>
      <div style={{ background: '#0f172a', padding: '10px 16px', borderBottom: '1px solid #1e293b' }}>
        <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#e2e8f0' }}>👑 Owner Leaderboard</span>
      </div>
      {ownerStats.map((o, i) => (
        <div key={o.owner} style={{ padding: '10px 16px', borderBottom: i < ownerStats.length - 1 ? '1px solid #1e293b' : 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 22, color: colors[i] ?? '#475569', width: 24, textAlign: 'center' }}>{i + 1}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 800, fontSize: 16, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#e2e8f0' }}>{o.owner}</div>
            <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 600, fontSize: 10, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              {o.activeTeams} active · avg {o.avgScore} pts/team
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 24, color: colors[i] ?? '#475569' }}>{o.totalScore}</div>
            <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 9, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Total PTS</div>
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── ELIMINATED TAB ────────────────────────────────────────────────────────────
function EliminatedTab({ teams }: { teams: TeamRow[] }) {
  const r1 = teams.filter(t => t.status === 'ELIM R1').sort((a, b) => b.reg_season_score - a.reg_season_score)
  const r2 = teams.filter(t => t.status === 'ELIM R2').sort((a, b) => b.reg_season_score - a.reg_season_score)

  if (r1.length === 0 && r2.length === 0) {
    return (
      <div style={{ padding: '40px 0', textAlign: 'center', fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 14, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#334155' }}>
        No eliminations yet — season is underway.
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {[{ label: 'Eliminated after Phase 1 (Event 8)', list: r1, color: '#ef4444' }, { label: 'Eliminated after Phase 2 (Event 11)', list: r2, color: '#991b1b' }].map(({ label, list, color }) => list.length > 0 && (
        <div key={label}>
          <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.2em', color, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 12, height: 2, background: color, display: 'inline-block' }} />{label}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 10 }}>
            {list.map(t => (
              <div key={t.team_name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: '#111827', border: '1px solid #1e293b', borderLeft: `3px solid ${color}` }}>
                <img src={logo(t.team_name)} alt={t.team_name} style={{ width: 28, height: 28, objectFit: 'contain', opacity: 0.5 }} />
                <div>
                  <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#94a3b8' }}>{t.team_name}</div>
                  <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 600, fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#475569' }}>{t.owner} · {t.reg_season_score} pts</div>
                </div>
                <span style={{ marginLeft: 'auto', fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 10, color: '#475569' }}>#{t.global_rank}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── SMALL HELPERS ─────────────────────────────────────────────────────────────
const colLabelStyle: React.CSSProperties = {
  fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif",
  fontWeight: 700, fontSize: 9, letterSpacing: '0.2em',
  textTransform: 'uppercase', color: '#475569',
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#94a3b8', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ width: 12, height: 2, background: '#C8102E', display: 'inline-block' }} />
      {children}
    </div>
  )
}

// ─── MAIN PAGE ─────────────────────────────────────────────────────────────────
type MainTab = 'regular' | 'finals' | 'eliminated' | 'owners'

export default function ScoresPage() {
  const { teams, loading, error, lastFetched, isStale, refetch, divisionStandings, ownerStats, getEventScores } = useScores()
  const [tab, setTab] = useState<MainTab>('regular')
  const [viewingDiv, setViewingDiv] = useState<string | null>(null)

  const tabs: { id: MainTab; label: string; num: string }[] = [
    { id: 'regular',    label: 'Regular Season', num: '1' },
    { id: 'finals',     label: 'Finals',         num: '2' },
    { id: 'eliminated', label: 'Eliminated',     num: '3' },
    { id: 'owners',     label: 'Owner Board',    num: '★' },
  ]

  // For the grid, sort divisions by the canonical order
  const sortedDivisions = DIVISION_ORDER
    .map(name => divisionStandings.find(d => d.divisionName === name))
    .filter(Boolean) as typeof divisionStandings

  const finalistDivisions = sortedDivisions.map(d => ({
    ...d,
    teams: d.teams.filter(t => t.status === 'FINALIST'),
  })).filter(d => d.teams.length > 0)

  const displayDivisions = tab === 'regular' ? sortedDivisions : finalistDivisions

  const viewDiv = viewingDiv ? sortedDivisions.find(d => d.divisionName === viewingDiv) : null

  const scoreField: 'reg_season_score' | 'finals_score' | 'total_score' =
    tab === 'finals' ? 'finals_score' : 'reg_season_score'

  return (
    <div style={{ display: 'flex', background: '#0a0f1e', minHeight: 'calc(100vh - 64px)' }}>

      {/* ── Sidebar ─────────────────────────────────────────────── */}
      <aside style={{ width: 196, flexShrink: 0, background: '#0d1427', borderRight: '1px solid #1e293b', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '18px 16px 14px', borderBottom: '1px solid #1e293b' }}>
          <div style={{ background: '#C8102E', color: '#fff', fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', padding: '3px 8px', display: 'inline-block', marginBottom: 6 }}>Season 7</div>
          <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 28, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#f1f5f9', lineHeight: 1 }}>2027</div>
          <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 600, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#475569', marginTop: 3 }}>Live from Google Sheets</div>
          {lastFetched && (
            <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 600, fontSize: 8, letterSpacing: '0.1em', color: isStale ? '#f59e0b' : '#334155', marginTop: 4, textTransform: 'uppercase' }}>
              {isStale ? '⚠ May be stale' : `Updated ${lastFetched.toLocaleTimeString()}`}
            </div>
          )}
        </div>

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

        <div style={{ padding: '10px 16px' }}>
          <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 9, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#334155', marginBottom: 8 }}>Quick Info</div>
          {[{ label: 'Total Teams', value: String(teams.length || 32) }, { label: 'Active', value: String(teams.filter(t => t.status === 'ACTIVE').length || '—') }, { label: 'Finalists', value: String(teams.filter(t => t.status === 'FINALIST').length || '—') }].map(({ label, value }) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0', borderBottom: '1px solid #1e293b' }}>
              <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 600, fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#475569' }}>{label}</span>
              <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 15, color: '#94a3b8' }}>{value}</span>
            </div>
          ))}
        </div>

        <div style={{ flex: 1 }} />

        <div style={{ padding: '10px 16px 16px', borderTop: '1px solid #1e293b' }}>
          <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 9, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#334155', marginBottom: 8 }}>Legend</div>
          {[{ dot: '#22c55e', label: '1st–2nd · Advance' }, { dot: '#f59e0b', label: '3rd · Bubble' }, { dot: '#ef4444', label: '4th · Eliminated' }].map(({ dot, label }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: dot, display: 'inline-block', flexShrink: 0, boxShadow: `0 0 6px ${dot}66` }} />
              <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 600, fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#475569' }}>{label}</span>
            </div>
          ))}
          <button onClick={refetch}
            style={{ marginTop: 12, width: '100%', padding: '7px 0', background: '#1e293b', border: '1px solid #334155', color: '#64748b', fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.15s' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#334155'; e.currentTarget.style.color = '#e2e8f0' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#1e293b'; e.currentTarget.style.color = '#64748b' }}
          >↺ Refresh</button>
        </div>
      </aside>

      {/* ── Main ────────────────────────────────────────────────── */}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>

        {/* Tech header */}
        <div style={{ background: 'linear-gradient(135deg, #0d1427 0%, #0f2044 50%, #0d1427 100%)', borderBottom: '1px solid #1e3a5f', padding: '0 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72, flexShrink: 0, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 1px, transparent 1px, transparent 60px), repeating-linear-gradient(0deg, rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 1px, transparent 1px, transparent 60px)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, #C8102E, #1a2a6e, #C8102E)', opacity: 0.8 }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 10, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#475569', marginBottom: 3 }}>Moody Marble League · Season 7 · 2027</div>
            <h1 style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 28, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#f1f5f9', lineHeight: 1, margin: 0 }}>
              {viewingDiv ? `${viewingDiv} Division` : 'Live Scoring'}
            </h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.3)', padding: '7px 16px', position: 'relative', zIndex: 1 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: loading ? '#f59e0b' : '#22c55e', display: 'inline-block', boxShadow: `0 0 8px ${loading ? '#f59e0b' : '#22c55e'}` }} />
            <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 800, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: loading ? '#f59e0b' : '#22c55e' }}>{loading ? 'Loading…' : error ? 'Error' : 'Live'}</span>
          </div>
        </div>

        {/* Tab bar */}
        {!viewingDiv && (
          <div style={{ background: '#0d1427', borderBottom: '1px solid #1e293b', display: 'flex', padding: '0 28px', flexShrink: 0 }}>
            {tabs.map(({ id, label, num }) => {
              const active = tab === id
              return (
                <button key={id} onClick={() => setTab(id)}
                  style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '13px 18px', border: 'none', borderBottom: active ? '2px solid #C8102E' : '2px solid transparent', marginBottom: -1, background: 'transparent', cursor: 'pointer', fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: active ? 800 : 600, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.15em', color: active ? '#e2e8f0' : '#475569', whiteSpace: 'nowrap' }}>
                  <span style={{ background: active ? '#C8102E' : '#1e293b', color: active ? '#fff' : '#475569', fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 900, fontSize: 10, width: 18, height: 18, borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{num}</span>
                  {label}
                </button>
              )
            })}
          </div>
        )}

        {/* Content */}
        <div style={{ flex: 1, padding: '22px 28px', overflowY: 'auto', background: '#0a0f1e' }}>

          {/* Error banner */}
          {error && (
            <div style={{ background: '#450a0a', border: '1px solid #7f1d1d', padding: '10px 16px', marginBottom: 18, display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ color: '#fca5a5', fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.1em' }}>⚠ {error}</span>
            </div>
          )}

          {viewingDiv && viewDiv ? (
            <DivisionDetail divName={viewingDiv} teams={viewDiv.teams} onBack={() => setViewingDiv(null)} getEventScores={getEventScores} />
          ) : tab === 'owners' ? (
            <div style={{ maxWidth: 560 }}>
              <OwnerLeaderboard ownerStats={ownerStats} />
            </div>
          ) : tab === 'eliminated' ? (
            <EliminatedTab teams={teams} />
          ) : (
            <>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 20, padding: '7px 14px', background: '#0d1427', border: '1px solid #1e293b', borderLeft: '2px solid #1a2a6e' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#3b82f6', display: 'inline-block', boxShadow: '0 0 6px #3b82f6' }} />
                <span style={{ fontFamily: "'Barlow Condensed', Arial Narrow, Arial, sans-serif", fontWeight: 700, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#64748b' }}>
                  {tab === 'regular' ? 'Top 2 per division advance · 3rd on the bubble · 4th eliminated' : 'Finals: top 2 per bracket advance to championship'}
                </span>
              </div>

              {loading && teams.length === 0 ? (
                <LoadingGrid />
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
                  {(tab === 'regular' ? sortedDivisions : finalistDivisions).map(d => (
                    <DivisionCard
                      key={d.divisionName}
                      divName={d.divisionName}
                      teams={d.teams}
                      scoreField={scoreField}
                      onView={() => setViewingDiv(d.divisionName)}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
