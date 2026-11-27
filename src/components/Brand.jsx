import { useState } from 'react'
import { CircuitBoard } from 'lucide-react'
import { company } from '../data/solutions'

export default function Brand({ compact = false, light = false }) {
  const [imageFailed, setImageFailed] = useState(false)
  return (
    <span className={`brand-lockup ${compact ? 'brand-compact' : ''} ${light ? 'brand-light' : ''}`}>
      {imageFailed ? (
        <span className="brand-fallback" aria-hidden="true"><CircuitBoard size={25} /></span>
      ) : (
        <img className="brand-symbol" src={company.logo} alt="" onError={() => setImageFailed(true)} />
      )}
      <span className="brand-wordmark"><strong>InfoTak</strong><small>Solutions</small></span>
    </span>
  )
}