import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import SectionHeader from '../components/SectionHeader.jsx'
import DestinoCard from '../components/DestinoCard.jsx'
import SearchFilter from '../components/SearchFilter.jsx'
import MapaInteractivo from '../components/MapaInteractivo.jsx'
import Modal from '../components/Modal.jsx'
import DestinoDetalle from '../components/DestinoDetalle.jsx'
import destinos from '../data/destinos.json'

export default function Destinos() {
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const [categoria, setCategoria] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    const q = params.get('q')
    if (q) setQuery(q)
  }, [params])

  const categorias = useMemo(() => [...new Set(destinos.map(d => d.categoria))], [])

  const filtrados = useMemo(() => {
    return destinos.filter(d => {
      const q = query.toLowerCase().trim()
      const matchQ = !q || d.nombre.toLowerCase().includes(q) ||
                     d.ubicacion.toLowerCase().includes(q) ||
                     d.categoria.toLowerCase().includes(q) ||
                     (d.tags || []).some(t => t.toLowerCase().includes(q))
      const matchC = !categoria || d.categoria === categoria
      return matchQ && matchC
    })
  }, [query, categoria])

  return (
    <div className="pt-28 pb-20">
      <div className="container-narrow">
        <SectionHeader
          eyebrow="Destinos"
          title="Centros turísticos y recreativos de Bilwi"
          subtitle="Filtra por categoría, busca por nombre o explora en el mapa los principales puntos de interés."
        />

        <SearchFilter
          query={query}
          setQuery={setQuery}
          categoria={categoria}
          setCategoria={setCategoria}
          categorias={categorias}
          placeholder="Buscar destino, playa, museo..."
        />

        <div className="mt-6 text-sm text-slate-600 dark:text-slate-300">
          Mostrando <strong>{filtrados.length}</strong> de {destinos.length} destinos
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {filtrados.map((d, i) => (
            <DestinoCard key={d.id} destino={d} index={i} onClick={() => setSelected(d)} />
          ))}
        </div>

        {filtrados.length === 0 && (
          <div className="text-center py-14 text-slate-500">
            🌊 No encontramos resultados. Intenta con otra búsqueda.
          </div>
        )}

        <div className="mt-16">
          <SectionHeader eyebrow="Mapa" title="Ubicaciones en Bilwi" />
          <MapaInteractivo destinos={filtrados.length ? filtrados : destinos} />
        </div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)}>
        <DestinoDetalle destino={selected} />
      </Modal>
    </div>
  )
}
