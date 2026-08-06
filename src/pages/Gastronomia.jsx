import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader.jsx'
import SearchFilter from '../components/SearchFilter.jsx'
import gastronomia from '../data/gastronomia.json'
import restaurantes from '../data/restaurantes.json'

export default function Gastronomia() {
  const [query, setQuery] = useState('')
  const [tipo, setTipo] = useState('')

  const tipos = useMemo(() => [...new Set(restaurantes.map(r => r.tipo))], [])

  const filtrados = useMemo(() => restaurantes.filter(r => {
    const q = query.toLowerCase().trim()
    const matchQ = !q || r.nombre.toLowerCase().includes(q) ||
                   r.tipo.toLowerCase().includes(q) ||
                   r.ubicacion.toLowerCase().includes(q)
    const matchT = !tipo || r.tipo === tipo
    return matchQ && matchT
  }), [query, tipo])

  return (
    <div className="pt-28 pb-20">
      <div className="container-narrow">
        <SectionHeader
          eyebrow="Sabores del Caribe"
          title="Gastronomía típica de Bilwi"
          subtitle="Descubre los platos emblemáticos de la Costa Caribe Norte y los mejores restaurantes para disfrutarlos."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gastronomia.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="card overflow-hidden"
            >
              <div className="h-52 overflow-hidden">
                <img src={p.imagen} alt={p.nombre} className="w-full h-full object-cover hover:scale-110 transition duration-700" />
              </div>
              <div className="p-5">
                <div className="chip chip-dark">{p.origen}</div>
                <h3 className="font-display text-xl font-bold mt-2 text-slate-900 dark:text-white">{p.nombre}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">{p.descripcion}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {p.ingredientes.slice(0, 4).map(ing => (
                    <span key={ing} className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      • {ing}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20">
          <SectionHeader
            eyebrow="Dónde comer"
            title="Restaurantes recomendados"
            subtitle="Lugares con buena reputación, comida deliciosa y ambiente acogedor en toda la ciudad."
          />

          <SearchFilter
            query={query}
            setQuery={setQuery}
            categoria={tipo}
            setCategoria={setTipo}
            categorias={tipos}
            placeholder="Buscar restaurante, café, bar..."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {filtrados.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 6) * 0.05 }}
                className="card overflow-hidden group"
              >
                <div className="relative h-52 overflow-hidden">
                  <img src={r.imagen} alt={r.nombre} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                  <div className="absolute top-3 right-3 bg-white/95 rounded-full px-2.5 py-1 text-xs font-bold text-slate-800">⭐ {r.puntuacion}</div>
                  <div className="absolute top-3 left-3 chip bg-white/90 text-caribe-700">{r.tipo}</div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{r.nombre}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">📍 {r.ubicacion}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 line-clamp-2">{r.descripcion}</p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {r.platos.slice(0, 3).map(pl => (
                      <span key={pl} className="text-[10px] bg-arena-100 text-arena-800 dark:bg-arena-900/30 dark:text-arena-200 px-2 py-0.5 rounded-full">{pl}</span>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="font-semibold text-tropical-600">{r.precio}</span>
                    <span className="text-slate-500 text-xs">🕒 {r.horario}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filtrados.length === 0 && (
            <div className="text-center py-14 text-slate-500">No se encontraron restaurantes.</div>
          )}
        </div>
      </div>
    </div>
  )
}
