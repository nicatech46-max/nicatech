import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Carrusel({ imagenes = [], auto = true, intervalo = 4000, height = 420 }) {
  const [i, setI] = useState(0)
  const len = imagenes.length

  useEffect(() => {
    if (!auto || len < 2) return
    const id = setInterval(() => setI(prev => (prev + 1) % len), intervalo)
    return () => clearInterval(id)
  }, [auto, intervalo, len])

  if (len === 0) return null

  return (
    <div className="relative rounded-3xl overflow-hidden shadow-card" style={{ height }}>
      <AnimatePresence mode="wait">
        <motion.img
          key={i}
          src={imagenes[i].src || imagenes[i]}
          alt={imagenes[i].alt || `Imagen ${i + 1}`}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

      {imagenes[i].caption && (
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <div className="text-lg font-bold drop-shadow">{imagenes[i].caption}</div>
        </div>
      )}

      <button
        onClick={() => setI((i - 1 + len) % len)}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 grid place-items-center rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-soft"
        aria-label="Anterior"
      >‹</button>
      <button
        onClick={() => setI((i + 1) % len)}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 grid place-items-center rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-soft"
        aria-label="Siguiente"
      >›</button>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
        {imagenes.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            className={`h-2 rounded-full transition-all ${idx === i ? 'w-6 bg-white' : 'w-2 bg-white/50'}`}
            aria-label={`Ir a ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
