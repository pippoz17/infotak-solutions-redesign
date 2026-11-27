import { useState } from 'react'
import { ArrowDownRight, ArrowRight, Compass, DraftingCompass, Code2, Network, Rocket, LifeBuoy } from 'lucide-react'
const steps = [
  { n: '01', title: 'Understand', desc: 'Start with the business context, operational friction and the outcomes that matter.', Icon: Compass },
  { n: '02', title: 'Strategize', desc: 'Shape an achievable solution direction, scope and architecture.', Icon: DraftingCompass },
  { n: '03', title: 'Develop', desc: 'Design and build the agreed experience with clear review points.', Icon: Code2 },
  { n: '04', title: 'Integrate', desc: 'Connect the required systems, platforms and hardware components.', Icon: Network },
  { n: '05', title: 'Deliver', desc: 'Test the agreed workflows and prepare the solution for release.', Icon: Rocket },
  { n: '06', title: 'Support', desc: 'Plan for ongoing improvements and technical support where agreed.', Icon: LifeBuoy },
]
export default function ProcessTimeline() {
  const [active, setActive] = useState(0)
  const StepIcon = steps[active].Icon
  return <div className="process-layout"><div className="process-step-list">{steps.map((step, index) => <button type="button" key={step.n} className={`process-step ${active === index ? 'active' : ''}`} onClick={() => setActive(index)} aria-pressed={active === index}><span>{step.n}</span><strong>{step.title}</strong><ArrowRight size={15} /></button>)}</div><div className="process-detail" aria-live="polite"><div className="process-detail-top"><span>STEP {steps[active].n}</span><span>0{active + 1} / 06</span></div><div className="process-detail-icon"><StepIcon size={29} /></div><h3>{steps[active].title}</h3><p>{steps[active].desc}</p><div className="process-progress">{steps.map((s, i) => <i key={s.n} className={i <= active ? 'complete' : ''} />)}</div><div className="process-detail-controls"><button type="button" onClick={() => setActive((active + 5) % 6)}>Previous</button><button type="button" onClick={() => setActive((active + 1) % 6)}>Next step <ArrowDownRight size={14} /></button></div></div></div>
}