import { ArrowUpRight, ArrowUp, Linkedin, Mail, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import Brand from './Brand'
import { company, solutions } from '../data/solutions'

export default function Footer({ onReplayIntro }) {
  return <footer className="site-footer"><div className="footer-main"><div className="footer-brand-column"><Link to="/" aria-label="InfoTak Solutions home"><Brand /></Link><p>Technology that connects. Innovation that transforms. Building tomorrow’s tech today.</p><button type="button" className="footer-replay" onClick={onReplayIntro}>Replay the introduction <ArrowUpRight size={14} /></button></div>
    <div className="footer-column"><span className="footer-heading">EXPLORE</span><Link to="/about">About us</Link><Link to="/solutions">Solutions</Link><Link to="/#industries">Industries</Link><Link to="/#process">Our process</Link><Link to="/#contact">Contact</Link></div>
    <div className="footer-column footer-services"><span className="footer-heading">SOLUTIONS</span>{solutions.map((item) => <Link key={item.slug} to={`/solutions/${item.slug}`}>{item.name}</Link>)}</div>
    <div className="footer-column footer-contact"><span className="footer-heading">GET IN TOUCH</span><a href={`mailto:${company.email}`}><Mail size={15} />{company.email}</a><a href={`tel:${company.phoneLink}`}><Phone size={15} />{company.phone}</a><a href={company.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} />LinkedIn <ArrowUpRight size={13} /></a><span className="footer-location">{company.location}</span></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} InfoTak Solutions. All rights reserved.</span><span>Designed to connect what matters.</span><button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top <ArrowUp size={14} /></button></div></footer>
}