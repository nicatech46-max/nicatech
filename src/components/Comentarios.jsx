import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import seed from '../data/comentarios.json'

const STORAGE_KEY = 'bilwi-comentarios'

function loadAll() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) {}
  return seed
}

function saveAll(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

export function useComentarios() {
  const [comentarios, setComentarios] = useState(loadAll)
  useEffect(() => { saveAll(comentarios) }, [comentarios])

  const agregar = (nuevo) => {
    setComentarios(prev => [{ ...nuevo, id: Date.now() }, ...prev])
  }
  const eliminar = (id) => setComentarios(prev => prev.filter(c => c.id !== id))

  return { comentarios, agregar, eliminar }
}

export default function Comentarios({ destinoId, destinoNombre }) {
  const { comentarios, agregar } = useComentarios()
  const [nombre, setNombre] = useState('')
  const [texto, setTexto] = useState('')
  const [rating, setRating] = useState(5)

  const lista = comentarios.filter(c => c.destinoId === destinoId)

  const submit = (e) => {
    e.preventDefault()
    if (!nombre.trim() || !texto.trim()) return
    agregar({
      destinoId,
      destinoNombre,
      nombre: nombre.trim(),
      comentario: texto.trim(),
      calificacion: rating,
      fecha: new Date().toISOString().slice(0, 10)
    })
    setNombre('')
    setTexto('')
    setRating(5)
  }

  return (
    <div>
      <form onSubmit={submit} className="rounded-2xl bg-slate-50 dark:bg-slate-800 p-4 sm:p-5 mb-5">
        <div className="font-semibold text-slate-800 dark:text-white mb-3">Comparte tu experiencia</div>
        <div className="grid sm:grid-cols-2 gap-3">
          <input
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            placeholder="Tu nombre"
            className="input-field"
            required
          />
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-600 dark:text-slate-300">Calificación:</span>
            {[1,2,3,4,5].map(n => (
              <button
                type="button"
                key={n}
                onClick={() => setRating(n)}
                className={`text-2xl ${n <= rating ? 'text-arena-400' : 'text-slate-300 dark:text-slate-600'}`}
                aria-label={`${n} estrellas`}
              >
                ★
              </button>
            ))}
          </div>
        </div>
        <textarea
          value={texto}
          onChange={e => setTexto(e.target.value)}
          rows={3}
          placeholder="Escribe tu comentario..."
          className="input-field mt-3 rounded-2xl"
          required
        />
        <button type="submit" className="btn-primary mt-3">Publicar comentario</button>
      </form>

      <AnimatePresence>
        {lista.length === 0 ? (
          <div className="text-center py-8 text-slate-500 dark:text-slate-400">
            🌊 Sé el primero en compartir tu experiencia.
          </div>
        ) : (
          lista.map(c => (
            <motion.div
              key={c.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="rounded-2xl border border-slate-200 dark:border-slate-700 p-4 mb-3"
            >
              <div className="flex items-center justify-between">
                <div className="font-semibold text-slate-800 dark:text-white">{c.nombre}</div>
                <div className="text-arena-400">{'★'.repeat(c.calificacion)}{'☆'.repeat(5 - c.calificacion)}</div>
              </div>
              <div className="text-xs text-slate-500 mt-0.5">{c.fecha}</div>
              <p className="mt-2 text-slate-700 dark:text-slate-200 text-sm">{c.comentario}</p>
            </motion.div>
          ))
        )}
      </AnimatePresence>
    </div>
  )
}
