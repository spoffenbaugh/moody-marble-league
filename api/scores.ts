// api/scores.ts
// Vercel serverless function — runs server-side only.
// The GOOGLE_SHEETS_API_KEY and SHEET_ID never reach the browser.
//
// Deploy steps:
//   1. Put this file at /api/scores.ts in your project root (NOT inside /src)
//   2. In Vercel dashboard → Settings → Environment Variables, add:
//        GOOGLE_SHEETS_API_KEY  =  your key
//        VITE_SHEET_ID          =  your spreadsheet ID
//   3. Redeploy. The frontend fetches /api/scores automatically.

import type { VercelRequest, VercelResponse } from '@vercel/node'

// ─── TYPES ─────────────────────────────────────────────────────────────────────
export interface TeamRow {
  team_name: string
  division: string
  owner: string
  status: 'ACTIVE' | 'ELIM R1' | 'ELIM R2' | 'FINALIST'
  reg_season_score: number
  finals_score: number
  total_score: number
  global_rank: number
  div_rank: number
  season_avg: number
  last3_avg: number
  trend: '▲ HOT' | '▼ COLD' | '→ STEADY'
  // Events 1–16 scores and placements
  e1_score: number;  e1_placement: number
  e2_score: number;  e2_placement: number
  e3_score: number;  e3_placement: number
  e4_score: number;  e4_placement: number
  e5_score: number;  e5_placement: number
  e6_score: number;  e6_placement: number
  e7_score: number;  e7_placement: number
  e8_score: number;  e8_placement: number
  e9_score: number;  e9_placement: number
  e10_score: number; e10_placement: number
  e11_score: number; e11_placement: number
  e12_score: number; e12_placement: number
  e13_score: number; e13_placement: number
  e14_score: number; e14_placement: number
  e15_score: number; e15_placement: number
  e16_score: number; e16_placement: number
}

export interface ScoresResponse {
  teams: TeamRow[]
  lastFetched: string
  error?: string
}

// ─── HANDLER ───────────────────────────────────────────────────────────────────
export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Allow the browser to cache for 60 seconds, Vercel CDN for 30 seconds
  res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate=60')
  res.setHeader('Access-Control-Allow-Origin', '*')

  const API_KEY  = process.env.GOOGLE_SHEETS_API_KEY
  const SHEET_ID = process.env.VITE_SHEET_ID

  if (!API_KEY || !SHEET_ID) {
    return res.status(500).json({
      teams: [],
      lastFetched: new Date().toISOString(),
      error: 'Server misconfiguration: missing GOOGLE_SHEETS_API_KEY or VITE_SHEET_ID environment variables.',
    } as ScoresResponse)
  }

  const range = encodeURIComponent('API EXPORT!A2:AZ34')
  const url   = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${range}?key=${API_KEY}`

  try {
    const sheetRes = await fetch(url)
    if (!sheetRes.ok) {
      const errText = await sheetRes.text()
      console.error('Google Sheets error:', errText)
      return res.status(502).json({
        teams: [],
        lastFetched: new Date().toISOString(),
        error: `Google Sheets returned ${sheetRes.status}.`,
      } as ScoresResponse)
    }

    const json = await sheetRes.json()
    const rows: string[][] = json.values ?? []

    if (rows.length < 2) {
      return res.status(200).json({
        teams: [],
        lastFetched: new Date().toISOString(),
        error: 'Sheet returned no data rows.',
      } as ScoresResponse)
    }

    // Row 0 of the response is row 2 of the sheet — the field names header
    const headers: string[] = rows[0].map((h: string) => h.trim().toLowerCase())
    // Rows 1+ are team data
    const dataRows = rows.slice(1)

    const teams: TeamRow[] = dataRows
      .filter(row => row.length > 0 && row[0]?.trim())
      .map(row => {
        // Build a key→value map for this row
        const obj: Record<string, string> = {}
        headers.forEach((key, i) => { obj[key] = (row[i] ?? '').trim() })

        const num = (key: string) => parseFloat(obj[key]) || 0
        const str = (key: string) => obj[key] ?? ''

        return {
          team_name:       str('team_name'),
          division:        str('division'),
          owner:           str('owner'),
          status:          (str('status') || 'ACTIVE') as TeamRow['status'],
          reg_season_score: num('reg_season_score'),
          finals_score:    num('finals_score'),
          total_score:     num('total_score'),
          global_rank:     num('global_rank'),
          div_rank:        num('div_rank'),
          season_avg:      num('season_avg'),
          last3_avg:       num('last3_avg'),
          trend:           (str('trend') || '→ STEADY') as TeamRow['trend'],
          e1_score:  num('e1_score'),  e1_placement:  num('e1_placement'),
          e2_score:  num('e2_score'),  e2_placement:  num('e2_placement'),
          e3_score:  num('e3_score'),  e3_placement:  num('e3_placement'),
          e4_score:  num('e4_score'),  e4_placement:  num('e4_placement'),
          e5_score:  num('e5_score'),  e5_placement:  num('e5_placement'),
          e6_score:  num('e6_score'),  e6_placement:  num('e6_placement'),
          e7_score:  num('e7_score'),  e7_placement:  num('e7_placement'),
          e8_score:  num('e8_score'),  e8_placement:  num('e8_placement'),
          e9_score:  num('e9_score'),  e9_placement:  num('e9_placement'),
          e10_score: num('e10_score'), e10_placement: num('e10_placement'),
          e11_score: num('e11_score'), e11_placement: num('e11_placement'),
          e12_score: num('e12_score'), e12_placement: num('e12_placement'),
          e13_score: num('e13_score'), e13_placement: num('e13_placement'),
          e14_score: num('e14_score'), e14_placement: num('e14_placement'),
          e15_score: num('e15_score'), e15_placement: num('e15_placement'),
          e16_score: num('e16_score'), e16_placement: num('e16_placement'),
        } as TeamRow
      })

    return res.status(200).json({
      teams,
      lastFetched: new Date().toISOString(),
    } as ScoresResponse)

  } catch (err) {
    console.error('scores API error:', err)
    return res.status(500).json({
      teams: [],
      lastFetched: new Date().toISOString(),
      error: 'Internal server error fetching scores.',
    } as ScoresResponse)
  }
}
