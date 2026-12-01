import { ArrowDown, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Industries from './Industries'
import Services from './Services'

export default function TechnologyIndustries() {
  return <>
    <section className="page-hero"><div className="container page-hero-inner"><span className="eyebrow">TECHNOLOGY SOLUTIONS & INDUSTRIES</span><h1>Technology capabilities.<br/><em>Industry-aware solutions.</em></h1><p>Explore the technical domains we work across and the industry contexts that shape our staffing and consulting approach.</p><div className="combined-hero-actions"><Link to="#technology-content" className="btn btn-primary">Explore technology <ArrowDown size={16}/></Link><Link to="#industries-content" className="btn btn-ghost-light">Explore industries <ArrowDown size={16}/></Link></div></div></section>
    <div id="technology-content" className="combined-page-section"><div className="combined-section-label"><span>01</span> TECHNOLOGY SOLUTIONS</div><Services embedded/></div>
    <div id="industries-content" className="combined-page-section"><div className="combined-section-label"><span>02</span> INDUSTRIES WE SERVE</div><Industries embedded/></div>
    <section className="section"><div className="container compact-cta combined-cta"><div><span className="eyebrow">LET'S DISCUSS YOUR REQUIREMENTS</span><h2>Bring your technology and industry needs into focus.</h2></div><Link to="/contact" className="btn btn-primary">Contact our team <ArrowRight size={17}/></Link></div></section>
  </>
}
