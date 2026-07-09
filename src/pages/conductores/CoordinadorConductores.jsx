import { useState } from 'react'
import { Users, Phone, Star, TrendingUp, Plus } from 'lucide-react'
import { OPERADORES, VIAJES, uid } from '../../mocks/data'

const ESTATUSES = ['Activo', 'Inactivo', 'En ruta']
const LICENCIAS = ['A', 'B', 'C', 'D', 'E']

const estatusBadge = {
  'En ruta': 'bg-green-100 text-green-700',
  Activo:    'bg-emerald-100 text-emerald-700',
  Inactivo:  'bg-slate-100 text-slate-500',
}

const avatarColors = ['bg-green-500', 'bg-teal-500', 'bg-emerald-500', 'bg-lime-600', 'bg-green-700']
function avatarColor(id) { return avatarColors[parseInt(id?.slice(-1) ?? '0', 16) % avatarColors.length] }
function getInitials(nombre, apellido) {
  return ((nombre?.[0] ?? '') + (apellido?.[0] ?? '')).toUpperCase() || 'OP'
}

const inputCls = 'w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400/30 focus:border-green-500 bg-white'
const labelCls = 'text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block'

const empty = { nombre: '', apellido: '', no_licencia: '', tipo_licencia: 'C', vigencia_licencia: '', telefono: '', estatus: 'Activo', rfc: '', tipo_sangre: '' }

export default function CoordinadorConductores() {
  const [items, setItems]         = useState(OPERADORES)
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm]           = useState(empty)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  function viajesCount(opId) { return VIAJES.filter((v) => v.id_operador === opId).length }

  function handleCreate() {
    if (!form.nombre.trim() || !form.apellido.trim()) return
    setItems((prev) => [...prev, { ...form, id: uid() }])
    setModalOpen(false)
    setForm(empty)
  }

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: 'Total operadores', value: items.length,                                          color: 'text-green-600',   bg: 'bg-green-50',   bar: 'bg-green-500',   icon: Users },
          { label: 'En ruta ahora',    value: items.filter((o) => o.estatus === 'En ruta').length,   color: 'text-blue-600',    bg: 'bg-blue-50',    bar: 'bg-blue-500',    icon: TrendingUp },
          { label: 'Disponibles',      value: items.filter((o) => o.estatus === 'Activo').length,    color: 'text-emerald-600', bg: 'bg-emerald-50', bar: 'bg-emerald-500', icon: Star },
          { label: 'Inactivos',        value: items.filter((o) => o.estatus === 'Inactivo').length,  color: 'text-slate-500',   bg: 'bg-slate-50',   bar: 'bg-slate-300',   icon: Phone },
        ].map(({ label, value, color, bg, bar, icon: Icon }) => (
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

      {/* Tabla */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-800">Directorio de conductores</h2>
          <button
            onClick={() => { setForm(empty); setModalOpen(true) }}
            className="flex items-center gap-1.5 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors hover:opacity-90"
            style={{ backgroundColor: '#3d8b3d' }}
          >
            <Plus size={14} /> Nuevo conductor
          </button>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left">
              <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Operador</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Licencia</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Contacto</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Viajes</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Estatus</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {items.map((o) => (
              <tr key={o.id} className="hover:bg-slate-50">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full ${avatarColor(o.id)} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                      {getInitials(o.nombre, o.apellido)}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">{o.nombre} {o.apellido}</p>
                      <p className="text-xs text-slate-400">{o.rfc ?? '—'}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <p className="text-slate-700">{o.no_licencia}</p>
                  <p className="text-xs text-slate-400">Tipo {o.tipo_licencia} · Vence {o.vigencia_licencia}</p>
                </td>
                <td className="px-4 py-3.5">
                  <a href={`tel:${o.telefono}`} className="flex items-center gap-1 hover:underline text-xs" style={{ color: '#3d8b3d' }}>
                    <Phone size={11} /> {o.telefono}
                  </a>
                </td>
                <td className="px-4 py-3.5">
                  <span className="text-sm font-semibold text-slate-800">{viajesCount(o.id)}</span>
                </td>
                <td className="px-4 py-3.5">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${estatusBadge[o.estatus] ?? 'bg-slate-100 text-slate-500'}`}>
                    {o.estatus}
                  </span>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center text-sm text-slate-400">Sin conductores registrados</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal nuevo conductor */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between shrink-0">
              <h2 className="text-base font-bold text-slate-800">Nuevo conductor</h2>
              <button onClick={() => setModalOpen(false)} className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 text-xl leading-none">×</button>
            </div>

            <div className="overflow-y-auto flex-1 px-6 py-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Nombre</label>
                  <input className={inputCls} placeholder="Nombre(s)" value={form.nombre} onChange={set('nombre')} />
                </div>
                <div>
                  <label className={labelCls}>Apellido</label>
                  <input className={inputCls} placeholder="Apellido(s)" value={form.apellido} onChange={set('apellido')} />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <label className={labelCls}>No. de licencia</label>
                  <input className={inputCls} placeholder="Ej. CDMX-123456" value={form.no_licencia} onChange={set('no_licencia')} />
                </div>
                <div>
                  <label className={labelCls}>Tipo</label>
                  <select className={inputCls} value={form.tipo_licencia} onChange={set('tipo_licencia')}>
                    {LICENCIAS.map((l) => <option key={l}>{l}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Vigencia de licencia</label>
                  <input type="date" className={inputCls} value={form.vigencia_licencia} onChange={set('vigencia_licencia')} />
                </div>
                <div>
                  <label className={labelCls}>Teléfono</label>
                  <input type="tel" className={inputCls} placeholder="55 1234 5678" value={form.telefono} onChange={set('telefono')} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>RFC</label>
                  <input className={inputCls} placeholder="XXXX000000XXX" value={form.rfc} onChange={set('rfc')} />
                </div>
                <div>
                  <label className={labelCls}>Tipo de sangre</label>
                  <input className={inputCls} placeholder="Ej. O+" value={form.tipo_sangre} onChange={set('tipo_sangre')} />
                </div>
              </div>

              <div>
                <label className={labelCls}>Estatus</label>
                <select className={inputCls} value={form.estatus} onChange={set('estatus')}>
                  {ESTATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-2 shrink-0">
              <button onClick={() => setModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                Cancelar
              </button>
              <button
                onClick={handleCreate}
                disabled={!form.nombre.trim() || !form.apellido.trim()}
                className="px-4 py-2 text-sm font-semibold text-white rounded-xl transition-opacity hover:opacity-90 disabled:opacity-40"
                style={{ backgroundColor: '#3d8b3d' }}
              >
                Guardar conductor
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
