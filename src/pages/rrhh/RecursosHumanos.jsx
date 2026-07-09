import { Users, FileText, Calendar, BadgeCheck } from 'lucide-react'
import { OPERADORES, DOCUMENTOS } from '../../mocks/data'

const avatarColors = ['bg-green-500', 'bg-teal-500', 'bg-emerald-500', 'bg-lime-600', 'bg-green-700']
function avatarColor(id) { return avatarColors[parseInt(id?.slice(-1) ?? '0', 16) % avatarColors.length] }
function getInitials(n, a) { return ((n?.[0] ?? '') + (a?.[0] ?? '')).toUpperCase() || 'OP' }

function vencimientoColor(fecha) {
  if (!fecha) return 'text-slate-400'
  const dias = Math.floor((new Date(fecha) - new Date()) / 86400000)
  if (dias < 0)   return 'text-red-600 font-semibold'
  if (dias < 60)  return 'text-amber-600 font-semibold'
  return 'text-emerald-600'
}

export default function RecursosHumanos() {
  return (
    <div className="space-y-5">
      {/* KPIs */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: 'Total personal',      value: OPERADORES.length,                                      icon: Users,      color: 'text-green-600',  bg: 'bg-green-50',  bar: 'bg-green-500' },
          { label: 'Documentos vigentes', value: DOCUMENTOS.length,                                      icon: FileText,   color: 'text-blue-600',   bg: 'bg-blue-50',   bar: 'bg-blue-500' },
          { label: 'Por vencer (< 60d)',  value: DOCUMENTOS.filter((d) => { const days = Math.floor((new Date(d.vencimiento) - new Date()) / 86400000); return days >= 0 && days < 60 }).length, icon: Calendar, color: 'text-amber-600', bg: 'bg-amber-50', bar: 'bg-amber-500' },
          { label: 'Licencias activas',   value: OPERADORES.filter((o) => o.estatus !== 'Inactivo').length, icon: BadgeCheck, color: 'text-emerald-600', bg: 'bg-emerald-50', bar: 'bg-emerald-500' },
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

      {/* Expedientes y documentos */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="text-sm font-semibold text-slate-800">Expedientes del personal</h2>
        </div>
        <div className="divide-y divide-slate-50">
          {OPERADORES.map((o) => {
            const docs = DOCUMENTOS.filter((d) => d.id_operador === o.id)
            return (
              <div key={o.id} className="px-5 py-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-9 h-9 rounded-full ${avatarColor(o.id)} flex items-center justify-center text-white text-xs font-bold`}>
                    {getInitials(o.nombre, o.apellido)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{o.nombre} {o.apellido}</p>
                    <p className="text-xs text-slate-400">RFC: {o.rfc ?? '—'} · Sangre: {o.tipo_sangre ?? '—'}</p>
                  </div>
                </div>
                {docs.length > 0 ? (
                  <div className="ml-12 space-y-1.5">
                    {docs.map((d) => (
                      <div key={d.id} className="flex items-center justify-between text-xs">
                        <span className="text-slate-600">{d.nombre}</span>
                        <span className={vencimientoColor(d.vencimiento)}>Vence: {d.vencimiento ?? '—'}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="ml-12 text-xs text-amber-500">Sin documentos cargados</p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
