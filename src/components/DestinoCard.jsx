import { motion } from 'framer-motion'

export default function DestinoCard({ destino, onClick, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.05 }}
      whileHover={{ y: -6 }}
      className="card group cursor-pointer"
      onClick={onClick}
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={destino.imagen}
          alt={destino.nombre}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="chip bg-white/90 text-caribe-700">{destino.categoria}</span>
        </div>
        {destino.puntuacion && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 text-slate-800 rounded-full px-2.5 py-1 text-xs font-bold">
            ⭐ {destino.puntuacion}
          </div>
        )}
        <div className="absolute bottom-3 left-3 right-3 text-white">
          <h3 className="font-display text-xl font-bold drop-shadow">{destino.nombre}</h3>
          <p className="text-xs text-white/85">📍 {destino.ubicacion}</p>
        </div>
      </div>
      <div className="p-5">
        <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-3">
          {destino.descripcion}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex flex-wrap gap-1">
            {(destino.tags || []).slice(0, 2).map(t => (
              <span key={t} className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">#{t}</span>
            ))}
          </div>
          <button className="text-sm font-semibold text-caribe-600 hover:text-caribe-700 inline-flex items-center gap-1">
            Ver más →
          </button>
        </div>
      </div>
    </motion.div>
  )
}
