import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { NotFound } from './components/page'
import { ArticlePage, ArticlesPage } from './pages/ArticlesPage'
import { SeasonPage, TimelinePage } from './pages/HistoryPage'
import HomePage from './pages/HomePage'
import ScoresPage from './pages/ScoresPage'
import { TeamPage, TeamsPage } from './pages/TeamsPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/teams" element={<TeamsPage />} />
          <Route path="/teams/:slug" element={<TeamPage />} />
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/articles/:slug" element={<ArticlePage />} />
          <Route path="/history" element={<TimelinePage />} />
          <Route path="/history/:id" element={<SeasonPage />} />
          <Route path="/scores" element={<ScoresPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
