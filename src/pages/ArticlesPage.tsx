import { Link, useParams } from 'react-router-dom'
import { NotFound, PageHero, PageTitle, TeamLink } from '../components/page'
import { articles, type Article } from '../data/articles'
import { teamLogo } from '../teamLogos'

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link to={`/articles/${article.slug}`} className="card article-card">
      <img src={teamLogo(article.heroTeam)} alt="" loading="lazy" />
      <p className="eyebrow">{article.tag}</p>
      <h3>{article.title}</h3>
      <p>{article.summary}</p>
    </Link>
  )
}

export function ArticlesPage() {
  return (
    <main>
      <PageTitle title="Articles" />
      <PageHero eyebrow="Stories" title="Articles">
        <p className="deck">Rivalries, franchise histories, and the stories that shaped the Moody Marble League.</p>
      </PageHero>
      <div className="wrap section">
        <div className="cards">{articles.map(a => <ArticleCard key={a.slug} article={a} />)}</div>
      </div>
    </main>
  )
}

export function ArticlePage() {
  const { slug } = useParams()
  const article = articles.find(a => a.slug === slug)
  if (!article) return <NotFound what="Article" to="/articles" label="All articles" />
  const [lead, ...rest] = article.content
  return (
    <main>
      <PageTitle title={article.title} />
      <PageHero eyebrow={article.category} title={article.title} back={{ to: '/articles', label: 'All articles' }} logo={teamLogo(article.heroTeam, true)}>
        <p className="deck">{article.summary}</p>
      </PageHero>
      <article className="prose">
        <p className="lead">{lead}</p>
        {rest.slice(0, 1).map(p => <p key={p}>{p}</p>)}
        <blockquote>{article.pullQuote}</blockquote>
        {rest.slice(1).map(p => <p key={p}>{p}</p>)}
        <div className="article-teams">
          <h2>In this story</h2>
          {[article.heroTeam, ...(article.secondaryTeams ?? [])].map(name => <TeamLink key={name} name={name} />)}
        </div>
      </article>
    </main>
  )
}
