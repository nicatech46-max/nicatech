import { useEffect, useState } from 'react'
import Comentarios from './Comentarios.jsx'

export default function DestinoDetalle({ destino }) {
  const [tab, setTab] = useState('info')
  if (!destino) return null

  return (
    <div>
      <div className="relative h-64 sm:h-80 overflow-hidden rounded-t-3xl">
        <img src={destino.imagen} alt={destino.nombre} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-4 left-5 right-5 text-white">
          <span className="chip bg-white/90 text-caribe-700 mb-2">{destino.categoria}</span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold drop-shadow">{destino.nombre}</h2>
          <p className="text-sm text-white/85 mt-1">📍 {destino.ubicacion} · ⭐ {destino.puntuacion}</p>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <div className="flex gap-2 mb-5 border-b border-slate-200 dark:border-slate-700">
          {['info', 'detalles', 'comentarios'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 text-sm font-semibold border-b-2 -mb-px transition ${
                tab === t
                  ? 'border-caribe-600 text-caribe-700 dark:text-caribe-300'
                  : 'border-transparent text-slate-500 hover:text-caribe-600'
              }`}
            >
              {t === 'info' ? 'Información' : t === 'detalles' ? 'Detalles' : 'Comentarios'}
            </button>
          ))}
        </div>

        {tab === 'info' && (
          <div>
            <p className="text-slate-700 dark:text-slate-200 leading-relaxed">{destino.descripcion}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {(destino.tags || []).map(t => (
                <span key={t} className="chip chip-dark">#{t}</span>
              ))}
            </div>
          </div>
        )}

        {tab === 'detalles' && (
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <Field label="Horario" value={destino.horario} icon="🕒" />
            <Field label="Precio" value={destino.precio} icon="💰" />
            <Field label="Ubicación" value={destino.ubicacion} icon="📍" />
            <Field label="Categoría" value={destino.categoria} icon="🏷️" />
            {destino.coordenadas && (
              <Field label="Coordenadas" value={`${destino.coordenadas[0]}, ${destino.coordenadas[1]}`} icon="🗺️" />
            )}
            <Field label="Puntuación" value={`${destino.puntuacion} / 5`} icon="⭐" />
          </div>
        )}

        {tab === 'comentarios' && (
          <Comentarios destinoId={destino.id} destinoNombre={destino.nombre} />
        )}
      </div>
    </div>
  )
}

function Field({ label, value, icon }) {
  return (
    <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-4">
      <div className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">{icon} {label}</div>
      <div className="mt-1 font-semibold text-slate-800 dark:text-white">{value || '—'}</div>
    </div>
  )
}
