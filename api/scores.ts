// api/scores.ts
// Vercel serverless function. Reads the "Live" tab of the season sheet and returns it as JSON.
// The sheet does all the scoring; nothing is recalculated here.
//
// The sheet must be shared as "Anyone with the link: Viewer". No API key is needed.
// To point at another season's sheet, set LIVE_SHEET_URL in Vercel or change the default below.

import type { VercelRequest, VercelResponse } from '@vercel/node'

const DEFAULT_URL =
  'https://docs.google.com/spreadsheets/d/1feePnokcNKMI2iRh63galWHBnSzfHQBF_mlVHAdMzp4/export?format=csv&gid=9'

export const EVENT_COUNT = 18
export const SEASON_EVENTS = 13
export const ODDS_AFTER = [2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13]

export type Stage = 'events_1_8' | 'events_9_13' | 'finals' | 'complete'
export type Status = 'Active' | 'Out after 8' | 'Out after 13' | 'Finalist'

export interface Team {
  id: number
  name: string
  division: string
  owner: string
  status: Status
  seasonPoints: number
  finalsPoints: number
  divisionRank: number
  seasonRank: number
  finalsRank: number | null
  rankChange: number | null
  /** Chance of being cut at the next cutoff, 0 to 1. Null until odds are published. */
  odds: number | null
  /** One entry per event, 1-18. */
  places: (number | null)[]
  points: (number | null)[]
  /** One entry per checkpoint in ODDS_AFTER. */
  oddsHistory: (number | null)[]
  /** Overall rank after events 1-13. */
  ranks: (number | null)[]
}

export interface ScoresResponse {
  season: string
  tournament: string
  year: string
  eventsCompleted: number
  stage: Stage
  eventNames: string[]
  teams: Team[]
  lastFetched: string
  error?: string
}

function parseCsv(text: string): string[][] {
  const rows: string[][] = []
  let row: string[] = [], cell = '', quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++ }
      else if (c === '"') quoted = false
      else cell += c
    } else if (c === '"') quoted = true
    else if (c === ',') { row.push(cell); cell = '' }
    else if (c === '\n') { row.push(cell.replace(/\r$/, '')); rows.push(row); row = []; cell = '' }
    else cell += c
  }
  if (cell || row.length) { row.push(cell); rows.push(row) }
  return rows
}

function num(v: string | undefined): number | null {
  if (v === undefined || v.trim() === '') return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}

function record(headers: string[], row: string[]): Record<string, string> {
  return Object.fromEntries(headers.map((h, i) => [h.trim(), (row[i] ?? '').trim()]))
}

/** Sheet layout: rows 1-2 season info, row 3 event names, row 4 headers, rows 5-36 teams. */
export function parseLive(csv: string): Omit<ScoresResponse, 'lastFetched'> {
  const rows = parseCsv(csv)
  const headers = rows[3] ?? []
  const firstEvent = headers.indexOf('e1_place')
  if (rows[0]?.[0] !== 'season' || firstEvent < 0) throw new Error('The Live tab does not have the expected layout.')

  const info = record(rows[0], rows[1] ?? [])
  const range = (n: number) => Array.from({ length: n }, (_, i) => i + 1)

  const teams = rows.slice(4).filter(r => r[1]?.trim()).map((r): Team => {
    const t = record(headers, r)
    return {
      id: num(t.team_id) ?? 0,
      name: t.team_name,
      division: t.division,
      owner: t.owner,
      status: t.status as Status,
      seasonPoints: num(t.season_points) ?? 0,
      finalsPoints: num(t.finals_points) ?? 0,
      divisionRank: num(t.division_rank) ?? 0,
      seasonRank: num(t.season_rank) ?? 0,
      finalsRank: num(t.finals_rank),
      rankChange: num(t.rank_change),
      odds: num(t.elimination_odds),
      places: range(EVENT_COUNT).map(e => num(t[`e${e}_place`])),
      points: range(EVENT_COUNT).map(e => num(t[`e${e}_points`])),
      oddsHistory: ODDS_AFTER.map(e => num(t[`odds_${e}`])),
      ranks: range(SEASON_EVENTS).map(e => num(t[`rank_${e}`])),
    }
  })

  return {
    season: info.season,
    tournament: info.tournament,
    year: info.year,
    eventsCompleted: num(info.events_completed) ?? 0,
    stage: info.stage as Stage,
    eventNames: range(EVENT_COUNT).map(e => (rows[2]?.[firstEvent + e - 1] ?? '').trim()),
    teams,
  }
}

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  try {
    const sheet = await fetch(process.env.LIVE_SHEET_URL ?? DEFAULT_URL, { signal: AbortSignal.timeout(8000) })
    if (!sheet.ok || !sheet.headers.get('content-type')?.includes('text/csv')) {
      throw new Error(`Google Sheets answered ${sheet.status}. Check that the sheet is shared as "Anyone with the link: Viewer".`)
    }
    const data = parseLive(await sheet.text())
    // One sheet read serves everyone for 15 seconds, however many people are watching.
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=15, stale-while-revalidate=30')
    return res.status(200).json({ ...data, lastFetched: new Date().toISOString() } satisfies ScoresResponse)
  } catch (err) {
    console.error('scores API error:', err)
    res.setHeader('Cache-Control', 'no-store')
    return res.status(502).json({ error: 'Scores are not available right now.' })
  }
}
