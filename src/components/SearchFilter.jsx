import { motion } from 'framer-motion'

export default function SearchFilter({ query, setQuery, categoria, setCategoria, categorias = [], placeholder = 'Buscar...' }) {
  return (
    <div className="rounded-3xl bg-white dark:bg-slate-900 shadow-soft p-4 sm:p-5 border border-slate-100 dark:border-slate-700">
      <div className="flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={placeholder}
            className="w-full rounded-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-caribe-400"
          />
        </div>
      </div>

      {categorias.length > 0 && (
        <div className="flex gap-2 mt-4 flex-wrap">
          {['Todos', ...categorias].map(c => {
            const active = (categoria || 'Todos') === c
            return (
              <motion.button
                key={c}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCategoria(c === 'Todos' ? '' : c)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                  active
                    ? 'bg-caribe-600 text-white shadow-soft'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-caribe-50'
                }`}
              >
                {c}
              </motion.button>
            )
          })}
        </div>
      )}
    </div>
  )
}
