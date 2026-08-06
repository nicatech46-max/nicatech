import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Hero() {
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  const onSearch = (e) => {
    e.preventDefault()
    navigate(`/destinos?q=${encodeURIComponent(q)}`)
  }

  return (
    <section className="relative min-h-[100vh] flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(./images/muelle-de-puerto-cabeza.jpg)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-caribe-900/70 via-caribe-800/40 to-slate-950/85" />

      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ backgroundPositionX: ['0%', '100%'] }}
        transition={{ duration: 40, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
        style={{
          background: 'radial-gradient(800px circle at 80% 30%, rgba(255,209,102,0.25), transparent 60%)',
        }}
      />

      <div className="container-narrow relative z-10 pt-28 pb-16 text-white">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <span className="chip bg-white/15 text-white border border-white/20 backdrop-blur">
            🌴 Costa Caribe Norte · Nicaragua
          </span>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] mt-4">
            Descubre <span className="text-arena-300">Bilwi</span>,
            <br /> el alma del <span className="text-tropical-300">Caribe</span> nicaragüense
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-white/85 max-w-2xl">
            Playas, cultura miskita, gastronomía caribeña y experiencias únicas
            en Puerto Cabezas. Una guía moderna para vivir Bilwi 2026.
          </p>

          <form onSubmit={onSearch} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-xl">
            <div className="relative min-w-0 flex-1">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
              <input
                value={q}
                onChange={e => setQ(e.target.value)}
                type="text"
                placeholder="¿Qué quieres descubrir? Playa, museo, hotel..."
                className="w-full max-w-full rounded-full pl-11 pr-4 py-3.5 bg-white/95 text-slate-800 placeholder-slate-400 shadow-soft focus:outline-none focus:ring-2 focus:ring-arena-300"
              />
            </div>
            <button type="submit" className="btn-primary">
              Explorar Destinos →
            </button>
          </form>

          <div className="mt-12 grid grid-cols-3 gap-2 sm:gap-6 max-w-lg">
            {[
              { n: '10+', l: 'Destinos' },
              { n: '9', l: 'Restaurantes' },
              { n: '5', l: 'Hoteles' },
            ].map(({ n, l }) => (
              <motion.div
                key={l}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="min-w-0 text-center sm:text-left"
              >
                <div className="font-display text-3xl sm:text-4xl font-extrabold text-arena-300">{n}</div>
                <div className="text-[10px] sm:text-sm text-white/70 uppercase tracking-normal sm:tracking-wider">{l}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80 text-xs"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        ↓ Desliza para explorar
      </motion.div>
    </section>
  )
}
