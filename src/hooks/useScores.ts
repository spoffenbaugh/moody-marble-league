// src/hooks/useScores.ts
// Polls /api/scores. Keeps the last good scores on screen if a refresh fails.

import { useCallback, useEffect, useState } from 'react'
import type { ScoresResponse, Team } from '../../api/scores'

export type { ScoresResponse, Stage, Team } from '../../api/scores'

const REFRESH_MS = 30_000

export interface Division { name: string; teams: Team[] }
export interface OwnerStat { owner: string; teams: number; alive: number; total: number; average: number }

export function isOut(team: Team) {
  return team.status.startsWith('Out')
}

export function useScores() {
  const [data, setData] = useState<ScoresResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    try {
      const res = await fetch('/api/scores', { cache: 'no-store' })
      const body: ScoresResponse = await res.json()
      if (!res.ok || body.error) throw new Error(body.error)
      setData(body)
      setError(null)
    } catch {
      setError('Scores are not available right now. Trying again shortly.')
    }
  }, [])

  useEffect(() => {
    const first = setTimeout(refresh, 0)
    const timer = setInterval(refresh, REFRESH_MS)
    return () => { clearTimeout(first); clearInterval(timer) }
  }, [refresh])

  return { data, error, refresh }
}

/** Divisions in sheet order, each sorted by rank. */
export function byDivision(teams: Team[]): Division[] {
  const names = [...new Set(teams.map(t => t.division))]
  return names.map(name => ({
    name,
    teams: teams.filter(t => t.division === name).sort((a, b) => a.divisionRank - b.divisionRank),
  }))
}

/** Owners by season points per team, since owners do not all have the same number of teams. */
export function byOwner(teams: Team[]): OwnerStat[] {
  return [...new Set(teams.map(t => t.owner))].map(owner => {
    const own = teams.filter(t => t.owner === owner)
    const total = own.reduce((sum, t) => sum + t.seasonPoints, 0)
    return { owner, teams: own.length, alive: own.filter(t => !isOut(t)).length, total, average: total / own.length }
  }).sort((a, b) => b.average - a.average)
}
