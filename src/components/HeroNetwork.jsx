import { motion, useReducedMotion } from 'framer-motion'
import { solutions } from '../data/solutions'
import { iconFor } from './icons'

const positions = [
  { x: '50%', y: '6%' }, { x: '82%', y: '20%' }, { x: '91%', y: '66%' },
  { x: '70%', y: '91%' }, { x: '30%', y: '91%' }, { x: '9%', y: '66%' }, { x: '18%', y: '20%' },
]
export default function HeroNetwork() {
  const reduceMotion = useReducedMotion()
  return <div className="hero-visual" aria-label="Illustration of seven connected technology solutions">
    <div className="hero-visual-top"><span><i className="status-dot" /> CONNECTED ECOSYSTEM</span><span>01 — 07</span></div>
    <svg className="hero-lines" viewBox="0 0 600 500" aria-hidden="true"><defs><linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8e82d8" /><stop offset="1" stopColor="#7bd4b2" /></linearGradient></defs>{positions.map((p, i) => <line key={i} x1="300" y1="250" x2={parseFloat(p.x) / 100 * 600} y2={parseFloat(p.y) / 100 * 500} stroke="url(#lineGradient)" strokeOpacity=".36" strokeWidth="1.2" strokeDasharray="4 8" />)}<circle cx="300" cy="250" r="150" fill="none" stroke="#8e82d8" strokeOpacity=".12" strokeDasharray="2 8" /></svg>
    <motion.div className="hero-core" animate={reduceMotion ? {} : { boxShadow: ['0 0 34px #8e82d822', '0 0 65px #7bd4b233', '0 0 34px #8e82d822'] }} transition={{ duration: 4, repeat: Infinity }}><img src="https://www.infotaksolutions.com/infotak-silutions-chennai-logo.png" alt="" onError={(event) => { event.currentTarget.style.display = 'none' }} /><span>InfoTak</span><small>CONNECTED BY DESIGN</small></motion.div>
    {solutions.map((item, index) => { const Icon = iconFor(item.icon); const p = positions[index]; return <motion.div key={item.slug} className="hero-node" style={{ left: p.x, top: p.y, '--node-accent': item.accent }} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1, y: reduceMotion ? 0 : [0, index % 2 ? 5 : -5, 0] }} transition={{ delay: 0.25 + index * 0.09, duration: 3.8, repeat: reduceMotion ? 0 : Infinity, repeatType: 'reverse' }}><span><Icon size={17} /></span><small>{item.name}</small></motion.div> })}
    <div className="hero-visual-caption"><span>SOFTWARE</span><b /> <span>HARDWARE</span><b /> <span>PEOPLE</span></div>
  </div>
}