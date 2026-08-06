import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'
import Home from './pages/Home.jsx'
import Destinos from './pages/Destinos.jsx'
import Gastronomia from './pages/Gastronomia.jsx'
import Hoteles from './pages/Hoteles.jsx'
import Cultura from './pages/Cultura.jsx'
import Eventos from './pages/Eventos.jsx'
import Galeria from './pages/Galeria.jsx'
import Acerca from './pages/Acerca.jsx'
import Admin from './pages/Admin.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destinos" element={<Destinos />} />
          <Route path="/gastronomia" element={<Gastronomia />} />
          <Route path="/hoteles" element={<Hoteles />} />
          <Route path="/cultura" element={<Cultura />} />
          <Route path="/eventos" element={<Eventos />} />
          <Route path="/galeria" element={<Galeria />} />
          <Route path="/acerca" element={<Acerca />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
