import { ArrowRight, Building2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'

const industries = [
  'Banking and Financial Services',
  'Healthcare and Life Sciences',
  'Information Technology',
  'Insurance',
  'Retail and E-commerce',
  'Telecommunications',
  'Manufacturing',
  'Logistics and Transportation',
  'Aviation',
  'Government and Public Sector',
]

export default function Industries({ embedded = false }) {
  return <>
    {!embedded && <section className="page-hero"><div className="container page-hero-inner"><span className="eyebrow">INDUSTRIES WE SERVE</span><h1>Technology and Talent Solutions <em>Across Industries.</em></h1><p>We recognize that organizations have different operational requirements, technology environments and workforce challenges. We align our staffing and consulting services with the specific needs of each business sector.</p><Link to="/contact" className="btn btn-primary">Discuss your requirements <ArrowRight size={17}/></Link></div></section>}
    <section className="section"><div className="container"><SectionHeading eyebrow="INDUSTRY SEGMENTS" title="A considered approach to every sector." text="We start by understanding your business context and requirements, then work with you to identify relevant talent and technology expertise."/><div className="industry-grid">{industries.map((industry, index) => <article className="industry-card" key={industry}><span className="industry-number">{String(index + 1).padStart(2, '0')}</span><Building2 size={25}/><h3>{industry}</h3><p>Staffing and technology consulting aligned to your organization's requirements.</p></article>)}</div></div></section>
    {!embedded && <section className="section soft-section"><div className="container industries-approach"><div><SectionHeading eyebrow="OUR APPROACH" title="Understand first. Align thoughtfully." text="Different sectors call for different perspectives. We focus on listening, transparent communication and practical solutions that support organizational objectives."/></div><Link to="/contact" className="btn btn-outline">Start a conversation <ArrowRight size={17}/></Link></div></section>}
  </>
}
