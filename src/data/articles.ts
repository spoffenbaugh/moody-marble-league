export interface Article {
  slug: string
  title: string
  category: string
  tag: string
  heroTeam: string
  secondaryTeams?: string[]
  summary: string
  pullQuote: string
  content: string[]
}

export const articles: Article[] = [
  {
    slug: 'yellow-fever-long-road-back',
    title: 'Yellow Fever, Rock Bottom, and the Long Road Back',
    category: 'MML Deep Dive',
    tag: 'Historical Worst to First?',
    heroTeam: 'Yellow Fever',
    summary: 'From the Honeysuckles era to a 2025 finals berth, Yellow Fever may be the league\'s most fascinating rebuild.',
    pullQuote: '95 aggregate across six seasons. The math is unforgiving. The team keeps showing up anyway.',
    content: [
      'They started life as the Honeysuckles. Or the Sucklers, depending on which early bracket you read. They finished last in Season 1 with 50 points. They finished 14th in Season 2 and 16th in Season 3.',
      'The name changed to Yellow Fever sometime before the New Age era. The results, mostly, did not. Across six seasons, Yellow Fever have the second-worst average placement of any team to compete in all six tournaments: 15.83, ahead of only the Orcas. An aggregate of 95.',
      'But here is what the numbers do not tell you: Yellow Fever had their best season ever in 2025. A 13th-place finish in the Iowa Open finals round meant competing against 15 of the league\'s best teams and outscoring Sin, GotToGo, and Mowers.',
      'The arc from Honeysuckles dead last in 2016 to a competitive finals berth in 2025 is nine years of stubbornness, reinvention, and refusal to quit.',
    ],
  },
  {
    slug: 'orcas-peoples-team',
    title: 'Everyone Loves the Orcas. The Orcas Do Not Care.',
    category: 'MML Culture',
    tag: 'The People\'s Team',
    heroTeam: 'Orcas',
    summary: 'Beloved, chaotic, and somehow always compelling, the Orcas prove the MML is not just about winning.',
    pullQuote: 'Nobody cheers louder when the Orcas score a point. Nobody is less surprised when they do not.',
    content: [
      'There is a type of team that exists in every sport. They do not win often. Their stats do not hold up. Every season, logic says they should be competitive, and every season, something goes gloriously wrong. The MML has the Orcas.',
      'Six seasons. An average placement of 16.00. An aggregate score of 96 across all tournaments.',
      'And yet, the Orcas have the best nickname energy in the league. They show up every season. They compete hard. In Season 1 they finished 11th, which was legitimately respectable.',
      'The Orcas are proof that the MML is not just about winning. Some teams carry a room. Some teams make people lean forward even when the result is already obvious.',
    ],
  },
  {
    slug: 'trinitarians-curse',
    title: 'The Trinitarians Curse',
    category: 'MML Analysis',
    tag: 'The Perennial Bridesmaid Problem',
    heroTeam: 'Trinitarians',
    summary: 'Six seasons of elite consistency, repeated near-misses, and the most tortured fanbase in the sport.',
    pullQuote: 'They are the most consistent team this league has ever produced. They are also its greatest what-if.',
    content: [
      'The numbers are almost cruel. Trinitarians have competed in all six MML seasons. Their average placement is 7.67, among the best in league history.',
      'Season 1: 8th. Season 2: 9th. Season 3: 4th. Season 4: 17th. Season 5: 3rd. Season 6: 5th in the finals, watching Sorbetbes hoist the trophy.',
      'What makes it stranger is how they lose. Season 4 aside, not in collapses. Not in shocking eliminations. They simply finish near the top in competitions where they were always competitive and never quite first.',
      'The MML\'s most reliable team is still waiting for the one result that would define a dynasty rather than haunt it.',
    ],
  },
  {
    slug: 'angels-deep-sky-hemogoblins-rivalry',
    title: 'Angels, Deep Sky, and HemoGoblins at War',
    category: 'MML Feature',
    tag: 'All-Time Rivalry Series',
    heroTeam: 'HemoGoblins',
    secondaryTeams: ['Angels', 'Deep Sky'],
    summary: 'The league\'s defining rivalry has never needed two teams. It has always needed three.',
    pullQuote: 'Deep Sky has never beaten HemoGoblins when it mattered. Angels finally did in 2023. That changes everything.',
    content: [
      'Most rivalries are between two teams. The MML\'s defining rivalry has always needed three. Angels, Deep Sky, and HemoGoblins have spent six seasons pushing each other, chasing each other, and occasionally breaking each other\'s hearts.',
      'HemoGoblins established dominance first. Angels were the perennial challengers. Deep Sky sat in the shadows, placing consistently until a 5th-place finish in Season 3 signaled they were ready to move up.',
      'The 2023 Mach 3 tournament was the pivot point. HemoGoblins stumbled to 17th overall. Angels seized the moment and claimed the championship that had eluded them for seven years.',
      'Season 6\'s Iowa Open rewrote it again: HemoGoblins 4th, Angels 27th, Deep Sky 10th. Three teams, six seasons, never the same result twice.',
    ],
  },
  {
    slug: 'hemogoblins-legacy',
    title: 'The HemoGoblins Legacy',
    category: 'MML Historical Review',
    tag: 'Seasons 1–4',
    heroTeam: 'HemoGoblins',
    summary: 'Three titles, one shadow, and a dynasty that still defines every future MML contender.',
    pullQuote: 'They were seeded 12th. Nobody saw it coming. Nobody.',
    content: [
      'When the Baldwin Invitational tipped off in 2016, nobody had HemoGoblins penciled in as the team to beat. They were seeded 12th, buried in the West Division, and facing an Angels squad that had looked dominant all week.',
      'They won anyway, posting 92 points, the highest individual score of the season, and walked away with the first championship in MML history.',
      'They came back in 2017 for the Colorado Classic and did it again. Back-to-back. A dynasty was forming.',
      'Three championships across Seasons 1, 2, and 4. An average placement of 5.00 across all six seasons, the best in league history.',
    ],
  },
  {
    slug: 'broncos-to-sorbetbes',
    title: 'From Broncos to Sorbetbes',
    category: 'MML Legacy Series',
    tag: 'Longest Road to a Championship',
    heroTeam: 'Sorbetbes',
    summary: 'Nine years, six seasons, a name change, and finally a championship that rewrote their history.',
    pullQuote: 'The longest road to a championship in MML history ended not with a comeback, but with a statement.',
    content: [
      'They competed in the very first tournament. They finished 4th. They waited nine years. Then they won.',
      'In the summer of 2016, a team called the Broncos showed up to the Baldwin Invitational and immediately made their presence known. They finished 4th overall, just five points behind the champions.',
      'What followed was one of the more quietly painful arcs in league history. The Colorado Classic brought a 12th-place finish. The Michigan Games dropped them to 14th.',
      'The Iowa Open changed everything. Sorbetbes entered 2025 as a team with history but no crown, then posted 55 points in the finals, the highest finals score in the field.',
      'The Broncos who showed up fourth in 2016 became the Sorbetbes who stood first in 2025.',
    ],
  },
]
