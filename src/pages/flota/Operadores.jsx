import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Search, Eye, Trash2 } from 'lucide-react'
import { OPERADORES, VIAJES, DOCUMENTOS, uid } from '../../mocks/data'

const ESTATUSES = ['Activo', 'Inactivo', 'En ruta']
const LICENCIAS = ['A', 'B', 'C', 'D', 'E']

const estatusBadge = {
  'En ruta': 'bg-blue-100 text-blue-700',
  Activo:    'bg-emerald-100 text-emerald-700',
  Inactivo:  'bg-slate-100 text-slate-500',
}

const empty = { nombre: '', apellido: '', no_licencia: '', tipo_licencia: 'C', vigencia_licencia: '', telefono: '', estatus: 'Activo', rfc: '', tipo_sangre: '' }

function getInitials(nombre, apellido) {
  const a = nombre?.[0] ?? ''
  const b = apellido?.[0] ?? ''
  return (a + b).toUpperCase() || 'OP'
}

const avatarColors = ['bg-blue-500', 'bg-indigo-500', 'bg-violet-500', 'bg-emerald-500', 'bg-teal-500', 'bg-orange-500']
function avatarColor(id) { return avatarColors[parseInt(id?.slice(-1) ?? '0', 16) % avatarColors.length] }

export default function Operadores() {
  const navigate = useNavigate()
  const [items, setItems]         = useState(OPERADORES)
  const [search, setSearch]       = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm]           = useState(empty)
  const [deleteId, setDeleteId]   = useState(null)

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return !q ? items : items.filter((o) =>
      `${o.nombre} ${o.apellido}`.toLowerCase().includes(q) || o.no_licencia.toLowerCase().includes(q)
    )
  }, [items, search])

  function viajesCount(opId) { return VIAJES.filter((v) => v.id_operador === opId).length }
  function expedienteOk(opId) { return DOCUMENTOS.some((d) => d.id_operador === opId) }

  function handleCreate() {
    setItems((prev) => [...prev, { ...form, id: uid() }])
    setModalOpen(false)
    setForm(empty)
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400 bg-white"
            placeholder="Buscar operador…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button
          onClick={() => { setForm(empty); setModalOpen(true) }}
          className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors"
        >
          <Plus size={15} /> Nuevo operador
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left">
              <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Operador</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Licencia</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Teléfono</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Disponibilidad</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Viajes</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Expediente</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filtered.map((o) => (
              <tr key={o.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full ${avatarColor(o.id)} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                      {getInitials(o.nombre, o.apellido)}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">{o.nombre} {o.apellido}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{o.rfc ?? '—'}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <p className="text-slate-700">{o.no_licencia}</p>
                  <p className="text-xs text-slate-400 mt-0.5">Tipo {o.tipo_licencia} · Vence {o.vigencia_licencia}</p>
                </td>
                <td className="px-4 py-3.5 text-slate-600">{o.telefono}</td>
                <td className="px-4 py-3.5">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${estatusBadge[o.estatus] ?? 'bg-slate-100 text-slate-500'}`}>
                    {o.estatus}
                  </span>
                </td>
                <td className="px-4 py-3.5">
                  <span className="text-sm font-semibold text-slate-800">{viajesCount(o.id)}</span>
                  <span className="text-xs text-slate-400 ml-1">realizados</span>
                </td>
                <td className="px-4 py-3.5">
                  {expedienteOk(o.id)
                    ? <span className="text-xs px-2.5 py-1 rounded-full font-medium bg-emerald-100 text-emerald-700">Completo</span>
                    : <span className="text-xs px-2.5 py-1 rounded-full font-medium bg-amber-100 text-amber-700">Incompleto</span>
                  }
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => navigate(`/flota/operadores/${o.id}`)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      <Eye size={14} />
                    </button>
                    <button
                      onClick={() => setDeleteId(o.id)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-slate-300 hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-12 text-center text-sm text-slate-400">Sin operadores que mostrar</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between shrink-0">
              <h2 className="text-base font-bold text-slate-800">Nuevo operador</h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 text-xl leading-none">×</button>
            </div>
            <div className="overflow-y-auto flex-1 px-6 py-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Nombre</label>
                  <input className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.nombre} onChange={set('nombre')} />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Apellido</label>
                  <input className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.apellido} onChange={set('apellido')} />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">No. Licencia</label>
                  <input className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.no_licencia} onChange={set('no_licencia')} />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Tipo</label>
                  <select className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.tipo_licencia} onChange={set('tipo_licencia')}>
                    {LICENCIAS.map((l) => <option key={l}>{l}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Vigencia licencia</label>
                  <input type="date" className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.vigencia_licencia} onChange={set('vigencia_licencia')} />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Teléfono</label>
                  <input type="tel" className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.telefono} onChange={set('telefono')} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">RFC</label>
                  <input className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.rfc} onChange={set('rfc')} />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Tipo de sangre</label>
                  <input className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.tipo_sangre} onChange={set('tipo_sangre')} placeholder="Ej. O+" />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Estatus</label>
                <select className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.estatus} onChange={set('estatus')}>
                  {ESTATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-2 shrink-0">
              <button onClick={() => setModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-xl">Cancelar</button>
              <button onClick={handleCreate} className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-xl">Guardar</button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm delete */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
            <h3 className="text-base font-bold text-slate-800 mb-2">Eliminar operador</h3>
            <p className="text-sm text-slate-500 mb-5">Esta acción no se puede deshacer.</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setDeleteId(null)} className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-xl">Cancelar</button>
              <button onClick={() => { setItems((p) => p.filter((x) => x.id !== deleteId)); setDeleteId(null) }} className="px-4 py-2 text-sm font-medium bg-red-500 hover:bg-red-600 text-white rounded-xl">Eliminar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
