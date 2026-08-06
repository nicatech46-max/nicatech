import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader.jsx'
import SearchFilter from '../components/SearchFilter.jsx'
import MapaInteractivo from '../components/MapaInteractivo.jsx'
import hoteles from '../data/hoteles.json'

export default function Hoteles() {
  const [query, setQuery] = useState('')
  const [categoria, setCategoria] = useState('')

  const categorias = useMemo(() => [...new Set(hoteles.map(h => h.categoria))], [])

  const filtrados = useMemo(() => hoteles.filter(h => {
    const q = query.toLowerCase().trim()
    const matchQ = !q || h.nombre.toLowerCase().includes(q) ||
                   h.ubicacion.toLowerCase().includes(q)
    const matchC = !categoria || h.categoria === categoria
    return matchQ && matchC
  }), [query, categoria])

  return (
    <div className="pt-28 pb-20">
      <div className="container-narrow">
        <SectionHeader
          eyebrow="Hospedaje"
          title="Hoteles de Bilwi"
          subtitle="Encuentra el lugar perfecto para descansar. Hoteles cómodos, modernos y con servicios para todos los presupuestos."
        />

        <SearchFilter
          query={query}
          setQuery={setQuery}
          categoria={categoria}
          setCategoria={setCategoria}
          categorias={categorias}
          placeholder="Buscar hotel..."
        />

        <div className="grid lg:grid-cols-2 gap-6 mt-8">
          {filtrados.map((h, i) => (
            <motion.div
              key={h.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 6) * 0.05 }}
              className="card md:flex overflow-hidden group"
            >
              <div className="md:w-2/5 h-56 md:h-auto overflow-hidden relative">
                <img src={h.imagen} alt={h.nombre} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                <div className="absolute top-3 right-3 bg-white/95 rounded-full px-2.5 py-1 text-xs font-bold text-slate-800">⭐ {h.puntuacion}</div>
              </div>
              <div className="p-5 md:flex-1">
                <div className="chip chip-dark">{h.categoria}</div>
                <h3 className="font-display text-xl font-bold mt-2 text-slate-900 dark:text-white">{h.nombre}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">📍 {h.ubicacion}</p>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 line-clamp-2">{h.descripcion}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {h.servicios.map(s => (
                    <span key={s} className="text-[10px] bg-caribe-50 text-caribe-700 dark:bg-caribe-900/40 dark:text-caribe-200 px-2 py-0.5 rounded-full">{s}</span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-slate-500">Desde</div>
                    <div className="font-display text-lg font-bold text-tropical-600">{h.precio}</div>
                  </div>
                  <a href={`tel:${h.telefono}`} className="btn-secondary text-sm py-2 px-4">
                    📞 Reservar
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filtrados.length === 0 && (
          <div className="text-center py-14 text-slate-500">No se encontraron hoteles.</div>
        )}

        <div className="mt-16">
          <SectionHeader eyebrow="Ubicación" title="Mapa de hoteles" />
          <MapaInteractivo destinos={filtrados.length ? filtrados : hoteles} />
        </div>
      </div>
    </div>
  )
}
