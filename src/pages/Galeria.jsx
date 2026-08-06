import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from '../components/SectionHeader.jsx'
import Carrusel from '../components/Carrusel.jsx'

const galeria = [
  { src: './images/muelle-de-puerto-cabeza.jpg', titulo: 'Muelle de Bilwi', cat: 'Cultura' },
  { src: './images/malecon.jpg', titulo: 'Malecón al atardecer', cat: 'Paisaje' },
  { src: './images/paraiso.jpg', titulo: 'Costa del Paraíso', cat: 'Naturaleza' },
  { src: './images/mirador-el-paraiso.jpg', titulo: 'Mirador El Paraíso', cat: 'Naturaleza' },
  { src: './images/mirador-el-paraiso-barrio-el-paraiso.jpg', titulo: 'Vista desde el barrio El Paraíso', cat: 'Paisaje' },
  { src: './images/casa-museo-judith-kain.jpg', titulo: 'Casa Museo Judith Kain', cat: 'Cultura' },
  { src: './images/centro-recreativo-las-vegas.jpg', titulo: 'Centro Recreativo Las Vegas', cat: 'Recreación' },
  { src: './images/hotel-liwa-mairin.jpg', titulo: 'Hotel Liwa Mairin', cat: 'Hospedaje' },
  { src: './images/hotel-diwas.jpg', titulo: 'Hotel Diwas', cat: 'Hospedaje' },
  { src: './images/hotel-crisvi.jpg', titulo: 'Hotel Crisvi', cat: 'Hospedaje' },
  { src: './images/restaurante-membreno.jpg', titulo: 'Restaurante Membreño', cat: 'Gastronomía' },
  { src: './images/restaurante-delicias-caribenas.jpg', titulo: 'Delicias Caribeñas', cat: 'Gastronomía' },
  { src: './images/ohana.jpg', titulo: 'Ohana Restaurant', cat: 'Gastronomía' },
  { src: './images/tranquilo-louger.jpg', titulo: 'Tranquilo Lounger', cat: 'Gastronomía' },
  { src: './images/coffe-monger.jpg', titulo: 'Coffee Monger', cat: 'Gastronomía' },
  { src: './images/wachiz-pizza.jpg', titulo: 'Wachiz Pizza', cat: 'Gastronomía' },
  { src: './images/guanacaste.jpg', titulo: 'Restaurante Guanacaste', cat: 'Gastronomía' },
  { src: './images/heladeria-b-y-s.jpg', titulo: 'Heladería B y S', cat: 'Gastronomía' },
  { src: './images/esquina-del-sabor.jpg', titulo: 'Esquina del Sabor', cat: 'Gastronomía' },
  { src: './images/hotel-y-restaurante-naty.jpg', titulo: 'Hotel y Restaurante Naty', cat: 'Hospedaje' },
  { src: './images/hotel-y-supermercado-monter.jpg', titulo: 'Hotel Monter', cat: 'Hospedaje' },
]

const categorias = ['Todas', ...new Set(galeria.map(g => g.cat))]

const destacados = [
  { src: './images/muelle-de-puerto-cabeza.jpg', caption: 'El muelle de Bilwi, ícono de Puerto Cabezas' },
  { src: './images/malecon.jpg', caption: 'Malecón, paseo costero junto al Caribe' },
  { src: './images/paraiso.jpg', caption: 'Atardecer caribeño en El Paraíso' },
  { src: './images/mirador-el-paraiso.jpg', caption: 'Mirador El Paraíso, vista panorámica' },
  { src: './images/centro-recreativo-las-vegas.jpg', caption: 'Centro Recreativo Las Vegas' },
]

export default function Galeria() {
  const [cat, setCat] = useState('Todas')
  const [lightbox, setLightbox] = useState(null)

  const list = cat === 'Todas' ? galeria : galeria.filter(g => g.cat === cat)

  return (
    <div className="pt-28 pb-20">
      <div className="container-narrow">
        <SectionHeader
          eyebrow="Multimedia"
          title="Galería fotográfica de Bilwi"
          subtitle="Imágenes que capturan la esencia caribeña, su gente, sabores y paisajes."
        />

        <div className="mb-8">
          <Carrusel imagenes={destacados} height={420} />
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {categorias.map(c => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                cat === c
                  ? 'bg-caribe-600 text-white shadow-soft'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-caribe-50'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {list.map((g, i) => (
            <motion.button
              key={g.src}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: (i % 9) * 0.04 }}
              onClick={() => setLightbox(g)}
              className="group relative rounded-2xl overflow-hidden h-64 shadow-soft"
            >
              <img src={g.src} alt={g.titulo} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white text-left">
                <div className="chip bg-white/20 backdrop-blur text-white border border-white/20">{g.cat}</div>
                <div className="mt-1 font-semibold">{g.titulo}</div>
              </div>
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {lightbox && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-50 grid place-items-center p-4"
              onClick={() => setLightbox(null)}
            >
              <motion.img
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                src={lightbox.src}
                alt={lightbox.titulo}
                className="max-h-[88vh] max-w-full rounded-2xl shadow-card"
                onClick={e => e.stopPropagation()}
              />
              <button onClick={() => setLightbox(null)} className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/15 text-white grid place-items-center">✕</button>
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white bg-black/50 px-4 py-2 rounded-full text-sm">
                {lightbox.titulo}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
