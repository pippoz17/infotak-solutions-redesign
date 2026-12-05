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
  const [showIntro, setShowIntro] = useState(false)
  const location = useLocation()

  useEffect(() => {
    document.documentElement.dataset.theme = 'dark'
    document.documentElement.style.colorScheme = 'dark'
  }, [])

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
    <Navbar onReplayIntro={replayIntro} />
    <RouteAnnouncer />
    <AnimatePresence mode="wait"><motion.div key={`curtain-${location.pathname}`} className="route-transition-curtain" aria-hidden="true" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.48, ease: [0.76, 0, 0.24, 1] }} /> </AnimatePresence>
    <AnimatePresence mode="wait"><motion.div id="main-content" key={location.pathname} className="route-content" initial={{ opacity: 0, scale: 0.985, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.99, y: -8 }} transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}>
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