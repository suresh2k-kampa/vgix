import { ArrowRight, BookOpenCheck, BrainCircuit, BriefcaseBusiness, Check, Cloud, Code2, Database, GraduationCap, Layers3, MessageCircle, ShieldCheck, Users, Workflow } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'

const programs = [
  { I: Code2, title: 'Programming & Development', courses: ['Core and Advanced Java', 'Python Programming', 'Full Stack Development', 'Java Full Stack', '.NET Development', 'Web Development'] },
  { I: Database, title: 'Data & Analytics', courses: ['Data Analytics', 'Data Science', 'SQL and Database Management', 'Power BI', 'Python for Data Analytics', 'Advanced Excel'] },
  { I: Cloud, title: 'Cloud & DevOps', courses: ['AWS Cloud Fundamentals', 'Microsoft Azure', 'DevOps Engineering', 'Docker and Kubernetes', 'CI/CD Pipelines', 'Terraform'] },
  { I: BrainCircuit, title: 'AI & Emerging Technologies', courses: ['Artificial Intelligence Fundamentals', 'Machine Learning', 'Generative AI', 'Prompt Engineering', 'Natural Language Processing'] },
  { I: ShieldCheck, title: 'Software Testing', courses: ['Manual Testing', 'Selenium Automation', 'API Testing', 'Automation Frameworks', 'Software Quality Assurance'] },
  { I: BriefcaseBusiness, title: 'Professional Development', courses: ['Resume Preparation', 'Interview Preparation', 'Technical Interview Practice', 'Communication Skills', 'Career Guidance'] },
]

const methodology = [
  { title: 'Learn', text: 'Understand concepts through structured instruction.' },
  { title: 'Practice', text: 'Apply knowledge through hands-on exercises.' },
  { title: 'Build', text: 'Work through practical assignments and projects.' },
  { title: 'Prepare', text: 'Develop technical interview and professional skills.' },
  { title: 'Grow', text: 'Plan next steps for continuous learning and development.' },
]

const audiences = ['College students', 'Recent graduates', 'Freshers', 'Working professionals', 'Career switchers', 'Professionals looking to upskill']

export default function Training({ embedded = false }) {
  return <>
    {!embedded && <section className="page-hero"><div className="container page-hero-inner"><span className="eyebrow">IT TRAINING</span><h1>Build Skills. Gain Confidence. <em>Shape Your Future.</em></h1><p>Develop practical technology skills through structured learning, hands-on exercises and real-world project work, with professional development for the next step in your career.</p><Link to="/contact" className="btn btn-primary">Enquire about training <ArrowRight size={17}/></Link></div></section>}
    <section className="section"><div className="container"><SectionHeading eyebrow="TRAINING PROGRAMS" title="Learn skills for a changing technology landscape." text="Explore learning areas across software development, data, cloud, AI, testing and professional skills. Ask us about current program availability and format."/><div className="training-grid">{programs.map(({I,title,courses},index)=><article className="training-card" key={title}><div className="training-card-top"><span className="service-icon"><I size={23}/></span><span className="service-number">0{index+1}</span></div><h3>{title}</h3><ul>{courses.map(course=><li key={course}><Check size={14}/>{course}</li>)}</ul></article>)}</div><p className="training-note">Program content, schedule and delivery format are confirmed based on learner needs and cohort availability.</p></div></section>
    <section className="section soft-section"><div className="container"><SectionHeading eyebrow="OUR LEARNING APPROACH" title="From learning concepts to building confidence." text="A structured pathway balances technical foundations, guided practice and career-focused preparation."/><div className="training-method">{methodology.map(({title,text},index)=><article className="training-step" key={title}><span>0{index+1}</span><BookOpenCheck size={21}/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <section className="section"><div className="container training-audience-grid"><div><SectionHeading eyebrow="WHO CAN JOIN" title="Learning for every career stage." text="Programs can be shaped for learners starting out, changing paths or building on existing experience."/></div><div className="audience-list">{audiences.map(audience=><div key={audience}><GraduationCap size={18}/>{audience}</div>)}</div></div></section>
    <section className="section soft-section"><div className="container training-format-grid"><div><SectionHeading eyebrow="TRAINING FORMATS" title="Flexible learning, with a practical focus." text="Discuss the right format for your learning goals, schedule and group requirements."/></div><div className="training-formats"><article><BookOpenCheck size={22}/><h3>Online live training</h3></article><article><Users size={22}/><h3>Classroom training</h3></article><article><Layers3 size={22}/><h3>Corporate training</h3></article><article><Workflow size={22}/><h3>Project-based learning</h3></article></div></div></section>
    {!embedded && <section className="section"><div className="container training-cta"><div><span className="eyebrow">START YOUR LEARNING JOURNEY</span><h2>Take the next step in your technology career.</h2><p>Contact us to discuss program availability, learning goals and suitable formats.</p></div><Link to="/contact" className="btn btn-primary">Enquire about training <MessageCircle size={16}/></Link></div></section>}
  </>
}
