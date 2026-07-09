import { Building2, Bell, Star, Clock, CheckCircle } from 'lucide-react'
import { CLIENTES, ORDENES, VIAJES } from '../../mocks/data'
import { formatCurrency } from '../../lib/utils'

const notificaciones = [
  { tipo: 'Inicio de viaje',  viaje: 'VIA-001', hora: '08:05',  eta: '18:00', color: 'bg-green-100 text-green-700' },
  { tipo: 'Incidencia',       viaje: 'VIA-001', hora: '10:30',  msg: 'Tráfico en caseta Querétaro, +45 min', color: 'bg-amber-100 text-amber-700' },
  { tipo: 'Entrega concluida',viaje: 'VIA-003', hora: 'Ayer',   msg: 'Firma recabada. Calificación: ⭐⭐⭐⭐⭐', color: 'bg-emerald-100 text-emerald-700' },
  { tipo: 'Seguimiento post-venta', viaje: 'VIA-003', hora: 'Ayer +2h', msg: 'Contactar al cliente para encuesta posventa', color: 'bg-blue-100 text-blue-700' },
]

export default function GestionComercial() {
  const enTransito = VIAJES.filter((v) => v.estatus === 'En tránsito')

  return (
    <div className="space-y-5">
      {/* KPIs */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: 'Clientes activos',   value: CLIENTES.filter((c) => c.estatus === 'Activo').length, icon: Building2, color: 'text-green-600', bg: 'bg-green-50', bar: 'bg-green-500' },
          { label: 'Viajes en tránsito', value: enTransito.length, icon: Clock, color: 'text-orange-500', bg: 'bg-orange-50', bar: 'bg-orange-500' },
          { label: 'Calificación prom.', value: '4.7★', icon: Star, color: 'text-amber-500', bg: 'bg-amber-50', bar: 'bg-amber-500' },
          { label: 'Entregas completadas',value: ORDENES.filter((o) => o.estatus === 'Completada').length, icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50', bar: 'bg-emerald-500' },
        ].map(({ label, value, icon: Icon, color, bg, bar }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5">
              <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center mb-4`}>
                <Icon size={18} className={color} strokeWidth={1.8} />
              </div>
              <p className="text-3xl font-bold text-slate-900 mb-1">{value}</p>
              <p className="text-sm text-slate-500">{label}</p>
            </div>
            <div className={`h-[3px] ${bar}`} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Viajes activos para informar al cliente */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-800">Viajes en tránsito — Info para cliente</h2>
          </div>
          <div className="divide-y divide-slate-50">
            {enTransito.map((v) => (
              <div key={v.id} className="px-5 py-4">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-bold text-slate-800">{v.folio}</p>
                  <span className="text-xs text-green-600 font-medium">En tránsito</span>
                </div>
                <p className="text-xs text-slate-400">ETA: {v.fecha_llegada_estimada?.replace('T', ' ') ?? '—'}</p>
                <div className="h-1.5 bg-slate-100 rounded-full mt-2">
                  <div className="h-1.5 bg-green-500 rounded-full" style={{ width: `${v.progreso ?? 0}%` }} />
                </div>
              </div>
            ))}
            {enTransito.length === 0 && (
              <p className="px-5 py-8 text-center text-sm text-slate-400">Sin viajes en tránsito</p>
            )}
          </div>
        </div>

        {/* Notificaciones al departamento de ventas */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
            <Bell size={14} className="text-orange-500" />
            <h2 className="text-sm font-semibold text-slate-800">Notificaciones recientes</h2>
          </div>
          <div className="divide-y divide-slate-50">
            {notificaciones.map((n, i) => (
              <div key={i} className="px-5 py-3.5">
                <div className="flex items-start gap-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 mt-0.5 ${n.color}`}>
                    {n.tipo}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-700">{n.viaje} — {n.hora}</p>
                    {n.eta && <p className="text-xs text-slate-400">ETA: {n.eta}</p>}
                    {n.msg && <p className="text-xs text-slate-500 mt-0.5">{n.msg}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Satisfacción completada */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="text-sm font-semibold text-slate-800">Calificaciones de viajes concluidos</h2>
        </div>
        <div className="px-5 py-4">
          <div className="grid grid-cols-1 gap-3">
            {ORDENES.filter((o) => o.estatus === 'Completada').map((o) => (
              <div key={o.id} className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-slate-800">{o.folio}</p>
                  <p className="text-xs text-slate-400">{o.cliente?.nombre}</p>
                </div>
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map((s) => (
                    <Star key={s} size={14} className={s <= 5 ? 'fill-orange-400 text-orange-400' : 'text-slate-200'} />
                  ))}
                  <span className="ml-1 text-xs text-slate-400">(5.0)</span>
                </div>
              </div>
            ))}
            {ORDENES.filter((o) => o.estatus === 'Completada').length === 0 && (
              <p className="text-center text-sm text-slate-400 py-6">Sin viajes concluidos con calificación</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
