import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Check, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { solutionBySlug, solutions } from '../data/solutions'
import { iconFor } from '../components/icons'
import SolutionPreview from '../components/SolutionPreview'
import Seo from '../components/Seo'
import SectionHeading from '../components/SectionHeading'

export default function SolutionDetailPage() {
  const { slug } = useParams()
  const item = solutionBySlug[slug]
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [slug])
  if (!item) return <><Seo title="Solution Not Found | InfoTak Solutions" description="The requested solution page could not be found." /><main className="inner-page"><div className="container not-found"><span className="eyebrow">SOLUTION NOT FOUND</span><h1>That page isn’t here.</h1><Link className="text-link" to="/solutions">Back to all solutions <ArrowUpRight size={16} /></Link></div></main></>
  const Icon = iconFor(item.icon)
  const related = solutions.filter((other) => other.slug !== item.slug).slice(0, 3)
  return <><Seo title={`${item.name} | InfoTak Solutions`} description={`${item.short} Explore the ${item.name} solution concept and illustrative preview from InfoTak Solutions.`} /><main className={`service-page service-${item.layout}`} style={{ '--service-accent': item.accent }}>
    <section className="service-hero"><div className="container"><Link className="back-link" to="/solutions"><ArrowLeft size={15} /> All solutions</Link><div className="service-hero-grid"><div className="service-hero-copy"><span className="eyebrow">SOLUTION {item.number} / 07</span><div className="service-title-icon"><Icon size={23} /></div><h1>{item.headline}</h1><p>{item.description}</p><div className="service-hero-actions"><Link to={`/contact?service=${item.slug}`} className="button button-primary">Discuss this solution <ArrowUpRight size={16} /></Link><a href="#capabilities" className="button button-quiet">Explore capabilities <ChevronRight size={16} /></a></div><span className="service-verification"><i /> {item.sourceStatus}</span></div><motion.div className="service-visual" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }}><SolutionPreview type={item.layout} /></motion.div></div></div><div className="service-hero-orb" /></section>
    <section className="service-capabilities section-pad" id="capabilities"><div className="container service-feature-grid"><div><span className="eyebrow">WHAT IT CAN INCLUDE</span><h2>Capabilities shaped around <em>your workflow.</em></h2><p>The feature list below describes the intended solution direction for this page. Confirm availability and scope with InfoTak before treating it as a product specification.</p></div><div className="feature-list">{item.features.map((feature) => <div key={feature}><span><Check size={15} /></span>{feature}</div>)}</div></div></section>
    <section className="service-benefits section-pad"><div className="container"><SectionHeading eyebrow="THE BUSINESS VALUE" title="Designed to make work clearer." copy="Potential outcomes depend on the final requirements, implementation and operating context." /><div className="benefit-grid">{item.benefits.map((benefit, index) => <div key={benefit}><span>0{index + 1}</span><p>{benefit}</p></div>)}</div></div></section>
    <section className="service-source-note"><div className="container"><div className="source-note-icon"><Icon size={19} /></div><div><span className="eyebrow">CONTENT VERIFICATION</span><h3>{item.sourceStatus}</h3><p>{item.sourceNote}</p></div></div></section>
    <section className="service-faq section-pad"><div className="container faq-grid"><SectionHeading eyebrow="COMMON QUESTIONS" title="A few useful details." copy="These answers describe the concept and what should be confirmed during discovery." /><div className="faq-list">{item.faqs.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div></div></section>
    <section className="related-section section-pad"><div className="container"><SectionHeading eyebrow="EXPLORE FURTHER" title="Related solution areas." /><div className="related-grid">{related.map((other) => <Link key={other.slug} to={`/solutions/${other.slug}`} className="related-item"><span>{other.number}</span><strong>{other.name}</strong><ArrowUpRight size={16} /></Link>)}</div></div></section>
    <section className="service-bottom-cta"><div className="container"><div><span className="eyebrow">READY TO EXPLORE THIS IDEA?</span><h2>Let’s talk about what your business needs.</h2></div><Link to={`/contact?service=${item.slug}`} className="button button-primary">Get started <ArrowUpRight size={16} /></Link></div></section>
  </main></>
}