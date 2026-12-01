import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Users, BrainCircuit, GraduationCap, ShieldCheck, Check, Building2, Globe2, Lightbulb, Award, Settings2, HeartHandshake } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import ContactForm from '../components/ContactForm'

const services = [
  { icon: Users, n: '01', title: 'IT Staffing', text: 'Connect with technology professionals for contract, contract-to-hire and permanent hiring needs.', to: '/staffing', image: 'photo-1521737711867-e3b97375f902', alt: 'Technology team working together' },
  { icon: BrainCircuit, n: '02', title: 'IT Consulting & Training', text: 'Get practical technology guidance while building skills through structured, project-based learning.', to: '/consulting-training', image: 'photo-1552664730-d307ca884978', alt: 'Consultants collaborating around a table' },
  { icon: GraduationCap, n: '03', title: 'Technology Solutions & Industries', text: 'Explore technology capabilities and industry-focused approaches tailored to business requirements.', to: '/technology-solutions-industries', image: 'photo-1519389950473-47ba0277781c', alt: 'Digital product team collaborating at computers' },
]
const capabilities = ['Understand your requirements', 'Identify relevant expertise', 'Align solutions to business priorities', 'Build long-term working relationships']
const strengths = [
  { I: Globe2, t: 'Global perspective', d: 'A practical outlook for organizations and talent working across India and international markets.' },
  { I: Users, t: 'Focused talent sourcing', d: 'Recruitment support shaped around role requirements, skills and engagement needs.' },
  { I: Lightbulb, t: 'Technology-led thinking', d: 'Explore AI, cloud and emerging technologies in line with business objectives.' },
  { I: BrainCircuit, t: 'Technical capabilities', d: 'Consulting capabilities across software, data, cloud and DevOps.' },
  { I: GraduationCap, t: 'Learning and growth', d: 'Practical training pathways to build skills and support continuous learning.' },
  { I: HeartHandshake, t: 'Client partnership', d: 'Transparent communication and collaborative relationships, built requirement by requirement.' },
  { I: Award, t: 'Quality commitment', d: 'Professional processes and accountability throughout our engagements.' },
  { I: Settings2, t: 'Tailored solutions', d: 'Flexible approaches that respond to each organization’s goals and context.' },
]
const industries = ['Banking & Financial Services', 'Healthcare & Life Sciences', 'Information Technology', 'Insurance', 'Retail & E-commerce', 'Telecommunications', 'Manufacturing', 'Logistics & Transportation', 'Aviation', 'Government & Public Sector']

