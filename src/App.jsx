import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import IntroAnimation from './components/IntroAnimation'
import ScrollProgress from './components/ScrollProgress'
import Home from './sections/Home'
import AboutPage from './pages/AboutPage'
import SolutionsPage from './pages/SolutionsPage'
import SolutionDetailPage from './pages/SolutionDetailPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'

function RouteAnnouncer() {
  const location = useLocation()
  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1))
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 90)
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [location.pathname, location.hash])
  return null
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('infotak-theme') || 'dark' } catch { return 'dark' }
  })
  const [showIntro, setShowIntro] = useState(false)
  const location = useLocation()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('infotak-theme', theme) } catch { /* storage may be unavailable */ }
  }, [theme])

  useEffect(() => {
    try {
      if (!sessionStorage.getItem('infotak-intro-seen')) setShowIntro(true)
    } catch { /* intro remains optional if storage is unavailable */ }
  }, [])

  const finishIntro = useCallback(() => {
    try { sessionStorage.setItem('infotak-intro-seen', '1') } catch { /* no-op */ }
    setShowIntro(false)
  }, [])
  const replayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setShowIntro(true)
  }, [])

  return <div className="app-shell">
    <ScrollProgress />
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <Navbar theme={theme} onThemeToggle={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} onReplayIntro={replayIntro} />
    <RouteAnnouncer />
    <AnimatePresence mode="wait"><motion.div id="main-content" key={location.pathname} className="route-content" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -7 }} transition={{ duration: 0.24 }}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/solutions/:slug" element={<SolutionDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </motion.div></AnimatePresence>
    <Footer onReplayIntro={replayIntro} />
    {showIntro && <IntroAnimation onComplete={finishIntro} />}
  </div>
}