import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { ToastProvider } from '@components'
import { HomePage } from './pages/HomePage'
import { ArticleDetailPage } from './pages/ArticleDetailPage'
import { ArticleCreatePage } from './pages/ArticleCreatePage'
import { ArticleEditPage } from './pages/ArticleEditPage'
import { NotFoundPage } from './pages/NotFoundPage'

import './styles/main.css'

function App() {
  const currentYear = new Date().getFullYear()

  return (
    <Router>
      <ToastProvider />
      <div className="appContainer">
        <nav className="navbar">
          <div className="container flexBetween" style={{ height: '4rem' }}>
            <div className="flexRow">
              <Link to="/" className="logo">
                BlogFlow
              </Link>
              <div className="navMenu">
                <Link to="/" className="navLink">
                  Articles
                </Link>
                <Link to="/articles/new" className="navLink">
                  New Article
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <main className="mainContent">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/articles/new" element={<ArticleCreatePage />} />
            <Route path="/articles/:id" element={<ArticleDetailPage />} />
            <Route path="/articles/:id/edit" element={<ArticleEditPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <footer className="footer">
          <div className="container p4">
            <p className="textCenter textGray textSm">
              © {currentYear} BlogFlow. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App
