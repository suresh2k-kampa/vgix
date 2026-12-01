import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const pages = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'IT Staffing', to: '/staffing' },
  { label: 'IT Consulting & Training', to: '/consulting-training' },
  { label: 'Technology Solutions & Industries', to: '/technology-solutions-industries' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact Us', to: '/contact' },
]

export default function PageNavigation() {
  const { pathname } = useLocation()
  const [isAtPageEnd, setIsAtPageEnd] = useState(false)
  const currentIndex = pages.findIndex(page => page.to === pathname)

  useEffect(() => {
    const marker = document.getElementById('page-end-marker')
    if (!marker) return

    const observer = new IntersectionObserver(([entry]) => {
      setIsAtPageEnd(entry.isIntersecting)
    })

    observer.observe(marker)
    return () => observer.disconnect()
  }, [])

  if (currentIndex === -1) return null

  const currentPage = pages[currentIndex]
  const previousPage = pages[currentIndex - 1]
  const nextPage = pages[currentIndex + 1]

  return (
    <nav
      className={`page-navigation${isAtPageEnd ? '' : ' is-hidden'}`}
      aria-label="Previous and next pages"
      aria-hidden={!isAtPageEnd}
    >
      {previousPage
        ? <Link className="page-navigation-link" to={previousPage.to} aria-label={`Previous page: ${previousPage.label}`}><ChevronLeft size={18}/><span>Previous</span></Link>
        : <button className="page-navigation-link" type="button" disabled aria-label="No previous page"><ChevronLeft size={18}/><span>Previous</span></button>}
      <span className="page-navigation-current" aria-live="polite"><strong>{currentPage.label}</strong><small>{currentIndex + 1} / {pages.length}</small></span>
      {nextPage
        ? <Link className="page-navigation-link" to={nextPage.to} aria-label={`Next page: ${nextPage.label}`}><span>Next</span><ChevronRight size={18}/></Link>
        : <button className="page-navigation-link" type="button" disabled aria-label="No next page"><span>Next</span><ChevronRight size={18}/></button>}
    </nav>
  )
}
