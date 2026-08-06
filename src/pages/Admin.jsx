import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader.jsx'
import destinos from '../data/destinos.json'
import hoteles from '../data/hoteles.json'
import restaurantes from '../data/restaurantes.json'
import eventos from '../data/eventos.json'
import { useComentarios } from '../components/Comentarios.jsx'

function StatCard({ icon, label, value, color, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.05 }}
      className={`card p-6 border-l-4 ${color}`}
    >
      <div className="text-3xl">{icon}</div>
      <div className="text-3xl font-display font-extrabold mt-2 text-slate-900 dark:text-white">{value}</div>
      <div className="text-xs uppercase tracking-wider text-slate-500 mt-1">{label}</div>
    </motion.div>
  )
}

export default function Admin() {
  const { comentarios } = useComentarios()
  const promedio = comentarios.length
    ? (comentarios.reduce((s, c) => s + (c.calificacion || 0), 0) / comentarios.length).toFixed(1)
    : '—'

  const stats = [
    { icon: '📍', label: 'Destinos', value: destinos.length, color: 'border-caribe-500' },
    { icon: '🏨', label: 'Hoteles', value: hoteles.length, color: 'border-tropical-500' },
    { icon: '🍤', label: 'Restaurantes', value: restaurantes.length, color: 'border-arena-500' },
    { icon: '📅', label: 'Eventos', value: eventos.length, color: 'border-pink-500' },
    { icon: '💬', label: 'Comentarios', value: comentarios.length, color: 'border-indigo-500' },
    { icon: '⭐', label: 'Calificación promedio', value: promedio, color: 'border-amber-500' },
  ]

  const porCategoria = destinos.reduce((acc, d) => {
    acc[d.categoria] = (acc[d.categoria] || 0) + 1
    return acc
  }, {})
  const maxCat = Math.max(...Object.values(porCategoria))

  return (
    <div className="pt-28 pb-20">
      <div className="container-narrow">
        <SectionHeader
          eyebrow="Académico"
          title="Panel administrativo simulado"
          subtitle="Dashboard con métricas obtenidas a partir de los archivos JSON locales. No requiere base de datos."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {stats.map((s, i) => <StatCard key={s.label} i={i} {...s} />)}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mt-10">
          <div className="card p-6">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">Destinos por categoría</h3>
            <div className="mt-4 space-y-3">
              {Object.entries(porCategoria).map(([cat, n]) => (
                <div key={cat}>
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">{cat}</span>
                    <span className="text-slate-500">{n}</span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mt-1">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(n / maxCat) * 100}%` }}
                      transition={{ duration: 0.8 }}
                      className="h-full bg-gradient-to-r from-caribe-400 to-caribe-700"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">Últimos comentarios</h3>
            <div className="mt-4 space-y-3 max-h-80 overflow-y-auto">
              {comentarios.slice(0, 8).map(c => (
                <div key={c.id} className="rounded-xl bg-slate-50 dark:bg-slate-800 p-3">
                  <div className="flex items-center justify-between">
                    <div className="font-semibold text-sm text-slate-800 dark:text-white">{c.nombre}</div>
                    <div className="text-arena-400 text-xs">{'★'.repeat(c.calificacion)}</div>
                  </div>
                  <div className="text-xs text-caribe-700 dark:text-caribe-300 mt-0.5">{c.destinoNombre}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{c.comentario}</p>
                </div>
              ))}
              {comentarios.length === 0 && (
                <div className="text-center text-slate-500 py-6 text-sm">Sin comentarios registrados.</div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 card p-6 overflow-x-auto">
          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-4">Top destinos por puntuación</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 border-b border-slate-200 dark:border-slate-700">
                <th className="py-2">#</th>
                <th className="py-2">Destino</th>
                <th className="py-2">Categoría</th>
                <th className="py-2">Ubicación</th>
                <th className="py-2 text-right">Puntuación</th>
              </tr>
            </thead>
            <tbody>
              {[...destinos].sort((a, b) => b.puntuacion - a.puntuacion).slice(0, 8).map((d, i) => (
                <tr key={d.id} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="py-3 text-slate-500">{i + 1}</td>
                  <td className="py-3 font-semibold text-slate-800 dark:text-white">{d.nombre}</td>
                  <td className="py-3 text-slate-600 dark:text-slate-300">{d.categoria}</td>
                  <td className="py-3 text-slate-600 dark:text-slate-300">{d.ubicacion}</td>
                  <td className="py-3 text-right text-arena-500 font-bold">⭐ {d.puntuacion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
