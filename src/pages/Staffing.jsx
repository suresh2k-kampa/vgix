import { useRef, useState } from 'react'
import { ArrowRight, CheckCircle2, ClipboardList, UserCheck, Users, Code2, BriefcaseBusiness } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'

const staffingModels = [
  { I: Users, t: 'Contract Staffing', d: 'Providing qualified professionals for defined project durations and temporary workforce requirements.', details: ['Project-based staffing', 'Temporary workforce needs'] },
  { I: UserCheck, t: 'Permanent Recruitment', d: 'Supporting organizations in identifying and hiring professionals for long-term employment opportunities.', details: ['Long-term employment', 'Role-focused candidate search'] },
  { I: ClipboardList, t: 'Contract-to-Hire', d: 'Enabling organizations to evaluate professionals through an initial contract engagement before considering permanent employment.', details: ['Initial contract engagement', 'Permanent employment consideration'] },
  { I: Code2, t: 'Technical Recruitment', d: 'Identifying candidates with specialized skills across software development, infrastructure, cloud and enterprise technologies.', details: ['Specialized technical skills', 'Development, infrastructure, cloud and enterprise'] },
  { I: Users, t: 'IT Resource Augmentation', d: 'Extending existing development and technology teams with additional skilled professionals.', details: ['Extend existing teams', 'Add skilled technology professionals'] },
  { I: BriefcaseBusiness, t: 'Executive Recruitment', d: 'Supporting recruitment requirements for senior technology professionals and leadership positions.', details: ['Senior technology professionals', 'Leadership positions'] },
  { I: BriefcaseBusiness, t: 'C2C Staffing', d: 'Supporting contract-based resource engagements with eligible consulting companies and staffing partners.', details: ['Contract-based resource engagements', 'Partner and client requirements confirmed per engagement'] },
  { I: UserCheck, t: 'W2 Staffing', d: 'Supporting W2 employment opportunities and workforce requirements in line with applicable client and payroll arrangements.', details: ['Employment and placement coordination', 'Terms confirmed for each opportunity'] },
]

export default function Staffing() {
  const [selectedModel, setSelectedModel] = useState(0)
  const tabRefs = useRef([])
  const activeModel = staffingModels[selectedModel]

  const handleTabKeyDown = event => {
    let nextIndex = selectedModel
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (selectedModel + 1) % staffingModels.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (selectedModel - 1 + staffingModels.length) % staffingModels.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = staffingModels.length - 1
    else return

    event.preventDefault()
    setSelectedModel(nextIndex)
    tabRefs.current[nextIndex]?.focus()
  }

  return <>
    <section className="page-hero"><div className="container page-hero-inner"><span className="eyebrow">IT STAFFING</span><h1>Connecting Businesses With the <em>Right Technology Talent.</em></h1><p>We help organizations identify and engage qualified technology professionals for projects, ongoing operations and long-term workforce needs.</p><Link to="/contact" className="btn btn-primary">Share a hiring need <ArrowRight size={17}/></Link></div></section>
    <section className="section"><div className="container"><SectionHeading eyebrow="FLEXIBLE TALENT MODELS" title="Staffing that works around your business." text="Select a hiring model to explore how it can support your workforce requirements."/><div className="staffing-tabs"><div className="staffing-tablist" role="tablist" aria-label="IT staffing models" onKeyDown={handleTabKeyDown}>{staffingModels.map(({ I, t }, index)=><button ref={element => { tabRefs.current[index] = element }} className={`staffing-tab ${selectedModel === index ? 'selected' : ''}`} id={`staffing-tab-${index}`} key={t} type="button" role="tab" aria-selected={selectedModel === index} aria-controls={`staffing-panel-${index}`} tabIndex={selectedModel === index ? 0 : -1} onClick={() => setSelectedModel(index)}><span className="staffing-tab-number">{String(index + 1).padStart(2, '0')}</span><span className="staffing-tab-title">{t}</span><ArrowRight size={16}/></button>)}</div><article className="staffing-panel" id={`staffing-panel-${selectedModel}`} role="tabpanel" aria-labelledby={`staffing-tab-${selectedModel}`}><div className="staffing-panel-top"><span className="staffing-panel-icon"><activeModel.I size={27}/></span><span className="staffing-panel-number">{String(selectedModel + 1).padStart(2, '0')} / {String(staffingModels.length).padStart(2, '0')}</span></div><h3>{activeModel.t}</h3><p>{activeModel.d}</p><ul>{activeModel.details.map(detail=><li key={detail}><CheckCircle2 size={16}/>{detail}</li>)}</ul><Link to="/contact" className="btn btn-primary">Discuss this staffing option <ArrowRight size={16}/></Link></article></div><div className="staffing-followup"><SectionHeading eyebrow="TECHNOLOGY TALENT" title="Roles and skills we can help you source." text="Illustrative role families include Java and .NET developers, Python developers, data engineers, business analysts, Scrum Masters, DevOps engineers, QA automation engineers and project managers. Specific searches are shaped around the role and engagement requirements."/><p>Our recruitment process can include requirement discovery, sourcing, screening, candidate submissions and interview coordination, with selection and onboarding support as agreed.</p></div></div></section>
    <section className="section soft-section"><div className="container process-grid"><div><SectionHeading eyebrow="HOW WE WORK" title="A considered approach to every search." text="We focus on understanding the role, communicating clearly and keeping the process moving."/><Link to="/contact" className="btn btn-outline">Talk to our staffing team <ArrowRight size={17}/></Link></div><div className="process-list">{[{n:'01',t:'Understand',d:'Align on the role, skills, timeline and team context.'},{n:'02',t:'Identify',d:'Search for relevant professionals against the agreed requirements.'},{n:'03',t:'Connect',d:'Coordinate introductions and feedback with clarity.'},{n:'04',t:'Support',d:'Stay engaged as the hiring process progresses.'}].map(x=><div className="process-item" key={x.n}><span>{x.n}</span><div><h3>{x.t}</h3><p>{x.d}</p></div><CheckCircle2 size={19}/></div>)}</div></div></section>
    <section className="section"><div className="container cta-banner"><div><span className="eyebrow">GROW YOUR TEAM</span><h2>Tell us about the talent<br/>you're looking for.</h2></div><Link to="/contact" className="btn btn-white">Start a conversation <ArrowRight size={17}/></Link></div></section>
  </>
}
