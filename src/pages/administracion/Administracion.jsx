import { Shield, Users, Settings, Key } from 'lucide-react'
import { USUARIOS, ROLES } from '../../mocks/data'

const avatarColors = ['bg-green-500', 'bg-teal-500', 'bg-emerald-600', 'bg-lime-600']
function avatarColor(id) { return avatarColors[parseInt(id?.slice(-1) ?? '0', 16) % avatarColors.length] }
function getInitials(nombre) {
  const p = nombre?.trim().split(' ') ?? []
  return p.length >= 2 ? `${p[0][0]}${p[1][0]}`.toUpperCase() : nombre?.slice(0, 2).toUpperCase() ?? 'US'
}

const estatusBadge = { Activo: 'bg-green-100 text-green-700', Inactivo: 'bg-slate-100 text-slate-500' }

export default function Administracion() {
  return (
    <div className="space-y-5">
      {/* KPIs */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: 'Usuarios activos',  value: USUARIOS.filter((u) => u.estatus === 'Activo').length,   icon: Users,    color: 'text-green-600',  bg: 'bg-green-50',  bar: 'bg-green-500' },
          { label: 'Roles configurados',value: ROLES.length,                                              icon: Shield,   color: 'text-orange-500', bg: 'bg-orange-50', bar: 'bg-orange-500' },
          { label: 'Permisos totales',  value: ROLES.reduce((s, r) => s + r.permisos.length, 0),         icon: Key,      color: 'text-blue-600',   bg: 'bg-blue-50',   bar: 'bg-blue-500' },
          { label: 'Módulos del sistema',value: 8,                                                       icon: Settings, color: 'text-emerald-600',bg: 'bg-emerald-50',bar: 'bg-emerald-500' },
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
        {/* Usuarios */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-800">Usuarios del sistema</h2>
          </div>
          <div className="divide-y divide-slate-50">
            {USUARIOS.map((u) => (
              <div key={u.id} className="px-5 py-3.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full ${avatarColor(u.id)} flex items-center justify-center text-white text-xs font-bold`}>
                    {getInitials(u.nombre)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{u.nombre}</p>
                    <p className="text-xs text-slate-400">{u.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700 font-medium">
                    {u.rol?.nombre}
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${estatusBadge[u.estatus] ?? 'bg-slate-100 text-slate-500'}`}>
                    {u.estatus}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Roles y permisos */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-800">Roles y permisos</h2>
          </div>
          <div className="divide-y divide-slate-50">
            {ROLES.map((r) => (
              <div key={r.id} className="px-5 py-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold text-slate-800">{r.nombre}</p>
                  <span className="text-xs text-slate-400">{r.permisos.length} permisos</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {r.permisos.slice(0, 6).map((p) => (
                    <span key={p} className="text-[10px] px-1.5 py-0.5 bg-green-50 text-green-700 rounded font-medium">
                      {p}
                    </span>
                  ))}
                  {r.permisos.length > 6 && (
                    <span className="text-[10px] px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded">
                      +{r.permisos.length - 6} más
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
