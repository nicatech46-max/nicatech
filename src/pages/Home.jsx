import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Hero from '../components/Hero.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import DestinoCard from '../components/DestinoCard.jsx'
import MapaInteractivo from '../components/MapaInteractivo.jsx'
import destinos from '../data/destinos.json'
import eventos from '../data/eventos.json'
import gastronomia from '../data/gastronomia.json'
import { useState } from 'react'
import Modal from '../components/Modal.jsx'
import DestinoDetalle from '../components/DestinoDetalle.jsx'

export default function Home() {
  const [selected, setSelected] = useState(null)
  const destacados = destinos.slice(0, 6)
  const proximosEventos = eventos.slice(0, 3)

  return (
    <>
      <Hero />

      <section className="py-20 container-narrow">
        <SectionHeader
          eyebrow="Lo más visitado"
          title="Destinos turísticos imperdibles"
          subtitle="Lugares mágicos que reflejan la esencia caribeña, la cultura miskita y la belleza natural de la Costa Atlántica Norte de Nicaragua."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destacados.map((d, i) => (
            <DestinoCard key={d.id} destino={d} index={i} onClick={() => setSelected(d)} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/destinos" className="btn-primary">Ver todos los destinos</Link>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-caribe-50 via-white to-tropical-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
        <div className="container-narrow">
          <SectionHeader
            eyebrow="Cultura viva"
            title="La esencia miskita del Caribe"
            subtitle="Una cultura ancestral que late en cada esquina de Bilwi. Conoce sus tradiciones, lengua, música y artesanía."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '👑', title: 'King Pulanka', text: 'La fiesta tradicional más importante del pueblo miskito.' },
              { icon: '🥥', title: 'Sabor caribeño', text: 'Rondón, pan de coco y mariscos frescos del Atlántico.' },
              { icon: '🌊', title: 'Mar Caribe', text: 'Playas tranquilas, cayos paradisíacos y atardeceres únicos.' }
            ].map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-6 text-center"
              >
                <div className="text-5xl mb-3 animate-floaty inline-block">{f.icon}</div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">{f.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">{f.text}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/cultura" className="btn-secondary">Explorar cultura miskita</Link>
          </div>
        </div>
      </section>

      <section className="py-20 container-narrow">
        <SectionHeader
          eyebrow="Mapa interactivo"
          title="Ubica los destinos de Bilwi"
          subtitle="Visualiza la ubicación exacta de cada centro turístico, restaurante y hotel en el mapa de OpenStreetMap."
        />
        <MapaInteractivo destinos={destinos} />
      </section>

      <section className="py-20 bg-arena-50 dark:bg-slate-900">
        <div className="container-narrow">
          <SectionHeader
            eyebrow="Sabores"
            title="Gastronomía caribeña"
            subtitle="Una explosión de sabores donde el coco, los mariscos y las especias se unen para crear platos inolvidables."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {gastronomia.slice(0, 3).map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card overflow-hidden"
              >
                <div className="h-48 overflow-hidden">
                  <img src={p.imagen} alt={p.nombre} className="w-full h-full object-cover hover:scale-110 transition duration-700" />
                </div>
                <div className="p-5">
                  <div className="chip chip-dark">{p.origen}</div>
                  <h3 className="font-display text-xl font-bold mt-2 text-slate-900 dark:text-white">{p.nombre}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 line-clamp-3">{p.descripcion}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/gastronomia" className="btn-primary">Ver toda la gastronomía</Link>
          </div>
        </div>
      </section>

      <section className="py-20 container-narrow">
        <SectionHeader
          eyebrow="Agenda"
          title="Próximos eventos en Bilwi"
          subtitle="Festivales, ferias y celebraciones que llenan de color y música la ciudad."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {proximosEventos.map((e, i) => (
            <motion.div
              key={e.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card overflow-hidden group"
            >
              <div className="h-44 overflow-hidden">
                <img src={e.imagen} alt={e.nombre} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
              </div>
              <div className="p-5">
                <div className="chip chip-dark">{e.categoria}</div>
                <h3 className="font-display text-lg font-bold mt-2 text-slate-900 dark:text-white">{e.nombre}</h3>
                <div className="text-sm text-slate-500 mt-1">📅 {e.fecha} · 🕐 {e.hora}</div>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 line-clamp-2">{e.descripcion}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/eventos" className="btn-secondary">Ver agenda completa</Link>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-caribe-700 to-caribe-900 text-white">
        <div className="container-narrow text-center">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold">¿Listo para vivir Bilwi?</h2>
          <p className="mt-4 text-white/85 max-w-2xl mx-auto">
            Explora nuestra galería, lee comentarios reales y planifica tu próxima
            aventura caribeña en Puerto Cabezas.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Link to="/galeria" className="btn-secondary">Ver galería</Link>
            <Link to="/acerca" className="btn-outline">Acerca de Bilwi</Link>
          </div>
        </div>
      </section>

      <Modal open={!!selected} onClose={() => setSelected(null)}>
        <DestinoDetalle destino={selected} />
      </Modal>
    </>
  )
}
