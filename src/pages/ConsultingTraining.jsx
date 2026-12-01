import { ArrowDown, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Consulting from './Consulting'
import Training from './Training'

export default function ConsultingTraining() {
  return <>
    <section className="page-hero"><div className="container page-hero-inner"><span className="eyebrow">IT CONSULTING & TRAINING</span><h1>Technology solutions.<br/><em>Skills for what’s next.</em></h1><p>Explore technology consulting for business challenges and practical training for people building their technology careers.</p><div className="combined-hero-actions"><Link to="#consulting-content" className="btn btn-primary">Explore IT consulting <ArrowDown size={16}/></Link><Link to="#training-content" className="btn btn-ghost-light">Explore IT training <ArrowDown size={16}/></Link></div></div></section>
    <div id="consulting-content" className="combined-page-section"><div className="combined-section-label"><span>01</span> IT CONSULTING</div><Consulting embedded/></div>
    <div id="training-content" className="combined-page-section"><div className="combined-section-label"><span>02</span> IT TRAINING</div><Training embedded/></div>
    <section className="section"><div className="container compact-cta combined-cta"><div><span className="eyebrow">START A CONVERSATION</span><h2>Have a technology goal or learning plan in mind?</h2></div><Link to="/contact" className="btn btn-primary">Talk with our team <ArrowRight size={17}/></Link></div></section>
  </>
}
