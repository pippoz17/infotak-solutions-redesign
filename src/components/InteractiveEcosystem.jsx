import { useState } from 'react'
import { ArrowUpRight, Orbit } from 'lucide-react'
import { Link } from 'react-router-dom'
import { solutions } from '../data/solutions'
import { iconFor } from './icons'

const nodePositions = [
  { left: '50%', top: '4%' }, { left: '82%', top: '19%' }, { left: '91%', top: '65%' },
  { left: '70%', top: '92%' }, { left: '30%', top: '92%' }, { left: '9%', top: '65%' }, { left: '18%', top: '19%' },
]
export default function InteractiveEcosystem() {
  const [active, setActive] = useState(0)
  const selected = solutions[active]
  return <div className="ecosystem-layout">
    <div className="ecosystem-map">
      <div className="ecosystem-ring ring-a" /><div className="ecosystem-ring ring-b" /><div className="ecosystem-ring ring-c" />
      <svg viewBox="0 0 600 500" className="ecosystem-connectors" aria-hidden="true">{nodePositions.map((p, i) => <line key={i} x1="300" y1="250" x2={parseFloat(p.left) / 100 * 600} y2={parseFloat(p.top) / 100 * 500} className={active === i ? 'line-active' : ''} />)}</svg>
      <div className="ecosystem-hub"><Orbit size={28} /><span>InfoTak</span><small>CORE</small></div>
      {solutions.map((item, index) => { const Icon = iconFor(item.icon); return <button key={item.slug} type="button" className={`ecosystem-node ${active === index ? 'selected' : ''}`} style={{ ...nodePositions[index], '--node-accent': item.accent }} onClick={() => setActive(index)} aria-pressed={active === index}><Icon size={19} /><span>{item.name}</span></button> })}
      <div className="ecosystem-map-label">SELECT A NODE TO EXPLORE</div>
    </div>
    <div className="ecosystem-detail" aria-live="polite">
      <span className="eyebrow">{selected.number} / SEVEN SOLUTION AREAS</span>
      <div className="ecosystem-detail-icon" style={{ '--node-accent': selected.accent }}>{(() => { const Icon = iconFor(selected.icon); return <Icon size={26} /> })()}</div>
      <h3>{selected.name}</h3>
      <p>{selected.short}</p>
      <div className="ecosystem-progress"><span style={{ width: `${(active + 1) / 7 * 100}%` }} /></div>
      <Link to={`/solutions/${selected.slug}`} className="text-link">Explore this solution <ArrowUpRight size={16} /></Link>
      <div className="ecosystem-switcher"><button type="button" onClick={() => setActive((active + 6) % 7)} aria-label="Previous solution">←</button><span>{String(active + 1).padStart(2, '0')} <i>/ 07</i></span><button type="button" onClick={() => setActive((active + 1) % 7)} aria-label="Next solution">→</button></div>
    </div>
  </div>
}