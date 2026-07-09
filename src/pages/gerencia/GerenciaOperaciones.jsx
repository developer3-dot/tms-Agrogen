import { BarChart3, TrendingUp, DollarSign, Truck, Star } from 'lucide-react'
import { VIAJES, ORDENES, LIQUIDACIONES } from '../../mocks/data'
import { formatCurrency } from '../../lib/utils'

export default function GerenciaOperaciones() {
  const totalFacturado = ORDENES.filter((o) => o.estatus === 'Completada').reduce((s, o) => s + (o.monto_total ?? 0), 0)
  const totalLiquidado = LIQUIDACIONES.filter((l) => l.estatus === 'Pagada').reduce((s, l) => s + (l.monto_total ?? 0), 0)
  const eficiencia = VIAJES.length ? Math.round((VIAJES.filter((v) => v.estatus === 'Completado').length / VIAJES.length) * 100) : 0

  return (
    <div className="space-y-6">
      {/* KPIs ejecutivos */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: 'Facturado (completadas)', value: formatCurrency(totalFacturado), icon: DollarSign, color: 'text-green-600',   bg: 'bg-green-50',   bar: 'bg-green-500' },
          { label: 'Liquidado a operadores',  value: formatCurrency(totalLiquidado), icon: TrendingUp, color: 'text-orange-500', bg: 'bg-orange-50', bar: 'bg-orange-500' },
          { label: 'Viajes completados',       value: VIAJES.filter((v) => v.estatus === 'Completado').length, icon: Truck, color: 'text-emerald-600', bg: 'bg-emerald-50', bar: 'bg-emerald-500' },
          { label: 'Eficiencia operativa',     value: `${eficiencia}%`, icon: BarChart3, color: 'text-blue-600', bg: 'bg-blue-50', bar: 'bg-blue-500' },
        ].map(({ label, value, icon: Icon, color, bg, bar }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5">
              <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center mb-4`}>
                <Icon size={18} className={color} strokeWidth={1.8} />
              </div>
              <p className="text-2xl font-bold text-slate-900 mb-1">{value}</p>
              <p className="text-sm text-slate-500">{label}</p>
            </div>
            <div className={`h-[3px] ${bar}`} />
          </div>
        ))}
      </div>

      {/* Resumen de órdenes por estatus */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <h2 className="text-sm font-semibold text-slate-800 mb-4">Órdenes por estatus</h2>
          <div className="space-y-3">
            {['Pendiente', 'Asignada', 'En tránsito', 'Completada', 'Cancelada'].map((s) => {
              const count = ORDENES.filter((o) => o.estatus === s).length
              const pct   = ORDENES.length ? Math.round((count / ORDENES.length) * 100) : 0
              return (
                <div key={s}>
                  <div className="flex items-center justify-between mb-1 text-xs">
                    <span className="text-slate-600">{s}</span>
                    <span className="font-semibold text-slate-800">{count} ({pct}%)</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full">
                    <div className="h-1.5 bg-green-500 rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <h2 className="text-sm font-semibold text-slate-800 mb-4">Resumen de viajes</h2>
          <div className="space-y-3">
            {VIAJES.map((v) => (
              <div key={v.id} className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-semibold text-slate-800">{v.folio}</p>
                    <span className="text-xs text-slate-400">{v.progreso ?? 0}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full">
                    <div className="h-1.5 bg-green-500 rounded-full" style={{ width: `${v.progreso ?? 0}%` }} />
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{v.operador?.nombre} {v.operador?.apellido}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Satisfacción del cliente — placeholder */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <h2 className="text-sm font-semibold text-slate-800 mb-4 flex items-center gap-2">
          <Star size={15} className="text-orange-500" />
          Satisfacción del cliente (últimos viajes concluidos)
        </h2>
        <div className="grid grid-cols-3 gap-4 text-center">
          {[
            { label: 'Promedio general', value: '4.7', sub: 'de 5 estrellas' },
            { label: 'Entregas a tiempo', value: '92%', sub: 'tasa de puntualidad' },
            { label: 'Incidencias resueltas', value: '100%', sub: 'seguimiento completo' },
          ].map((s) => (
            <div key={s.label} className="bg-green-50 rounded-xl p-4">
              <p className="text-2xl font-bold text-green-700">{s.value}</p>
              <p className="text-xs font-semibold text-slate-600 mt-1">{s.label}</p>
              <p className="text-[10px] text-slate-400">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
