import { Link } from 'react-router-dom'
import { ArrowUpRight, BriefcaseBusiness, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link to="/" className="brand brand-light">
            <img className="brand-logo" src="/vigx-logo-light.svg" alt="VIGX Technologies Private Limited" />
          </Link>
          <p>People, ideas and technology — aligned to move your business forward.</p>
          <a className="social-link" href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
        </div>
        <div className="footer-col"><h4>Explore</h4><Link to="/about">About us</Link><Link to="/technology-solutions-industries">Technology solutions & industries</Link><Link to="/careers">Careers</Link><Link to="/contact">Contact</Link></div>
        <div className="footer-col"><h4>What we do</h4><Link to="/staffing">IT staffing</Link><Link to="/consulting-training">IT consulting & training</Link><Link to="/technology-solutions-industries">Technology solutions & industries</Link></div>
        <div className="footer-col footer-contact"><h4>Get in touch</h4><span><Mail size={16}/> hello@vigxtechnologies.com</span><span><BriefcaseBusiness size={16}/> Technology, talent & learning</span><Link className="footer-contact-link" to="/contact">Start a conversation <ArrowUpRight size={15}/></Link></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} VigX Technologies Pvt. Ltd. All rights reserved.</span><span>Talent. Technology. Transformation.</span></div>
    </footer>
  )
}
