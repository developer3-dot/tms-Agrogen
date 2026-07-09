import { Truck, ClipboardList, Users, MapPin, ArrowUpRight, RefreshCw, AlertTriangle } from 'lucide-react'
import { useAuthStore } from '../store/auth'
import { ORDENES, VIAJES, UNIDADES, OPERADORES } from '../mocks/data'
import { formatCurrency } from '../lib/utils'

const stats = [
  {
    label: 'Viajes activos',
    value: VIAJES.filter((v) => v.estatus === 'En tránsito').length,
    icon: Truck,
    iconColor: 'text-[#3d8b3d]',
    iconBg: 'bg-[#3d8b3d]/10',
    bar: 'bg-[#3d8b3d]',
  },
  {
    label: 'Órdenes pendientes',
    value: ORDENES.filter((o) => o.estatus === 'Pendiente').length,
    icon: ClipboardList,
    iconColor: 'text-[#f07521]',
    iconBg: 'bg-[#f07521]/10',
    bar: 'bg-[#f07521]',
  },
  {
    label: 'Operadores disponibles',
    value: OPERADORES.filter((o) => o.estatus === 'Activo').length,
    icon: Users,
    iconColor: 'text-emerald-600',
    iconBg: 'bg-emerald-50',
    bar: 'bg-emerald-500',
  },
  {
    label: 'Unidades en ruta',
    value: UNIDADES.filter((u) => u.estatus === 'En ruta').length,
    icon: MapPin,
    iconColor: 'text-teal-600',
    iconBg: 'bg-teal-50',
    bar: 'bg-teal-500',
  },
]

const estatusBadge = {
  Completada:    'bg-emerald-100 text-emerald-700',
  'En tránsito': 'bg-green-100 text-green-700',
  Asignada:      'bg-teal-100 text-teal-700',
  Cancelada:     'bg-red-100 text-red-700',
  Pendiente:     'bg-amber-100 text-amber-700',
}

export default function Dashboard() {
  const usuario = useAuthStore((s) => s.usuario)

  const hora = new Date().getHours()
  const saludo = hora < 12 ? 'Buenos días' : hora < 19 ? 'Buenas tardes' : 'Buenas noches'
  const nombreMostrar = usuario?.nombre ?? 'Usuario'

  const viajesActivos = VIAJES.filter((v) => v.estatus === 'En tránsito')
  const viajesConIncidencia = viajesActivos.filter((v) => v.progreso < 40)

  return (
    <div>
      {/* Header */}
      <div className="flex items-start justify-between mb-7">
        <div>
          <h1 className="text-xl font-bold text-slate-900">{saludo}, {nombreMostrar}</h1>
          <p className="text-sm text-slate-400 mt-0.5">Aquí está el resumen operativo de hoy</p>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-xl" style={{ color: '#3d8b3d', backgroundColor: 'rgba(61,139,61,0.08)' }}>
          <RefreshCw size={12} />
          Actualización automática · 60s
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-7">
        {stats.map(({ label, value, icon: Icon, iconColor, iconBg, bar }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center`}>
                  <Icon size={18} className={iconColor} strokeWidth={1.8} />
                </div>
                <ArrowUpRight size={14} className="text-slate-300 mt-0.5" />
              </div>
              <p className="text-3xl font-bold text-slate-900 mb-1">{value}</p>
              <p className="text-sm text-slate-500">{label}</p>
            </div>
            <div className={`h-[3px] ${bar}`} />
          </div>
        ))}
      </div>

      {/* Alert: incidencias */}
      {viajesConIncidencia.length > 0 && (
        <div className="mb-5 flex items-center gap-3 px-4 py-3 rounded-xl border" style={{ backgroundColor: 'rgba(240,117,33,0.06)', borderColor: 'rgba(240,117,33,0.3)' }}>
          <AlertTriangle size={16} style={{ color: '#f07521' }} className="shrink-0" />
          <p className="text-sm" style={{ color: '#c05e10' }}>
            <span className="font-semibold">{viajesConIncidencia.length} viaje(s)</span> reportan posible demora o requieren atención del coordinador.
          </p>
        </div>
      )}

      {/* Bottom panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Últimas órdenes */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800">Últimas órdenes</h2>
            <span className="text-xs font-medium cursor-pointer hover:underline" style={{ color: '#3d8b3d' }}>{ORDENES.length} órdenes</span>
          </div>
          <div className="divide-y divide-slate-100">
            {ORDENES.slice(0, 5).map((o) => (
              <div key={o.id} className="flex items-center justify-between px-5 py-3 hover:bg-slate-50 transition-colors">
                <div>
                  <p className="text-sm font-semibold text-slate-800">{o.folio}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{o.cliente?.nombre}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-slate-700">{formatCurrency(o.monto_total)}</span>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${estatusBadge[o.estatus] ?? 'bg-slate-100 text-slate-600'}`}>
                    {o.estatus}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Viajes en curso */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800">Viajes en curso</h2>
            <span className="text-xs font-medium cursor-pointer hover:underline" style={{ color: '#3d8b3d' }}>
              {viajesActivos.length} activos
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            {viajesActivos.map((v) => {
              const tieneIncidencia = v.progreso < 40
              return (
                <div key={v.id} className={`px-5 py-3 transition-colors ${tieneIncidencia ? 'bg-orange-50/60' : 'hover:bg-slate-50'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-slate-800">{v.folio}</p>
                      {tieneIncidencia && <AlertTriangle size={12} style={{ color: '#f07521' }} />}
                      <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700 font-medium">{v.estatus}</span>
                    </div>
                    <span className="text-xs text-slate-400">{v.progreso}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full mb-2">
                    <div className="h-1.5 rounded-full transition-all" style={{ width: `${v.progreso}%`, backgroundColor: tieneIncidencia ? '#f07521' : '#3d8b3d' }} />
                  </div>
                  <p className="text-xs text-slate-400">
                    {v.operador.nombre} {v.operador.apellido} — {v.tracto?.numero_economico}
                  </p>
                </div>
              )
            })}
            {viajesActivos.length === 0 && (
              <p className="px-5 py-8 text-sm text-slate-400 text-center">Sin viajes activos</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
