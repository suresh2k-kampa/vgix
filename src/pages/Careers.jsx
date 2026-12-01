import { useState } from 'react'
import { ArrowRight, BriefcaseBusiness, Mail, MapPin, Search, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'

const roles = [
  {title:'Java Backend Developer',type:'Example role · Full-time',location:'India / Remote',category:'Engineering',desc:'Help design and build reliable backend services and APIs.'},
  {title:'React Frontend Developer',type:'Example role · Contract',location:'India / Hybrid',category:'Engineering',desc:'Create responsive user experiences for modern web applications.'},
  {title:'IT Recruiter',type:'Example role · Full-time',location:'India',category:'Talent',desc:'Partner with hiring teams and candidates across technology roles.'},
]
export default function Careers() {
  const [filter,setFilter]=useState('All')
  const [query,setQuery]=useState('')
  const shown=roles.filter(r=>(filter==='All'||r.category===filter)&&`${r.title} ${r.location} ${r.category}`.toLowerCase().includes(query.toLowerCase()))
  return <>
    <section className="page-hero"><div className="container page-hero-inner"><span className="eyebrow">CAREERS AT VIGX</span><h1>Build Your Future With <em>VIGX Technologies.</em></h1><p>Explore opportunities to develop your skills and contribute to technology-driven initiatives, whether you're an experienced professional or beginning your career.</p><a href="#openings" className="btn btn-primary">Explore opportunities <ArrowRight size={17}/></a></div></section>
    <section className="section"><div className="container career-intro"><SectionHeading eyebrow="GROW WITH US" title="Connect your skills with meaningful work." text="We believe skilled professionals contribute significantly to business and technology advancement. We aim to connect individuals with roles that match their capabilities, interests and career aspirations."/><div className="career-highlight"><BriefcaseBusiness size={27}/><h3>Different skills.<br/>Shared ambition.</h3><p>Opportunities for experienced professionals and people starting their careers.</p></div></div></section>
    <section className="section soft-section" id="openings"><div className="container"><div className="jobs-heading"><SectionHeading eyebrow="CURRENT OPENINGS" title="Explore opportunities." text="The roles below are illustrative examples, not confirmed vacancies. Please contact us to enquire about current opportunities."/><div className="filter-pills">{['All','Engineering','Talent'].map(x=><button className={filter===x?'selected':''} key={x} onClick={()=>setFilter(x)}>{x}</button>)}</div></div><label className="job-search"><Search size={17}/><input aria-label="Search job opportunities" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search opportunities by title, location or category" /></label><div className="job-list">{shown.map(r=><article className="job-card" key={r.title}><div className="job-icon"><BriefcaseBusiness size={21}/></div><div className="job-info"><span>{r.type}</span><h3>{r.title}</h3><p>{r.desc}</p><div className="job-meta"><span><MapPin size={14}/>{r.location}</span><span>{r.category}</span></div></div><Link to="/contact" className="job-apply">Enquire <ArrowRight size={17}/></Link></article>)}</div>{shown.length===0&&<p className="jobs-empty">No matching example roles. Contact us to enquire about opportunities.</p>}</div></section>
    <section className="section"><div className="container career-features"><article><Search size={22}/><h3>Search job opportunities</h3></article><article><BriefcaseBusiness size={22}/><h3>Experienced hiring</h3></article><article><Send size={22}/><h3>Internship opportunities</h3></article><article><Mail size={22}/><h3>Submit your resume</h3><p>Contact us to ask about the appropriate way to share your resume.</p></article></div></section>
    <section className="section"><div className="container cta-banner"><div><span className="eyebrow">DON'T SEE YOUR ROLE?</span><h2>Good people make<br/>great things happen.</h2></div><Link to="/contact" className="btn btn-white">Introduce yourself <Send size={16}/></Link></div></section>
  </>
}
