const FILES: Record<string, string> = {
  HemoGoblins: 'hemo-goblins',
  GotToGo: 'gottogo',
  SSS: 'sams-senior-sitizens',
}

const LOGOS = new Set([
  'accio', 'angels', 'big-cats', 'club-baby-seal', 'deep-sky', 'double-truffle', 'expressos', 'gottogo',
  'hemo-goblins', 'jawbreakers', 'mowers', 'navigators', 'orcas', 'pengys', 'peppermint-barks', 'peregrine',
  'purps', 'sams-senior-sitizens', 'sauce-boss', 'sin', 'sorbetbes', 'spartans', 'specter', 'tankers', 'tinsel-tango', 'trinitarians',
  'turquoise-tempest', 'twisters', 'vanilla-thunder', 'yak-attack', 'yellow-fever', 'zoomies',
])

/** Small team logo (160px) by name. A new team shows the league logo until its file is added to public/images/small and listed here. */
export function teamLogo(name: string): string {
  const file = FILES[name] ?? name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return LOGOS.has(file) ? `/images/small/${file}.webp` : '/images/small/mml-logo.webp'
}
