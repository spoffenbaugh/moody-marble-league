// src/hooks/useScores.ts
// Fetches live scores from the Vercel serverless proxy (/api/scores).
// Auto-refreshes every 60 seconds. Preserves stale data while reloading
// so the UI never goes blank on a refresh.

import { useCallback, useEffect, useRef, useState } from 'react'
import type { ScoresResponse, TeamRow } from '../../api/scores'

export type { TeamRow }

// ─── DERIVED TYPES ─────────────────────────────────────────────────────────────

export interface DivisionStanding {
  divisionName: string
  teams: TeamRow[]           // sorted by div_rank ascending
}

export interface OwnerStat {
  owner: string
  teams: TeamRow[]
  totalScore: number
  avgScore: number
  activeTeams: number
}

// ─── HOOK ──────────────────────────────────────────────────────────────────────

const REFRESH_MS = 60_000   // re-fetch every 60 seconds
const STALE_MS   = 120_000  // show "data may be stale" warning after 2 minutes

export function useScores() {
  const [teams,       setTeams]       = useState<TeamRow[]>([])
  const [loading,     setLoading]     = useState(true)
  const [error,       setError]       = useState<string | null>(null)
  const [lastFetched, setLastFetched] = useState<Date | null>(null)
  const [isStale,     setIsStale]     = useState(false)

  const timerRef  = useRef<ReturnType<typeof setInterval> | null>(null)
  const staleRef  = useRef<ReturnType<typeof setTimeout>  | null>(null)

  const fetchScores = useCallback(async (silent = false) => {
    if (!silent) setLoading(true)
    setError(null)

    // Clear any existing stale timer
    if (staleRef.current) clearTimeout(staleRef.current)

    try {
      const res = await fetch('/api/scores')
      const data: ScoresResponse = await res.json()

      if (data.error && data.teams.length === 0) {
        setError(data.error)
      } else {
        setTeams(data.teams)
        setLastFetched(new Date(data.lastFetched))
        setIsStale(false)
        // If we don't get a fresh fetch within STALE_MS, show stale warning
        staleRef.current = setTimeout(() => setIsStale(true), STALE_MS)
      }
    } catch (e) {
      setError('Could not reach the scores server. Check your connection.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchScores()
    timerRef.current = setInterval(() => fetchScores(true), REFRESH_MS)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
      if (staleRef.current) clearTimeout(staleRef.current)
    }
  }, [fetchScores])

  // ── Derived data ────────────────────────────────────────────────────────────

  /** Teams grouped and sorted by division rank */
  const divisionStandings: DivisionStanding[] = (() => {
    const map = new Map<string, TeamRow[]>()
    teams.forEach(t => {
      const arr = map.get(t.division) ?? []
      arr.push(t)
      map.set(t.division, arr)
    })
    return Array.from(map.entries()).map(([divisionName, divTeams]) => ({
      divisionName,
      teams: [...divTeams].sort((a, b) => a.div_rank - b.div_rank),
    }))
  })()

  /** Owner aggregate leaderboard */
  const ownerStats: OwnerStat[] = (() => {
    const map = new Map<string, TeamRow[]>()
    teams.forEach(t => {
      const arr = map.get(t.owner) ?? []
      arr.push(t)
      map.set(t.owner, arr)
    })
    return Array.from(map.entries()).map(([owner, ownerTeams]) => {
      const active = ownerTeams.filter(t => t.status === 'ACTIVE' || t.status === 'FINALIST')
      const total  = ownerTeams.reduce((s, t) => s + t.total_score, 0)
      return {
        owner,
        teams:       ownerTeams,
        totalScore:  total,
        avgScore:    ownerTeams.length ? Math.round(total / ownerTeams.length) : 0,
        activeTeams: active.length,
      }
    }).sort((a, b) => b.totalScore - a.totalScore)
  })()

  /** Just the active/finalist teams */
  const activeTeams = teams.filter(t => t.status === 'ACTIVE' || t.status === 'FINALIST')

  /** Finalists only */
  const finalists = teams.filter(t => t.status === 'FINALIST')

  /** Helper: get event scores array for a team (only played events, score > 0) */
  function getEventScores(team: TeamRow): { event: number; score: number; placement: number }[] {
    const results = []
    for (let i = 1; i <= 16; i++) {
      const score     = team[`e${i}_score`     as keyof TeamRow] as number
      const placement = team[`e${i}_placement` as keyof TeamRow] as number
      if (score > 0 || placement > 0) {
        results.push({ event: i, score, placement })
      }
    }
    return results
  }

  return {
    // Raw
    teams,
    loading,
    error,
    lastFetched,
    isStale,
    refetch: () => fetchScores(false),
    // Derived
    divisionStandings,
    ownerStats,
    activeTeams,
    finalists,
    getEventScores,
  }
}
