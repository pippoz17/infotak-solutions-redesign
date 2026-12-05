import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Check, MoveUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import HeroNetwork from '../components/HeroNetwork'
import SectionHeading from '../components/SectionHeading'
import InteractiveEcosystem from '../components/InteractiveEcosystem'
import SolutionCard from '../components/SolutionCard'
import ProcessTimeline from '../components/ProcessTimeline'
import ContactForm from '../components/ContactForm'
import { solutions, company } from '../data/solutions'
import Seo from '../components/Seo'

const principles = [
  ['Innovation', 'Technology choices with a clear purpose.'],
  ['Reliability', 'A considered approach to quality and delivery.'],
  ['Scalability', 'Solutions shaped to evolve with business needs.'],
  ['Client focus', 'A flexible approach informed by each project.'],
]
const approachSteps = [
  ['Understand', 'Map business needs, existing workflows and the outcomes that matter.'],
  ['Plan', 'Shape a practical solution direction around scope, people and technology.'],
  ['Develop', 'Build the experience and capabilities required for the agreed solution.'],
  ['Integrate & deliver', 'Connect relevant systems, validate the result and prepare for handover.'],
]
const industries = [
  ['Healthcare', 'Coordinated service and administrative workflows'],
  ['Manufacturing', 'Connected operations, inventory and equipment'],
  ['Retail', 'Customer, order and stock experiences'],
  ['Corporate', 'Business systems and internal workflows'],
  ['Infrastructure', 'Connected facilities and monitoring'],
  ['Services', 'Customer journeys and team productivity'],
]

