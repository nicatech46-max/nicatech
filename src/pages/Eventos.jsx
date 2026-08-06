import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader.jsx'
import SearchFilter from '../components/SearchFilter.jsx'
import eventos from '../data/eventos.json'

function formatFecha(fecha) {
  try {
    const d = new Date(fecha + 'T00:00:00')
    return d.toLocaleDateString('es-NI', { day: '2-digit', month: 'long', year: 'numeric' })
  } catch (e) { return fecha }
}

export default function Eventos() {
  const [query, setQuery] = useState('')
  const [categoria, setCategoria] = useState('')

  const categorias = useMemo(() => [...new Set(eventos.map(e => e.categoria))], [])

  const filtrados = useMemo(() => eventos
    .filter(e => {
      const q = query.toLowerCase().trim()
      const matchQ = !q || e.nombre.toLowerCase().includes(q) ||
                     e.descripcion.toLowerCase().includes(q) ||
                     (e.tags || []).some(t => t.toLowerCase().includes(q))
      const matchC = !categoria || e.categoria === categoria
      return matchQ && matchC
    })
    .sort((a, b) => new Date(a.fecha) - new Date(b.fecha)),
  [query, categoria])

  return (
    <div className="pt-28 pb-20">
      <div className="container-narrow">
        <SectionHeader
          eyebrow="Agenda 2026"
          title="Eventos culturales y recreativos"
          subtitle="Vive todo lo que Bilwi tiene para ofrecer: festivales, ferias, conciertos y celebraciones tradicionales."
        />

        <SearchFilter
          query={query}
          setQuery={setQuery}
          categoria={categoria}
          setCategoria={setCategoria}
          categorias={categorias}
          placeholder="Buscar evento, festival, feria..."
        />

        <div className="mt-8 space-y-6">
          {filtrados.map((e, i) => (
            <motion.div
              key={e.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.05 }}
              className="card md:flex overflow-hidden"
            >
              <div className="md:w-1/3 h-56 md:h-auto overflow-hidden relative">
                <img src={e.imagen} alt={e.nombre} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 chip bg-white/95 text-caribe-700">{e.categoria}</div>
              </div>
              <div className="p-5 md:flex-1 md:flex md:flex-col md:justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">{e.nombre}</h3>
                  <div className="text-sm text-slate-500 mt-1">
                    📅 {formatFecha(e.fecha)} · 🕐 {e.hora}
                  </div>
                  <div className="text-sm text-slate-500 mt-0.5">📍 {e.ubicacion}</div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-3">{e.descripcion}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {(e.tags || []).map(t => (
                    <span key={t} className="text-[10px] bg-tropical-50 text-tropical-700 dark:bg-tropical-900/40 dark:text-tropical-200 px-2 py-0.5 rounded-full">#{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filtrados.length === 0 && (
          <div className="text-center py-14 text-slate-500">No se encontraron eventos.</div>
        )}
      </div>
    </div>
  )
}
