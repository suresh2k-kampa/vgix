import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'IT Staffing', to: '/staffing' },
  { label: 'IT Consulting & Training', to: '/consulting-training' },
  { label: 'Technology Solutions & Industries', to: '/technology-solutions-industries' },
  { label: 'Careers', to: '/careers' },
]

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="nav-wrap container">
        <Link to="/" className="brand" aria-label="VIGX Technologies home">
          <img className="brand-logo" src="/vigx-logo.svg" alt="VIGX Technologies Private Limited" />
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          {links.map(link => <NavLink key={link.to} to={link.to} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>{link.label}</NavLink>)}
          <Link to="/contact" className="btn btn-primary nav-cta">Contact Us <ArrowUpRight size={16}/></Link>
        </nav>
      </div>
    </header>
  )
}
