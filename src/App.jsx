import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Staffing from './pages/Staffing'
import Careers from './pages/Careers'
import Contact from './pages/Contact'
import ConsultingTraining from './pages/ConsultingTraining'
import TechnologyIndustries from './pages/TechnologyIndustries'
import PageNavigation from './components/PageNavigation'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Navigate to="/technology-solutions-industries" replace />} />
          <Route path="/staffing" element={<Staffing />} />
          <Route path="/consulting-training" element={<ConsultingTraining />} />
          <Route path="/consulting" element={<Navigate to="/consulting-training" replace />} />
          <Route path="/training" element={<Navigate to="/consulting-training" replace />} />
          <Route path="/technology-solutions-industries" element={<TechnologyIndustries />} />
          <Route path="/technology-solutions" element={<Navigate to="/technology-solutions-industries" replace />} />
          <Route path="/industries" element={<Navigate to="/technology-solutions-industries" replace />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <div id="page-end-marker" aria-hidden="true" />
      <PageNavigation />
    </>
  )
}
