const FILES: Record<string, string> = {
  HemoGoblins: 'hemo-goblins',
  GotToGo: 'gottogo',
  SSS: 'sams-senior-sitizens',
}

const LOGOS = new Set([
  'accio', 'angels', 'big-cats', 'club-baby-seal', 'deep-sky', 'double-truffle', 'expressos', 'fracture', 'gottogo',
  'hemo-goblins', 'jawbreakers', 'mowers', 'navigators', 'orcas', 'pengys', 'peppermint-barks',
  'purps', 'sams-senior-sitizens', 'sauce-boss', 'sin', 'sorbetbes', 'spartans', 'specter', 'tankers', 'teal-team-six', 'the-grim-leapers', 'tinsel-tango', 'trinitarians',
  'turquoise-tempest', 'twisters', 'vanilla-thunder', 'yak-attack', 'yellow-fever', 'zoomies',
])

/** Lowercase name with dashes, used in web addresses. */
export function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

/** Address of a team's page. The live sheet calls Sam's Senior Sitizens "SSS". */
export function teamPath(name: string) {
  return `/teams/${name === 'SSS' ? 'sam-s-senior-sitizens' : slugify(name)}`
}

/**
 * Team logo by name: 160px, or 480px when large. A new team shows the league logo
 * until its file is in public/images/small and public/images/large and listed here.
 */
export function teamLogo(name: string, large = false): string {
  const file = FILES[name] ?? slugify(name.replace(/'/g, ''))
  return `/images/${large ? 'large' : 'small'}/${LOGOS.has(file) ? file : 'mml-logo'}.webp`
}
