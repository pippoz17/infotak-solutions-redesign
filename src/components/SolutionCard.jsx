import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { iconFor } from './icons'

export default function SolutionCard({ item, index = 0 }) {
  const Icon = iconFor(item.icon)
  return <article className={`solution-card solution-card-${index + 1}`} style={{ '--solution-accent': item.accent }}>
    <div className="solution-card-top"><span className="solution-number">{item.number} / 07</span><span className="solution-icon"><Icon size={21} /></span></div>
    <div className="solution-card-content"><h3>{item.name}</h3><p>{item.short}</p><Link to={`/solutions/${item.slug}`} className="solution-card-link" aria-label={`Explore ${item.name}`}>Explore solution <ArrowUpRight size={16} /></Link></div>
    <div className="solution-card-orbit" aria-hidden="true" />
  </article>
}