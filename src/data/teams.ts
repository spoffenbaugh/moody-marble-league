export interface TeamInfo { name: string; color: string; division: string; owner: string; seasons: number; average: string; championships: number }
export interface SeasonResult { season: string; year: number; tournament: string; place: number }

export const teams: TeamInfo[] = [
  { name: 'Accio',               color: '#CA8A04', division: 'South West',     owner: 'Joel', seasons: 1, average: '9.00',  championships: 0 },
  { name: 'Angels',              color: '#DB2777', division: 'Rocky Mountains', owner: 'Joel', seasons: 6, average: '10.00', championships: 1 },
  { name: 'Big Cats',            color: '#C2410C', division: 'Great Plains',    owner: 'Sam',  seasons: 2, average: '16.00', championships: 0 },
  { name: 'Cheapskates',         color: '#0F766E', division: 'Relegated',       owner: 'Joel', seasons: 4, average: '10.50', championships: 0 },
  { name: 'Club Baby Seal',      color: '#0369A1', division: 'South Central',   owner: 'Other',seasons: 1, average: '22.00', championships: 0 },
  { name: 'Deep Sky',            color: '#0284C7', division: 'Great Plains',    owner: 'Jeff', seasons: 6, average: '7.67',  championships: 0 },
  { name: 'Double Truffle',      color: '#92400E', division: 'South West',      owner: 'Sam',  seasons: 3, average: '9.33',  championships: 0 },
  { name: 'Expressos',           color: '#78350F', division: 'New England',     owner: 'Jeff', seasons: 6, average: '6.67',  championships: 0 },
  { name: 'Flower Power',        color: '#BE185D', division: 'Relegated',       owner: 'Jeff', seasons: 1, average: '20.00', championships: 0 },
  { name: 'Fracture',            color: '#1E293B', division: 'Relegated',       owner: 'Jeff', seasons: 1, average: '24.00', championships: 0 },
  { name: 'GotToGo',             color: '#991B1B', division: 'South West',      owner: 'Joel', seasons: 2, average: '15.50', championships: 0 },
  { name: 'Grim Leaper',         color: '#1B7F37', division: 'Rocky Mountains', owner: 'Sam',  seasons: 0, average: '–',     championships: 0 },
  { name: 'HemoGoblins',         color: '#B91C1C', division: 'South Central',   owner: 'Sam',  seasons: 6, average: '5.00',  championships: 3 },
  { name: 'Jawbreakers',         color: '#EAB308', division: 'Pacific Coast',   owner: 'Joel', seasons: 3, average: '14.00', championships: 0 },
  { name: 'Mowers',              color: '#15803D', division: 'Great Lakes',     owner: 'Jeff', seasons: 6, average: '11.33', championships: 0 },
  { name: 'Navigators',          color: '#92400E', division: 'South East',      owner: 'Joel', seasons: 1, average: '26.00', championships: 0 },
  { name: 'Orcas',               color: '#1E3A8A', division: 'South East',      owner: 'Other',seasons: 6, average: '16.00', championships: 0 },
  { name: 'Oysterium',           color: '#4D7C0F', division: 'Relegated',       owner: 'Sam',  seasons: 2, average: '13.00', championships: 0 },
  { name: 'Pengys',              color: '#111827', division: 'Great Plains',    owner: 'Sam',  seasons: 6, average: '7.67',  championships: 0 },
  { name: 'Peppermint Barks',    color: '#DC2626', division: 'New England',     owner: 'Jeff', seasons: 1, average: '20.00', championships: 0 },
  { name: 'Purps',               color: '#7E22CE', division: 'Great Lakes',     owner: 'Sam',  seasons: 6, average: '15.33', championships: 0 },
  { name: "Sam's Senior Sitizens",color: '#475569', division: 'Pacific Coast',   owner: 'Sam',  seasons: 6, average: '10.33', championships: 0 },
  { name: 'Sauce Boss',          color: '#DC2626', division: 'Great Lakes',     owner: 'Jeff', seasons: 1, average: '8.00',  championships: 0 },
  { name: 'Sin',                 color: '#0f0f0f', division: 'South Central',   owner: 'Joel', seasons: 6, average: '7.17',  championships: 1 },
  { name: 'Sorbetbes',           color: '#EA580C', division: 'Rocky Mountains', owner: 'Jeff', seasons: 6, average: '9.50',  championships: 1 },
  { name: 'Spartans',            color: '#B45309', division: 'New England',     owner: 'Sam',  seasons: 1, average: '28.00', championships: 0 },
  { name: 'Specter',             color: '#166534', division: 'Relegated',       owner: 'Sam',  seasons: 1, average: '18.00', championships: 0 },
  { name: 'Tankers',             color: '#16A34A', division: 'Pacific Coast',   owner: 'Joel', seasons: 1, average: '6.00',  championships: 0 },
  { name: 'Teal Team Six',       color: '#0F766E', division: 'Rocky Mountains', owner: 'Sam',  seasons: 3, average: '10.67', championships: 0 },
  { name: 'Tinsel Tango',        color: '#1D4ED8', division: 'South West',      owner: 'Jeff', seasons: 1, average: '25.00', championships: 0 },
  { name: 'Trinitarians',        color: '#D97706', division: 'New England',     owner: 'Joel', seasons: 6, average: '7.67',  championships: 0 },
  { name: 'Turquoise Tempest',   color: '#0F766E', division: 'South Central',   owner: 'Jeff', seasons: 1, average: '31.00', championships: 0 },
  { name: 'Twisters',            color: '#B45309', division: 'Pacific Coast',   owner: 'Jeff', seasons: 2, average: '14.50', championships: 0 },
  { name: 'Vanilla Thunder',     color: '#CA8A04', division: 'Great Lakes',     owner: 'Joel', seasons: 6, average: '12.67', championships: 0 },
  { name: 'Yak Attack',          color: '#166534', division: 'South East',      owner: 'Sam',  seasons: 6, average: '9.67',  championships: 0 },
  { name: 'Yellow Fever',        color: '#CA8A04', division: 'South East',      owner: 'Jeff', seasons: 6, average: '15.83', championships: 0 },
  { name: 'Zoomies',             color: '#2563EB', division: 'Great Plains',    owner: 'Joel', seasons: 1, average: '32.00', championships: 0 },
]

