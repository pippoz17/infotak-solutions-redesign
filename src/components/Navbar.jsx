import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import Brand from './Brand'
import { solutions } from '../data/solutions'
import { iconFor } from './icons'

const links = [
  { label: 'About', to: '/#about' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Industries', to: '/#industries' },
  { label: 'Our process', to: '/#process' },
]

export default function Navbar({ onReplayIntro }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [scrolled, setScrolled] = useState(typeof window !== 'undefined' && window.scrollY > 24)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])

  const closeMenus = () => { setMenuOpen(false); setMegaOpen(false) }
  useEffect(() => {
    const onKeyDown = (event) => { if (event.key === 'Escape') closeMenus() }
    window.addEventListener('keydown', onKeyDown)
    document.body.classList.toggle('nav-menu-open', menuOpen)
    return () => { window.removeEventListener('keydown', onKeyDown); document.body.classList.remove('nav-menu-open') }
  }, [menuOpen])
  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-shell">
        <Link to="/" className="brand-home" aria-label="InfoTak Solutions home" onClick={closeMenus}><Brand /></Link>
        <nav className={`desktop-nav ${menuOpen ? 'mobile-open' : ''}`} aria-label="Main navigation">
          <NavLink to="/" end onClick={closeMenus}>Home</NavLink>
          {links.filter((item) => item.label !== 'Solutions').map((item) => <Link key={item.label} to={item.to} onClick={closeMenus}>{item.label}</Link>)}
          <div className="nav-mega-wrap">
            <button type="button" className={`nav-mega-trigger ${megaOpen ? 'active' : ''}`} onClick={() => setMegaOpen((value) => !value)} aria-expanded={megaOpen}>
              Solutions <ChevronDown size={14} />
            </button>
            {megaOpen && <div className="mega-menu">
              <div className="mega-intro"><span className="eyebrow">THE INFOTAK ECOSYSTEM</span><h3>Technology that works better together.</h3><p>Explore the seven solution areas in this redesign.</p><Link to="/solutions" onClick={closeMenus} className="text-link">All solutions <ArrowUpRight size={15} /></Link></div>
              <div className="mega-grid">{solutions.map((item) => {
                const Icon = iconFor(item.icon)
                return <Link to={`/solutions/${item.slug}`} className="mega-item" key={item.slug} onClick={closeMenus}><span className="mega-icon" style={{ '--solution-accent': item.accent }}><Icon size={17} /></span><span><strong>{item.name}</strong><small>{item.short}</small></span><ArrowUpRight className="mega-arrow" size={14} /></Link>
              })}</div>
            </div>}
          </div>
          <Link to="/#contact" className="mobile-contact-link" onClick={closeMenus}>Contact</Link>
        </nav>
        <div className="nav-actions"><Link className="button button-small button-nav" to="/#contact">Let’s talk <ArrowUpRight size={15} /></Link><button type="button" className="mobile-menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen((value) => !value)}>{menuOpen ? <X /> : <Menu />}</button></div>
      </div>
      {(menuOpen || megaOpen) && <button className="nav-dismiss" aria-label="Close navigation menu" onClick={closeMenus} />}
    </header>
  )
}