import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { divIcon } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Truck, Wifi, Battery, Gauge, Phone } from 'lucide-react'
import Badge from '../../components/ui/Badge'
import { inputCls } from '../../components/ui/Input'

// Fix para los íconos de Leaflet en Vite
import L from 'leaflet'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({ iconUrl: markerIcon, iconRetinaUrl: markerIcon2x, shadowUrl: markerShadow })

// Datos simulados — pendiente conectar a GPS del backend
const FLOTA_MOCK = [
  { id: 1, economico: 'T-101', operador: 'Carlos Ramírez',  telefono: '81-9900-1234', linea: 'Transportes Agrogen', lat: 25.686, lng: -100.316, velocidad: 82, combustible: 68, estatus: 'En ruta',  eta: '14:30' },
  { id: 2, economico: 'T-102', operador: 'Martín López',    telefono: '33-8800-5678', linea: 'Transportes Agrogen', lat: 25.740, lng: -100.195, velocidad: 0,  combustible: 45, estatus: 'Detenido', eta: '16:00' },
  { id: 3, economico: 'T-103', operador: 'Pedro Sánchez',   telefono: '55-7700-9012', linea: 'Transportes Agrogen', lat: 25.620, lng: -100.400, velocidad: 95, combustible: 82, estatus: 'En ruta',  eta: '13:00' },
]

function truckIcon(estatus) {
  const color = estatus === 'En ruta' ? '#16a34a' : estatus === 'Detenido' ? '#d97706' : '#3b82f6'
  return divIcon({
    className: '',
    html: `<div style="background:${color};color:white;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:bold;box-shadow:0 2px 8px rgba(0,0,0,0.3);">T</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  })
}

const estatusVariant = { 'En ruta': 'success', Detenido: 'warning', Emergencia: 'danger' }

export default function Monitoreo() {
  const [selected, setSelected] = useState(null)
  const [search, setSearch]     = useState('')

  const filtrado = FLOTA_MOCK.filter((u) =>
    u.economico.toLowerCase().includes(search.toLowerCase()) ||
    u.operador.toLowerCase().includes(search.toLowerCase())
  )

  const unidad = selected ? FLOTA_MOCK.find((u) => u.id === selected) : null

  return (
    <div className="flex gap-5 h-[calc(100vh-10rem)]">
      {/* Panel izquierdo */}
      <div className="w-72 shrink-0 flex flex-col gap-3">
        <input
          className={inputCls}
          placeholder="Buscar unidad u operador…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="flex-1 overflow-y-auto space-y-2">
          {filtrado.map((u) => (
            <button
              key={u.id}
              onClick={() => setSelected(u.id)}
              className={`w-full text-left bg-white rounded-xl border p-3 transition-colors ${
                selected === u.id ? 'border-blue-500 shadow-sm' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-semibold text-slate-800">{u.economico}</span>
                <Badge variant={estatusVariant[u.estatus] ?? 'default'} dot>{u.estatus}</Badge>
              </div>
              <p className="text-xs text-slate-500">{u.operador}</p>
              <p className="text-xs text-slate-400 mt-0.5">ETA: {u.eta}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Mapa */}
      <div className="flex-1 rounded-2xl overflow-hidden border border-slate-200 shadow-sm relative">
        <MapContainer
          center={[25.686, -100.316]}
          zoom={11}
          className="h-full w-full"
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {FLOTA_MOCK.map((u) => (
            <Marker
              key={u.id}
              position={[u.lat, u.lng]}
              icon={truckIcon(u.estatus)}
              eventHandlers={{ click: () => setSelected(u.id) }}
            >
              <Popup>
                <strong>{u.economico}</strong><br />
                {u.operador}<br />
                {u.velocidad} km/h
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Panel derecho — telemetría */}
      {unidad && (
        <div className="w-60 shrink-0">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Unidad</p>
              <p className="text-lg font-bold text-slate-900">{unidad.economico}</p>
              <p className="text-xs text-slate-500">{unidad.operador}</p>
              <p className="text-xs text-slate-400">{unidad.linea}</p>
            </div>
            <Badge variant={estatusVariant[unidad.estatus] ?? 'default'} dot>{unidad.estatus}</Badge>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Phone size={15} style={{ color: '#3d8b3d' }} />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Teléfono operador</p>
                  <a
                    href={`tel:${unidad.telefono}`}
                    className="text-sm font-semibold hover:underline"
                    style={{ color: '#3d8b3d' }}
                  >
                    {unidad.telefono}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Gauge size={15} className="text-blue-500" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Velocidad</p>
                  <p className="text-sm font-semibold text-slate-800">{unidad.velocidad} km/h</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Battery size={15} className="text-emerald-500" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Combustible</p>
                  <p className="text-sm font-semibold text-slate-800">{unidad.combustible}%</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Wifi size={15} className="text-slate-400" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">ETA</p>
                  <p className="text-sm font-semibold text-slate-800">{unidad.eta}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
