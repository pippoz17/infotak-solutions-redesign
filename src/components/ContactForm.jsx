import { useState } from 'react'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { company, solutions } from '../data/solutions'

export default function ContactForm() {
  const [searchParams] = useSearchParams()
  const initialSlug = searchParams.get('service') || ''
  const initialService = solutions.find((item) => item.slug === initialSlug)?.name || ''
  const [service, setService] = useState(initialService)
  const [status, setStatus] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Phone: ${data.get('phone') || 'Not provided'}`,
      `Company: ${data.get('company') || 'Not provided'}`,
      `Interested in: ${data.get('service')}`,
      '',
      'Project details:',
      data.get('message'),
    ].join('\n')
    const subject = encodeURIComponent(`Website enquiry — ${data.get('service') || 'General enquiry'}`)
    const mailBody = encodeURIComponent(body)
    setStatus('Your email application should open with the enquiry prepared. Nothing has been sent to a server.')
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${mailBody}`
  }

  return <div className="contact-layout"><div className="contact-copy"><span className="eyebrow">START A CONVERSATION</span><h2>Let’s build something that moves your business forward.</h2><p>Tell us what you are trying to improve. The next step starts with a conversation.</p><div className="contact-details"><a href={`mailto:${company.email}`}><span><Mail size={17} /></span><div><small>EMAIL US</small><strong>{company.email}</strong></div><ArrowUpRight size={15} /></a><a href={`tel:${company.phoneLink}`}><span><Phone size={17} /></span><div><small>CALL US</small><strong>{company.phone}</strong></div><ArrowUpRight size={15} /></a><div className="contact-location"><span><MapPin size={17} /></span><div><small>LOCATION</small><strong>{company.location}</strong></div></div></div><a className="contact-linkedin" href={company.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={15} /></a></div>
    <form className="contact-form" onSubmit={handleSubmit}><div className="form-heading"><div><span className="eyebrow">PROJECT ENQUIRY</span><h3>Tell us about your idea.</h3></div><span className="form-index">01 — 06</span></div>
      <div className="form-row"><label>Your name<input name="name" autoComplete="name" placeholder="Full name" required /></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></label></div>
      <div className="form-row"><label>Phone number <span>(optional)</span><input name="phone" type="tel" autoComplete="tel" placeholder="+91 00000 00000" /></label><label>Company <span>(optional)</span><input name="company" autoComplete="organization" placeholder="Company name" /></label></div>
      <label>Solution you’re interested in<select name="service" value={service} onChange={(event) => setService(event.target.value)} required><option value="">Select a solution</option>{solutions.map((item) => <option key={item.slug} value={item.name}>{item.name}</option>)}<option value="General enquiry">General enquiry</option></select></label>
      <label>Tell us a little about your project<textarea name="message" rows="4" placeholder="What are you looking to build, improve or connect?" required /></label>
      <div className="form-submit-row"><button className="button button-primary" type="submit">Prepare email enquiry <ArrowUpRight size={16} /></button><span>Opens your email app. No server submission.</span></div>
      {status && <p className="form-status" role="status">{status}</p>}
    </form></div>
}