export default function Home() {
  return <>
    <section className="hero">
      <div className="hero-grid-bg"></div><div className="hero-orb orb-one"></div><div className="hero-orb orb-two"></div>
      <div className="container hero-inner">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
          <div className="hero-kicker"><span className="kicker-dot"></span> TECHNOLOGY · TALENT · LEARNING</div>
          <h1>Empowering Businesses Through <em>Technology and Talent.</em></h1>
          <p className="hero-description">We help businesses grow through practical IT solutions, skilled technology professionals and industry-focused training—connecting organizations and people with what they need to move forward.</p>
          <div className="hero-actions"><Link to="/technology-solutions" className="btn btn-primary btn-large">Explore our services <ArrowUpRight size={18}/></Link><Link to="/contact" className="btn btn-ghost-light">Contact our team <ArrowRight size={17}/></Link></div>
          <div className="hero-proof"><div className="proof-avatars"><span>V</span><span>I</span><span>T</span></div><p><strong>Technology. Talent. Transformation.</strong><br/>A connected approach to growth.</p></div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: .92, x: 25 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: .8, delay: .15 }}>
          <div className="people-frame">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=88" alt="Technology professional working on a laptop" />
            <div className="people-frame-shade"></div>
          </div>
          <div className="hero-stat-card hero-stat-top"><span className="hero-stat-icon"><Users size={18}/></span><div><strong>IT staffing</strong><small>Talent for your requirements</small></div></div>
          <div className="hero-stat-card hero-stat-bottom"><span className="hero-stat-icon blue"><GraduationCap size={18}/></span><div><strong>IT training</strong><small>Practical, skills-focused learning</small></div></div>
        </motion.div>
      </div>
      <div className="hero-bottom container"><span>IT STAFFING</span><i></i><span>IT CONSULTING</span><i></i><span>IT TRAINING</span><i></i><span>US · INDIA</span></div>
    </section>

    <section className="trust-strip"><div className="container trust-inner"><span>THREE CONNECTED DIVISIONS</span><div><Building2 size={17}/> Solutions · Staffing · Training</div></div></section>

    <section className="section section-services">
      <div className="container">
        <SectionHeading eyebrow="OUR CORE SERVICES" title={<>Technology. Talent.<br/><span className="text-blue">Future-ready skills.</span></>} text="Three complementary divisions help organizations solve technology challenges, build their teams and develop future-ready capabilities." />
        <div className="service-grid">{services.map((s, i) => <motion.article className="service-card image-card" key={s.n} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .12 }}><div className="card-photo"><img src={`https://images.unsplash.com/${s.image}?auto=format&fit=crop&w=800&q=85`} alt={s.alt} loading="lazy"/><span className="card-photo-tag"><s.icon size={15}/>{s.title}</span></div><div className="service-card-content"><div className="service-card-top"><span className="service-icon"><s.icon size={23}/></span><span className="service-number">{s.n}</span></div><h3>{s.title}</h3><p>{s.text}</p><Link to={s.to} className="card-link">Discover more <ArrowUpRight size={17}/></Link></div></motion.article>)}</div>
      </div>
    </section>

    <section className="section why-vigx-section">
      <div className="container">
        <SectionHeading eyebrow="WHY VIGX TECHNOLOGIES" title={<>A partner for your next<br/><span className="text-blue">stage of growth.</span></>} text="We bring a connected perspective to technology delivery, workforce needs and professional learning—grounded in your goals and the work required."/>
        <div className="strength-grid">{strengths.map(({I,t,d},i)=><article className="strength-card" key={t}><span className="strength-number">0{i+1}</span><I size={23}/><h3>{t}</h3><p>{d}</p></article>)}</div>
      </div>
    </section>

    <section className="section split-section">
      <div className="container split-grid">
        <div className="split-visual">
          <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=88" alt="A collaborative technology team in discussion" />
          <div className="split-image-shade"></div>
          <div className="split-pattern"></div>
          <div className="stat-card"><span>THE VIGX APPROACH</span><strong>Listen +<br/>Understand +<br/><em>Collaborate.</em></strong><small>Solutions aligned to your organizational objectives.</small></div>
          <div className="round-stamp">VIGX <b>✳</b> TECHNOLOGY & TALENT</div>
        </div>
        <div className="split-content"><SectionHeading eyebrow="WHY CHOOSE VIGX" title="A thoughtful partner for your requirements." text="We bridge business requirements and technology expertise through professional standards, transparent communication and a service-oriented approach."/><ul className="check-list">{capabilities.map(x => <li key={x}><span><Check size={15}/></span>{x}</li>)}</ul><Link to="/about" className="btn btn-outline">Get to know us <ArrowRight size={17}/></Link></div>
      </div>
    </section>

    <section className="section dark-section">
      <div className="container">
        <SectionHeading eyebrow="INDUSTRIES WE SERVE" title={<>Technology and talent<br/><span className="text-blue-light">across industries.</span></>} text="We understand that every sector has distinct operating needs, technology environments and workforce challenges." light/>
        <div className="industry-preview">{industries.map((industry, i) => <Link className="industry-preview-item" to="/technology-solutions-industries" key={industry}><span>{String(i + 1).padStart(2, '0')}</span><strong>{industry}</strong><ArrowRight size={17}/></Link>)}</div>
        <div className="industries-cta"><ShieldCheck size={22}/><p>Our approach is tailored to the specific needs of each business sector.</p><Link to="/technology-solutions-industries">Explore industries <ArrowRight size={16}/></Link></div>
      </div>
    </section>

    <section className="section contact-section"><div className="container contact-grid"><div><SectionHeading eyebrow="LET'S START A CONVERSATION" title={<>Have a challenge?<br/><span className="text-blue">Let's solve it together.</span></>} text="Tell us what you're looking to achieve. We'll start with a conversation about your goals, your team and what success looks like."/><div className="contact-promise"><span><Check size={15}/></span> A thoughtful response from our team</div><div className="contact-promise"><span><Check size={15}/></span> A conversation focused on your needs</div></div><div className="form-panel"><ContactForm compact/></div></div></section>
  </>
}
