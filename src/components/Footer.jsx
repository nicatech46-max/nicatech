import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="container-narrow py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-caribe-400 to-caribe-700 grid place-items-center text-white font-extrabold">B</div>
            <div className="font-display font-extrabold text-xl text-white">Bilwi Turismo</div>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            Plataforma digital para promover los centros turísticos y recreativos
            de Bilwi, Puerto Cabezas. Proyecto académico 2026.
          </p>
        </div>

        <div>
          <div className="text-white font-semibold mb-3">Explorar</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/destinos" className="hover:text-caribe-300">Destinos</Link></li>
            <li><Link to="/gastronomia" className="hover:text-caribe-300">Gastronomía</Link></li>
            <li><Link to="/hoteles" className="hover:text-caribe-300">Hoteles</Link></li>
            <li><Link to="/cultura" className="hover:text-caribe-300">Cultura Miskita</Link></li>
            <li><Link to="/eventos" className="hover:text-caribe-300">Eventos</Link></li>
            <li><Link to="/galeria" className="hover:text-caribe-300">Galería</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-white font-semibold mb-3">Información</div>
          <ul className="space-y-2 text-sm">
            <li>📍 Bilwi, Puerto Cabezas, RACCN</li>
            <li>🇳🇮 Nicaragua, Caribe Norte</li>
            <li>📞 +505 2792-0000</li>
            <li>✉️ info@bilwiturismo.ni</li>
            <li><Link to="/admin" className="hover:text-caribe-300">Panel Administrativo</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-white font-semibold mb-3">Síguenos</div>
          <div className="flex gap-2">
            {['Facebook', 'Instagram', 'YouTube', 'TikTok'].map(s => (
              <a
                key={s}
                href="#"
                aria-label={s}
                className="w-10 h-10 grid place-items-center rounded-full bg-slate-800 hover:bg-caribe-600 transition"
              >
                <span className="text-xs">{s[0]}</span>
              </a>
            ))}
          </div>
          <div className="mt-6">
            <div className="text-white font-semibold mb-2">Suscríbete</div>
            <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); alert('Gracias por suscribirte 🌴'); }}>
              <input className="flex-1 rounded-full px-4 py-2 bg-slate-900 border border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-caribe-400" placeholder="Tu correo" />
              <button className="rounded-full px-4 py-2 bg-caribe-500 text-white text-sm font-semibold hover:bg-caribe-600">OK</button>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="container-narrow py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>© 2026 Bilwi Turismo. Todos los derechos reservados.</div>
          <div>Proyecto académico · Diseñado con 💙 para el Caribe Nicaragüense</div>
        </div>
      </div>
    </footer>
  )
}
