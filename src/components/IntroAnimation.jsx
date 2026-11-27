import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import Brand from './Brand'

export default function IntroAnimation({ onComplete }) {
  const reduceMotion = useReducedMotion()
  useEffect(() => {
    if (reduceMotion) {
      const id = window.setTimeout(onComplete, 500)
      return () => window.clearTimeout(id)
    }
    const id = window.setTimeout(onComplete, 3100)
    return () => window.clearTimeout(id)
  }, [onComplete, reduceMotion])

  return (
    <AnimatePresence>
      <motion.div className="intro-screen" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.65, ease: 'easeInOut' } }}>
        <div className="intro-grid-lines" />
        <div className="intro-orbit intro-orbit-one" /><div className="intro-orbit intro-orbit-two" />
        <div className="intro-particles" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ '--i': i }} />)}</div>
        <motion.div className="intro-content" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0.2 : 0.85, ease: [0.2, 0.8, 0.2, 1] }}>
          <motion.div className="intro-spark" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.25, duration: 0.65 }}><Sparkles size={16} /></motion.div>
          <Brand />
          <motion.div className="intro-rule" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.7, duration: 0.65 }} />
          <motion.p initial={{ opacity: 0, letterSpacing: '0.35em' }} animate={{ opacity: 1, letterSpacing: '0.22em' }} transition={{ delay: 1.05, duration: 0.7 }}>BUILDING TOMORROW’S TECH TODAY</motion.p>
        </motion.div>
        <button type="button" className="intro-skip" onClick={onComplete}>Skip intro <ArrowRight size={15} /></button>
        <div className="intro-bottom-note">TECHNOLOGY THAT CONNECTS <span>•</span> INNOVATION THAT TRANSFORMS</div>
      </motion.div>
    </AnimatePresence>
  )
}