import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader.jsx'
import cultura from '../data/cultura.json'

export default function Cultura() {
  return (
    <div className="pt-28 pb-20">
      <div className="container-narrow">
        <SectionHeader
          eyebrow="Identidad caribeña"
          title="Cultura miskita de Bilwi"
          subtitle="Conoce las raíces, tradiciones, música y artesanía del pueblo originario del Caribe Norte."
        />

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card overflow-hidden"
          >
            <img src="./images/muelle-de-puerto-cabeza.jpg" alt="Bilwi histórico" className="w-full h-64 object-cover" />
            <div className="p-6">
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">{cultura.historia.titulo}</h3>
              <p className="mt-3 text-slate-700 dark:text-slate-200 leading-relaxed">{cultura.historia.contenido}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card overflow-hidden"
          >
            <img src="./images/casa-museo-judith-kain.jpg" alt="Cultura miskita" className="w-full h-64 object-cover" />
            <div className="p-6">
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">{cultura.cultura.titulo}</h3>
              <p className="mt-3 text-slate-700 dark:text-slate-200 leading-relaxed">{cultura.cultura.contenido}</p>
            </div>
          </motion.div>
        </div>

        <div className="mt-20">
          <SectionHeader eyebrow="Tradiciones" title="Costumbres ancestrales" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cultura.tradiciones.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -8 }}
                className="card p-6 text-center"
              >
                <div className="text-5xl mb-2">{t.icono}</div>
                <h4 className="font-display font-bold text-lg text-slate-900 dark:text-white">{t.nombre}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">{t.descripcion}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <SectionHeader eyebrow="Artesanías" title="Hecho a mano por las comunidades" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cultura.artesanias.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -8 }}
                className="card p-6 text-center"
              >
                <div className="text-5xl mb-2">{t.icono}</div>
                <h4 className="font-display font-bold text-lg text-slate-900 dark:text-white">{t.nombre}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">{t.descripcion}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <SectionHeader eyebrow="Música" title="Sonidos del Caribe miskito" />
          <div className="grid sm:grid-cols-2 gap-6">
            {cultura.musica.map((m, i) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="card p-6 flex items-start gap-4"
              >
                <div className="text-4xl">🎵</div>
                <div>
                  <h4 className="font-display font-bold text-lg text-slate-900 dark:text-white">{m.nombre}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{m.descripcion}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-20 rounded-3xl overflow-hidden relative">
          <img src="./images/paraiso.jpg" alt="Caribe" className="w-full h-80 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-caribe-900/90 to-caribe-700/40 grid place-items-center text-white">
            <div className="text-center px-6">
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold">"Yamni iwi"</h3>
              <p className="mt-2 text-white/85 italic">Bienvenido en miskito - la lengua que vive en Bilwi.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
