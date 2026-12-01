import { Mail, MapPin, MessageCircle, PhoneCall } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import ContactForm from '../components/ContactForm'

export default function Contact() {
  return <>
    <section className="page-hero"><div className="container page-hero-inner"><span className="eyebrow">CONTACT VIGX</span><h1>Let's Discuss Your Business and <em>Technology Requirements.</em></h1><p>Connect with VIGX Technologies Private Limited about IT staffing, technology consulting or potential business collaboration. We welcome enquiries from organizations seeking technology professionals and consulting support.</p></div></section>
    <section className="section"><div className="container contact-page-grid"><div><SectionHeading eyebrow="GET IN TOUCH" title="Start with a simple hello." text="Share a little about what you need. Our team can take it from there."/><div className="contact-detail"><span><Mail size={19}/></span><div><small>EMAIL</small><a href="mailto:hello@vigxtechnologies.com">hello@vigxtechnologies.com</a></div></div><div className="contact-detail"><span><MapPin size={19}/></span><div><small>MARKETS</small><strong>United States & India</strong></div></div><div className="contact-detail"><span><MessageCircle size={19}/></span><div><small>ENQUIRIES</small><strong>Business, staffing & careers</strong></div></div><p className="contact-disclaimer">Contact details shown here are starter placeholders. Update them with your verified company email, phone number and office addresses before launch.</p></div><div className="form-panel contact-page-form"><ContactForm/></div></div></section>
  </>
}
