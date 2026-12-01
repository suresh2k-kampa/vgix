import { ArrowRight, Cloud, Code2, Database, Network, Workflow, BrainCircuit } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'

const expertise = [
  {I:Code2,t:'Backend Development',items:['Java','Spring Boot','Node.js','Python']},
  {I:BrainCircuit,t:'Frontend Development',items:['React','Angular','JavaScript','TypeScript']},
  {I:Cloud,t:'Cloud Platforms',items:['AWS','Microsoft Azure','Google Cloud']},
  {I:Database,t:'Databases',items:['Oracle','PostgreSQL','MySQL','MongoDB']},
  {I:Workflow,t:'DevOps & Automation',items:['Docker','Kubernetes','Jenkins','GitLab']},
  {I:Network,t:'Integration',items:['REST APIs','GraphQL','Apache Kafka']},
  {I:BrainCircuit,t:'Data & AI',items:['Data Engineering','Artificial Intelligence','Machine Learning']}
]
export default function Services({ embedded = false }) {
  return <>
    {!embedded && <section className="page-hero"><div className="container page-hero-inner"><span className="eyebrow">TECHNOLOGY SOLUTIONS</span><h1>Technology capabilities<br/><em>for modern business.</em></h1><p>Our technology expertise spans application development, cloud infrastructure, databases, integration and emerging technology domains.</p><Link to="/contact" className="btn btn-primary">Discuss your requirements <ArrowRight size={17}/></Link></div></section>}
    <section className="section"><div className="container"><SectionHeading eyebrow="OUR EXPERTISE" title="Technology capabilities for evolving needs." text="Explore the platforms and technical domains that support the changing requirements of businesses."/><div className="technology-grid">{expertise.map((item,i)=><article className="technology-card" key={item.t}><div className="technology-card-top"><span className="service-icon"><item.I size={23}/></span><small>0{i+1}</small></div><h3>{item.t}</h3><ul>{item.items.map(x=><li key={x}>{x}</li>)}</ul></article>)}</div><p className="technology-note">Technology capabilities are subject to project scope and team availability.</p></div></section>
    {!embedded && <section className="section dark-section"><div className="container compact-cta"><div><span className="eyebrow">LET'S FIND THE RIGHT FIT</span><h2>Start with a conversation.<br/><span className="text-blue-light">Build from there.</span></h2></div><Link to="/contact" className="btn btn-primary">Discuss your needs <ArrowRight size={17}/></Link></div></section>}
  </>
}
