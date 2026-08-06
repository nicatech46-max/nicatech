import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../context/ThemeContext.jsx'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/destinos', label: 'Destinos' },
  { to: '/gastronomia', label: 'Gastronomía' },
  { to: '/hoteles', label: 'Hoteles' },
  { to: '/cultura', label: 'Cultura' },
  { to: '/eventos', label: 'Eventos' },
  { to: '/galeria', label: 'Galería' },
  { to: '/acerca', label: 'Acerca' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { dark, toggle } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
      scrolled ? 'glass shadow-soft' : 'bg-transparent'
    }`}>
      <div className="container-narrow flex items-center justify-between gap-2 h-16 sm:h-20">
        <Link to="/" className="flex min-w-0 items-center gap-2 group">
          <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-xl bg-gradient-to-br from-caribe-400 to-caribe-700 grid place-items-center text-white font-extrabold shadow-soft group-hover:scale-105 transition">
            B
          </div>
          <div className="min-w-0 leading-tight">
            <div className={`font-display font-extrabold text-base sm:text-lg whitespace-nowrap ${scrolled ? 'text-slate-900 dark:text-white' : 'text-white drop-shadow'}`}>
              Bilwi Turismo
            </div>
            <div className={`hidden min-[360px]:block text-[9px] sm:text-[10px] uppercase tracking-wider sm:tracking-widest whitespace-nowrap ${scrolled ? 'text-caribe-700 dark:text-caribe-300' : 'text-arena-100'}`}>
              Caribe Nicaragüense
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `px-3 py-2 rounded-full text-sm font-semibold transition ${
                  isActive
                    ? 'bg-caribe-600 text-white shadow-soft'
                    : scrolled
                      ? 'text-slate-700 dark:text-slate-200 hover:bg-caribe-50 dark:hover:bg-slate-800'
                      : 'text-white hover:bg-white/15'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            onClick={toggle}
            aria-label="Cambiar tema"
            className={`w-10 h-10 grid place-items-center rounded-full transition ${
              scrolled ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-100 hover:bg-caribe-50' : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            {dark ? '☀️' : '🌙'}
          </button>
          <button
            onClick={() => setOpen(o => !o)}
            aria-label="Menú"
            className={`lg:hidden w-10 h-10 grid place-items-center rounded-full transition ${
              scrolled ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-100' : 'bg-white/15 text-white'
            }`}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass shadow-soft border-t border-white/30"
          >
            <div className="container-narrow flex flex-col py-3">
              {links.map(l => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-sm font-semibold ${
                      isActive ? 'bg-caribe-600 text-white' : 'text-slate-800 dark:text-slate-100 hover:bg-caribe-50 dark:hover:bg-slate-800'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