export const teamSeasonResults: Record<string, SeasonResult[]> = {
  HemoGoblins: [
    { season: 'S1', year: 2016, tournament: 'MML 1: Baldwin Invitational', place: 1 },
    { season: 'S2', year: 2017, tournament: 'MML 2: Colorado Classic',     place: 1 },
    { season: 'S3', year: 2018, tournament: 'MML 3: Michigan Games',       place: 6 },
    { season: 'S4', year: 2021, tournament: 'MML 4: New Age MML',          place: 1 },
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',               place: 17 },
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open',            place: 4 },
  ],
  Trinitarians: [
    { season: 'S1', year: 2016, tournament: 'MML 1: Baldwin Invitational', place: 8 },
    { season: 'S2', year: 2017, tournament: 'MML 2: Colorado Classic',     place: 9 },
    { season: 'S3', year: 2018, tournament: 'MML 3: Michigan Games',       place: 4 },
    { season: 'S4', year: 2021, tournament: 'MML 4: New Age MML',          place: 17 },
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',               place: 3 },
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open',            place: 5 },
  ],
  Tankers: [
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open', place: 6 },
  ],
  'Deep Sky': [
    { season: 'S1', year: 2016, tournament: 'MML 1: Baldwin Invitational', place: 9 },
    { season: 'S2', year: 2017, tournament: 'MML 2: Colorado Classic',     place: 7 },
    { season: 'S3', year: 2018, tournament: 'MML 3: Michigan Games',       place: 5 },
    { season: 'S4', year: 2021, tournament: 'MML 4: New Age MML',          place: 6 },
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',               place: 9 },
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open',            place: 10 },
  ],
  Pengys: [
    { season: 'S1', year: 2016, tournament: 'MML 1: Baldwin Invitational', place: 5 },
    { season: 'S2', year: 2017, tournament: 'MML 2: Colorado Classic',     place: 5 },
    { season: 'S3', year: 2018, tournament: 'MML 3: Michigan Games',       place: 13 },
    { season: 'S4', year: 2021, tournament: 'MML 4: New Age MML',          place: 10 },
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',               place: 2 },
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open',            place: 11 },
  ],
  'Sauce Boss': [
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open', place: 8 },
  ],
  Sin: [
    { season: 'S1', year: 2016, tournament: 'MML 1: Baldwin Invitational', place: 7 },
    { season: 'S2', year: 2017, tournament: 'MML 2: Colorado Classic',     place: 11 },
    { season: 'S3', year: 2018, tournament: 'MML 3: Michigan Games',       place: 1 },
    { season: 'S4', year: 2021, tournament: 'MML 4: New Age MML',          place: 2 },
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',               place: 8 },
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open',            place: 14 },
  ],
  Sorbetbes: [
    { season: 'S1', year: 2016, tournament: 'MML 1: Baldwin Invitational', place: 4 },
    { season: 'S2', year: 2017, tournament: 'MML 2: Colorado Classic',     place: 12 },
    { season: 'S3', year: 2018, tournament: 'MML 3: Michigan Games',       place: 14 },
    { season: 'S4', year: 2021, tournament: 'MML 4: New Age MML',          place: 8 },
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',               place: 18 },
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open',            place: 1 },
  ],
  Accio: [
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open', place: 9 },
  ],
  Expressos: [
    { season: 'S1', year: 2016, tournament: 'MML 1: Baldwin Invitational', place: 10 },
    { season: 'S2', year: 2017, tournament: 'MML 2: Colorado Classic',     place: 10 },
    { season: 'S3', year: 2018, tournament: 'MML 3: Michigan Games',       place: 9 },
    { season: 'S4', year: 2021, tournament: 'MML 4: New Age MML',          place: 3 },
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',               place: 5 },
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open',            place: 3 },
  ],
  Mowers: [
    { season: 'S1', year: 2016, tournament: 'MML 1: Baldwin Invitational', place: 2 },
    { season: 'S2', year: 2017, tournament: 'MML 2: Colorado Classic',     place: 15 },
    { season: 'S3', year: 2018, tournament: 'MML 3: Michigan Games',       place: 2 },
    { season: 'S4', year: 2021, tournament: 'MML 4: New Age MML',          place: 19 },
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',               place: 14 },
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open',            place: 16 },
  ],
  'Yak Attack': [
    { season: 'S1', year: 2016, tournament: 'MML 1: Baldwin Invitational', place: 3 },
    { season: 'S2', year: 2017, tournament: 'MML 2: Colorado Classic',     place: 3 },
    { season: 'S3', year: 2018, tournament: 'MML 3: Michigan Games',       place: 11 },
    { season: 'S4', year: 2021, tournament: 'MML 4: New Age MML',          place: 11 },
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',               place: 23 },
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open',            place: 7 },
  ],
  Angels: [
    { season: 'S1', year: 2016, tournament: 'MML 1: Baldwin Invitational', place: 6 },
    { season: 'S2', year: 2017, tournament: 'MML 2: Colorado Classic',     place: 2 },
    { season: 'S3', year: 2018, tournament: 'MML 3: Michigan Games',       place: 8 },
    { season: 'S4', year: 2021, tournament: 'MML 4: New Age MML',          place: 16 },
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',               place: 1 },
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open',            place: 27 },
  ],
  'Double Truffle': [
    { season: 'S4', year: 2021, tournament: 'MML 4: New Age MML', place: 5 },
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',      place: 4 },
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open',   place: 19 },
  ],
  'Teal Team Six': [
    { season: 'S4', year: 2021, tournament: 'MML 4: New Age MML', place: 15 },
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',      place: 15 },
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open',   place: 2 },
  ],
  "Sam's Senior Sitizens": [
    { season: 'S1', year: 2016, tournament: 'MML 1: Baldwin Invitational', place: 15 },
    { season: 'S2', year: 2017, tournament: 'MML 2: Colorado Classic',     place: 6 },
    { season: 'S3', year: 2018, tournament: 'MML 3: Michigan Games',       place: 10 },
    { season: 'S4', year: 2021, tournament: 'MML 4: New Age MML',          place: 12 },
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',               place: 7 },
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open',            place: 12 },
  ],
  Jawbreakers: [
    { season: 'S4', year: 2021, tournament: 'MML 4: New Age MML', place: 7 },
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',      place: 6 },
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open',   place: 29 },
  ],
  Oysterium: [
    { season: 'S4', year: 2021, tournament: 'MML 4: New Age MML', place: 13 },
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',      place: 13 },
  ],
  'Vanilla Thunder': [
    { season: 'S1', year: 2016, tournament: 'MML 1: Baldwin Invitational', place: 12 },
    { season: 'S2', year: 2017, tournament: 'MML 2: Colorado Classic',     place: 8 },
    { season: 'S3', year: 2018, tournament: 'MML 3: Michigan Games',       place: 7 },
    { season: 'S4', year: 2021, tournament: 'MML 4: New Age MML',          place: 4 },
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',               place: 21 },
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open',            place: 24 },
  ],
  Orcas: [
    { season: 'S1', year: 2016, tournament: 'MML 1: Baldwin Invitational', place: 11 },
    { season: 'S2', year: 2017, tournament: 'MML 2: Colorado Classic',     place: 13 },
    { season: 'S3', year: 2018, tournament: 'MML 3: Michigan Games',       place: 12 },
    { season: 'S4', year: 2021, tournament: 'MML 4: New Age MML',          place: 18 },
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',               place: 19 },
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open',            place: 23 },
  ],
  Twisters: [
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',    place: 12 },
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open', place: 17 },
  ],
  Purps: [
    { season: 'S1', year: 2016, tournament: 'MML 1: Baldwin Invitational', place: 13 },
    { season: 'S2', year: 2017, tournament: 'MML 2: Colorado Classic',     place: 4 },
    { season: 'S3', year: 2018, tournament: 'MML 3: Michigan Games',       place: 15 },
    { season: 'S4', year: 2021, tournament: 'MML 4: New Age MML',          place: 20 },
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',               place: 10 },
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open',            place: 30 },
  ],
  GotToGo: [
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',    place: 16 },
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open', place: 15 },
  ],
  'Big Cats': [
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',    place: 11 },
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open', place: 21 },
  ],
  'Yellow Fever': [
    { season: 'S1', year: 2016, tournament: 'MML 1: Baldwin Invitational', place: 16 },
    { season: 'S2', year: 2017, tournament: 'MML 2: Colorado Classic',     place: 14 },
    { season: 'S3', year: 2018, tournament: 'MML 3: Michigan Games',       place: 16 },
    { season: 'S4', year: 2021, tournament: 'MML 4: New Age MML',          place: 14 },
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3',               place: 22 },
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open',            place: 13 },
  ],
  Specter: [
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open', place: 18 },
  ],
  'Flower Power': [
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3', place: 20 },
  ],
  'Peppermint Barks': [
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open', place: 20 },
  ],
  'Club Baby Seal': [
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open', place: 22 },
  ],
  Fracture: [
    { season: 'S5', year: 2023, tournament: 'MML 5: Mach 3', place: 24 },
  ],
  'Tinsel Tango': [
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open', place: 25 },
  ],
  Navigators: [
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open', place: 26 },
  ],
  Spartans: [
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open', place: 28 },
  ],
  'Turquoise Tempest': [
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open', place: 31 },
  ],
  Zoomies: [
    { season: 'S6', year: 2025, tournament: 'MML 6: Iowa Open', place: 32 },
  ],
  Cheapskates: [
    { season: 'S1', year: 2016, tournament: 'MML 1: Baldwin Invitational', place: 14 },
    { season: 'S2', year: 2017, tournament: 'MML 2: Colorado Classic',     place: 16 },
    { season: 'S3', year: 2018, tournament: 'MML 3: Michigan Games',       place: 3 },
    { season: 'S4', year: 2021, tournament: 'MML 4: New Age MML',          place: 9 },
  ],
}

export const DIVISION_ORDER = [
  'Pacific Coast', 'Rocky Mountains', 'South Central', 'South East',
  'South West', 'Great Plains', 'Great Lakes', 'New England', 'Relegated',
]

const averageOf = (t: TeamInfo) => parseFloat(t.average) || Infinity

/** Every team, best average finish first. A team that hasn't raced yet goes last. */
export const allTime = [...teams].sort((a, b) => (averageOf(a) === averageOf(b) ? 0 : averageOf(a) - averageOf(b)) || b.seasons - a.seasons || a.name.localeCompare(b.name))

export function ordinal(n: number) {
  const tens = n % 100
  const suffix = tens > 10 && tens < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'
  return `${n}${suffix}`
}
