import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'

const icon = new L.DivIcon({
  className: 'bilwi-marker',
  html: `<div style="
    width:34px;height:34px;border-radius:50% 50% 50% 0;
    background:linear-gradient(135deg,#2cb8ff,#007fc2);
    transform:rotate(-45deg);
    display:flex;align-items:center;justify-content:center;
    box-shadow:0 6px 14px rgba(0,127,194,.45);
    border:3px solid #fff;
  ">
    <div style="transform:rotate(45deg);color:#fff;font-size:14px;">📍</div>
  </div>`,
  iconSize: [34, 34],
  iconAnchor: [17, 34],
  popupAnchor: [0, -32]
})

export default function MapaInteractivo({ destinos = [], centro = [14.0395, -83.3835], zoom = 12, height = 480 }) {
  return (
    <div
      className="rounded-3xl overflow-hidden shadow-soft border border-slate-200 dark:border-slate-700"
      style={{ height }}
    >
      <MapContainer center={centro} zoom={zoom} style={{ height: '100%', width: '100%' }} scrollWheelZoom={false}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {destinos.map(d => (
          <Marker key={d.id} position={d.coordenadas} icon={icon}>
            <Popup>
              <div style={{ minWidth: 180 }}>
                <img src={d.imagen} alt={d.nombre} style={{ width: '100%', height: 100, objectFit: 'cover', borderRadius: 8 }} />
                <div style={{ marginTop: 6, fontWeight: 700, color: '#0a486d' }}>{d.nombre}</div>
                <div style={{ fontSize: 11, color: '#475569' }}>{d.categoria} · ⭐ {d.puntuacion}</div>
                <div style={{ fontSize: 12, marginTop: 4 }}>{d.ubicacion}</div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