export default function Home() {
  return <><Seo title="InfoTak Solutions | Building Tomorrow’s Tech Today" description="InfoTak Solutions creates digital experiences through software, mobile application development, IT consultancy and hardware integration." /><main>
    <section className="hero-section" id="home"><div className="hero-backdrop" /><div className="container hero-container"><div className="hero-copy"><motion.div className="hero-kicker" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}><span className="status-dot" /> TECHNOLOGY, CONNECTED</motion.div>
      <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24, duration: 0.8 }}>Connecting businesses to a <em>smarter digital future.</em></motion.h1>
      <motion.p className="hero-description" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.39, duration: 0.7 }}>From custom software and mobile applications to connected hardware, InfoTak Solutions helps turn complex business needs into thoughtful digital experiences.</motion.p>
      <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.52 }}><Link to="/solutions" className="button button-primary">Explore our solutions <ArrowUpRight size={17} /></Link><Link to="/#contact" className="button button-quiet">Let’s talk <MoveUpRight size={16} /></Link></motion.div>
      <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }}><span>BASED IN {company.location.toUpperCase()}</span><span className="hero-meta-divider" /><span>{company.tagline}</span></motion.div>
    </div><motion.div className="hero-visual-wrap" initial={{ opacity: 0, x: 25 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.9 }}><HeroNetwork /></motion.div></div><a href="#intro" className="hero-scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a></section>

    <section className="intro-statement section-pad" id="intro"><div className="container statement-grid"><span className="eyebrow">01 / THE BIG PICTURE</span><div><h2>Better technology begins when <em>everything connects.</em></h2><p>When tools, teams and information work in isolation, progress gets harder. We believe digital solutions should bring the pieces closer together — with clarity, purpose and room to grow.</p></div><span className="statement-orbit" aria-hidden="true" /></div></section>

    <section className="about-section section-pad" id="about"><div className="container"><div className="about-consolidated"><div className="about-copy"><span className="eyebrow">02 / ABOUT INFOTAK</span><h2>More than technology. <em>A partner in transformation.</em></h2><p className="about-lead">InfoTak Solutions is a technology company focused on creating digital solutions that help businesses adapt, operate and move forward.</p><p>Its published capabilities span web development, mobile applications, product development, IT consultancy and the integration of software with hardware systems.</p><p>The approach is grounded in understanding each business context and shaping solutions around its requirements — not forcing every challenge into the same template.</p><Link to="/about" className="text-link">Explore the company <ArrowUpRight size={16} /></Link></div><div className="about-principle-panel"><span className="eyebrow">A BUSINESS-FIRST MINDSET</span><div className="about-principle-grid">{principles.map(([name, text], index) => <div className="about-principle" key={name}><span>0{index + 1}</span><strong>{name}</strong><small>{text}</small></div>)}</div></div></div></div></section>

    <section className="ecosystem-section section-pad" id="ecosystem"><div className="container"><SectionHeading eyebrow="03 / ONE CONNECTED ECOSYSTEM" title={<>Different systems. <em>One bigger picture.</em></>} copy="Explore the seven solution areas in this redesign. Select a node to see how each area can fit into a connected technology landscape." /><InteractiveEcosystem /><p className="content-note">Solution scope is subject to company confirmation. The current website publishes a broader set of capabilities; some solution categories shown here are proposed concepts.</p></div></section>

    <section className="solutions-section section-pad" id="solutions"><div className="container"><div className="solutions-heading-row"><SectionHeading eyebrow="04 / SOLUTION PORTFOLIO" title={<>Built around the way <em>business works.</em></>} copy="Explore a structured portfolio of software, mobile, communication and connected-system concepts." /><Link to="/solutions" className="button button-outline">View all solutions <ArrowUpRight size={16} /></Link></div><div className="solution-grid">{solutions.map((item, index) => <SolutionCard key={item.slug} item={item} index={index} />)}</div><p className="content-note">Product-style interface previews are illustrative demonstrations, not verified screenshots of existing InfoTak products.</p></div></section>

    <section className="why-section section-pad" id="why"><div className="container why-layout"><div className="why-intro"><span className="eyebrow">05 / THE INFOTAK APPROACH</span><h2>Built around your business. <em>Designed for what’s next.</em></h2><p>The current InfoTak website highlights four guiding principles. This redesign gives each one a clearer place in the story.</p><Link to="/about" className="text-link">More about the company <ArrowUpRight size={16} /></Link></div><div className="approach-steps"><div className="approach-step-label"><span>THE DELIVERY MINDSET</span><span>01 — 04</span></div><div className="approach-sequence">{approachSteps.map(([name, text], index) => <div className="approach-sequence-item" key={name}><span className="approach-sequence-number">0{index + 1}</span><div><h3>{name}</h3><p>{text}</p></div><span className="approach-sequence-mark"><Check size={15} /></span></div>)}</div></div></div></section>

    <section className="process-section section-pad" id="process"><div className="container"><SectionHeading eyebrow="06 / FROM IDEA TO DELIVERY" title={<>A considered path from <em>possibility to progress.</em></>} copy="A proposed six-stage delivery framework for communicating how a project can move from discovery through launch and ongoing support." /><ProcessTimeline /><p className="content-note">This six-stage framework is proposed website content based on the project brief; confirm it reflects the company’s actual delivery process before publication.</p></div></section>

    <section className="industries-section section-pad" id="industries"><div className="container industries-layout"><div className="industries-copy"><span className="eyebrow">07 / WHERE TECHNOLOGY CAN HELP</span><h2>Different industries. <em>Shared need for connection.</em></h2><p>These are potential application sectors for the solution areas shown on this website — not a list of confirmed clients, projects or industry partnerships.</p><div className="industry-tags">{industries.map(([name]) => <span key={name}>{name}</span>)}</div></div><div className="industry-board"><div className="industry-board-heading"><span>APPLICATION LANDSCAPE</span><span>06 AREAS</span></div>{industries.map(([name, desc], index) => <div className="industry-item" key={name}><span>0{index + 1}</span><div><strong>{name}</strong><small>{desc}</small></div><ArrowUpRight size={15} /></div>)}</div></div></section>

    <section className="contact-section section-pad" id="contact"><div className="container"><ContactForm /></div></section>
  </main></>
}