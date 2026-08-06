import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader.jsx'

const datos = [
  { k: 'Ubicación', v: 'Región Autónoma del Caribe Norte (RACCN), Nicaragua' },
  { k: 'Población', v: '~63,000 habitantes (área urbana)' },
  { k: 'Clima', v: 'Tropical húmedo, 26°C - 32°C' },
  { k: 'Lenguas', v: 'Miskito, Español, Creole, Mayangna' },
  { k: 'Moneda', v: 'Córdoba nicaragüense (NIO)' },
  { k: 'Acceso', v: 'Aéreo (La Costeña) y terrestre desde Managua' },
]

const objetivos = [
  { icon: '🎯', t: 'Promover los destinos', d: 'Visibilizar los principales centros turísticos y recreativos.' },
  { icon: '🪶', t: 'Cultura miskita', d: 'Difundir las tradiciones, lengua y arte del pueblo originario.' },
  { icon: '🔍', t: 'Búsqueda fácil', d: 'Facilitar el filtrado por categoría, ubicación y nombre.' },
  { icon: '🗺️', t: 'Mapas interactivos', d: 'Mostrar la ubicación exacta con OpenStreetMap.' },
  { icon: '🏨', t: 'Hospedaje', d: 'Mostrar la oferta hotelera disponible en la ciudad.' },
  { icon: '🍤', t: 'Gastronomía', d: 'Promover la cocina caribeña típica del Caribe Norte.' },
  { icon: '📅', t: 'Eventos culturales', d: 'Dar a conocer la agenda de festivales y celebraciones.' },
  { icon: '💬', t: 'Comentarios', d: 'Permitir compartir experiencias y reseñas (LocalStorage).' },
  { icon: '🖼️', t: 'Galería fotográfica', d: 'Mostrar imágenes con carrusel y lightbox.' },
  { icon: '🌎', t: 'Visibilidad turística', d: 'Posicionar a Bilwi como destino del Caribe nicaragüense.' },
]

export default function Acerca() {
  return (
    <div className="pt-28 pb-20">
      <div className="container-narrow">
        <SectionHeader
          eyebrow="Acerca del proyecto"
          title="Bilwi Turismo 2026"
          subtitle="Aplicación Web para la Gestión y Promoción de Centros Turísticos y Recreativos en Bilwi, Puerto Cabezas. Proyecto académico universitario."
        />

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card p-8"
          >
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">¿Qué es Bilwi Turismo?</h3>
            <p className="mt-3 text-slate-700 dark:text-slate-200 leading-relaxed">
              Es una plataforma web moderna, intuitiva y atractiva creada para promover los
              destinos turísticos, culturales, gastronómicos y recreativos de Bilwi (Puerto Cabezas).
              Inspirada en plataformas como Airbnb, Booking, Visit Nicaragua y Visit Costa Rica,
              ofrece una experiencia ágil para descubrir el Caribe nicaragüense.
            </p>
            <p className="mt-3 text-slate-700 dark:text-slate-200 leading-relaxed">
              Esta versión utiliza datos simulados en archivos JSON y almacenamiento local del navegador,
              sin servidor ni base de datos, para fines académicos.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card p-8"
          >
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Datos de Bilwi</h3>
            <div className="mt-4 space-y-3">
              {datos.map(d => (
                <div key={d.k} className="flex justify-between gap-3 border-b border-slate-100 dark:border-slate-700 pb-2">
                  <div className="text-sm font-semibold text-slate-600 dark:text-slate-300">{d.k}</div>
                  <div className="text-sm text-slate-800 dark:text-white text-right">{d.v}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-16">
          <SectionHeader eyebrow="Objetivos" title="¿Qué permite hacer la plataforma?" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {objetivos.map((o, i) => (
              <motion.div
                key={o.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 6) * 0.05 }}
                className="card p-5"
              >
                <div className="text-3xl">{o.icon}</div>
                <h4 className="mt-2 font-display font-bold text-lg text-slate-900 dark:text-white">{o.t}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{o.d}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-8">
          <div className="card p-8">
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Tecnologías</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {['HTML5', 'CSS3', 'JavaScript', 'React 18', 'Tailwind CSS', 'Framer Motion', 'Leaflet (OpenStreetMap)', 'Vite'].map(t => (
                <span key={t} className="chip chip-dark">{t}</span>
              ))}
            </div>
            <p className="text-sm text-slate-500 mt-4">
              No utiliza base de datos, ni backend, ni servicios de pago. Toda la información
              está en archivos JSON locales y se almacena estado en <code>localStorage</code>.
            </p>
          </div>

          <div className="card p-8">
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Inspiración visual</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {['Airbnb', 'Booking', 'Visit Nicaragua', 'Visit Costa Rica'].map(t => (
                <span key={t} className="chip chip-dark">{t}</span>
              ))}
            </div>
            <div className="mt-4">
              <div className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Paleta de colores</div>
              <div className="flex gap-3">
                {[
                  { c: 'bg-caribe-500', n: 'Azul Caribe' },
                  { c: 'bg-tropical-500', n: 'Verde Tropical' },
                  { c: 'bg-arena-200', n: 'Arena' },
                  { c: 'bg-white border', n: 'Blanco' },
                ].map(p => (
                  <div key={p.n} className="text-center">
                    <div className={`${p.c} w-12 h-12 rounded-xl shadow-soft`}></div>
                    <div className="text-[10px] mt-1 text-slate-500">{p.n}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
