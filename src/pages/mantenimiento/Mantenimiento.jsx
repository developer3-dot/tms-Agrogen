import { useState, useMemo } from 'react'
import { Plus, Search, Trash2, Pencil, Wrench, Building2 } from 'lucide-react'
import { MANTENIMIENTOS, UNIDADES, uid } from '../../mocks/data'
import { formatCurrency } from '../../lib/utils'

const TIPOS    = ['Preventivo', 'Correctivo', 'Inspección', 'Lavado', 'Otro']
const ESTATUSES = ['Programado', 'En proceso', 'Completado', 'Cancelado']

const tipoBadge = {
  Preventivo:  'bg-blue-100 text-blue-700',
  Correctivo:  'bg-red-100 text-red-700',
  Inspección:  'bg-indigo-100 text-indigo-700',
  Lavado:      'bg-teal-100 text-teal-700',
  Otro:        'bg-slate-100 text-slate-600',
}

const estatusBadge = {
  Programado:  'bg-amber-100 text-amber-700',
  'En proceso':'bg-blue-100 text-blue-700',
  Completado:  'bg-emerald-100 text-emerald-700',
  Cancelado:   'bg-red-100 text-red-700',
}

const TALLERES = [
  { nombre: 'Taller Central S.A.',            ciudad: 'Monterrey, NL',    telefono: '81-1234-5678' },
  { nombre: 'Servicios Mecánicos del Norte',  ciudad: 'Monterrey, NL',    telefono: '81-9988-7766' },
  { nombre: 'Auto Diesel Regio',              ciudad: 'Guadalajara, JAL', telefono: '33-4455-6677' },
]

const empty = { id_unidad: '', tipo_mantenimiento: 'Preventivo', descripcion: '', fecha: '', costo: '', estatus: 'Programado', taller: '' }

const MAIN_TABS = ['Registros', 'Calendario', 'Talleres']

function CalendarioView({ items }) {
  const byMonth = useMemo(() => {
    const map = {}
    items.forEach((m) => {
      if (!m.fecha) return
      const key = m.fecha.slice(0, 7)
      if (!map[key]) map[key] = []
      map[key].push(m)
    })
    return map
  }, [items])

  return (
    <div className="space-y-5">
      {Object.entries(byMonth).sort((a, b) => b[0].localeCompare(a[0])).map(([month, registros]) => (
        <div key={month}>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">
            {new Date(month + '-01').toLocaleDateString('es-MX', { month: 'long', year: 'numeric' })}
          </p>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y divide-slate-50">
            {registros.map((m) => (
              <div key={m.id} className="flex items-center gap-4 px-5 py-3.5">
                <div className="w-10 h-10 bg-slate-50 border border-slate-200 rounded-xl flex flex-col items-center justify-center shrink-0">
                  <span className="text-[10px] text-slate-400 leading-none">{new Date(m.fecha).toLocaleDateString('es-MX', { month: 'short' }).toUpperCase()}</span>
                  <span className="text-base font-bold text-slate-800 leading-none">{m.fecha.slice(8, 10)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{m.descripcion}</p>
                  <p className="text-xs text-slate-400">{m.unidad?.numero_economico ?? '—'} · {m.taller ?? 'Sin taller'}</p>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${tipoBadge[m.tipo_mantenimiento] ?? 'bg-slate-100 text-slate-600'}`}>
                  {m.tipo_mantenimiento}
                </span>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${estatusBadge[m.estatus] ?? 'bg-slate-100 text-slate-600'}`}>
                  {m.estatus}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
      {Object.keys(byMonth).length === 0 && (
        <div className="text-center py-16 text-sm text-slate-400">Sin registros</div>
      )}
    </div>
  )
}

export default function Mantenimiento() {
  const [items, setItems]         = useState(MANTENIMIENTOS)
  const [search, setSearch]       = useState('')
  const [mainTab, setMainTab]     = useState('Registros')
  const [tipoFilter, setTipoFilter] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing]     = useState(null)
  const [form, setForm]           = useState(empty)
  const [deleteId, setDeleteId]   = useState(null)

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return items.filter((m) =>
      (!q || (m.unidad?.numero_economico ?? '').toLowerCase().includes(q) || m.tipo_mantenimiento.toLowerCase().includes(q) || m.descripcion.toLowerCase().includes(q) || (m.taller ?? '').toLowerCase().includes(q)) &&
      (!tipoFilter || m.tipo_mantenimiento === tipoFilter)
    )
  }, [items, search, tipoFilter])

  function handleSave() {
    const unidad = UNIDADES.find((u) => u.id === form.id_unidad)
    const unidadObj = unidad ? { numero_economico: unidad.numero_economico, placas: unidad.placas } : null
    if (editing) {
      setItems((p) => p.map((x) => x.id === editing.id ? { ...x, ...form, unidad: unidadObj } : x))
    } else {
      setItems((p) => [...p, { ...form, id: uid(), unidad: unidadObj }])
    }
    setModalOpen(false)
    setEditing(null)
    setForm(empty)
  }

  function openEdit(m) {
    setEditing(m)
    setForm({
      id_unidad: m.id_unidad,
      tipo_mantenimiento: m.tipo_mantenimiento,
      descripcion: m.descripcion,
      fecha: m.fecha?.split('T')[0] ?? '',
      costo: m.costo ?? '',
      estatus: m.estatus,
      taller: m.taller ?? '',
    })
    setModalOpen(true)
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  return (
    <div>
      {/* Top toolbar */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400 bg-white"
            placeholder="Buscar unidad, tipo, taller…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {mainTab === 'Registros' && (
          <select
            className="text-sm border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 bg-white"
            value={tipoFilter}
            onChange={(e) => setTipoFilter(e.target.value)}
          >
            <option value="">Todos los tipos</option>
            {TIPOS.map((t) => <option key={t}>{t}</option>)}
          </select>
        )}
        <button
          onClick={() => { setEditing(null); setForm(empty); setModalOpen(true) }}
          className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors"
        >
          <Plus size={15} /> Nuevo registro
        </button>
      </div>

      {/* Main tabs */}
      <div className="flex gap-1 mb-5 border-b border-slate-200">
        {MAIN_TABS.map((t) => (
          <button
            key={t}
            onClick={() => setMainTab(t)}
            className={`px-4 py-2.5 text-sm font-medium transition-colors relative whitespace-nowrap ${mainTab === t ? 'text-blue-600' : 'text-slate-500 hover:text-slate-800'}`}
          >
            {t}
            {mainTab === t && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-t-full" />}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {mainTab === 'Registros' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-left">
                <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Unidad</th>
                <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Tipo</th>
                <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Descripción</th>
                <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Taller</th>
                <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Fecha</th>
                <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Costo</th>
                <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Estatus</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <Wrench size={14} className="text-slate-300 shrink-0" />
                      <div>
                        <p className="font-semibold text-slate-800">{m.unidad?.numero_economico ?? '—'}</p>
                        <p className="text-xs text-slate-400">{m.unidad?.placas ?? ''}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${tipoBadge[m.tipo_mantenimiento] ?? 'bg-slate-100 text-slate-600'}`}>
                      {m.tipo_mantenimiento}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-slate-600 max-w-[200px] truncate">{m.descripcion}</td>
                  <td className="px-4 py-3.5 text-xs text-slate-600">{m.taller ?? '—'}</td>
                  <td className="px-4 py-3.5 text-xs text-slate-600">{m.fecha}</td>
                  <td className="px-4 py-3.5 text-sm font-medium text-slate-700">
                    {m.costo_real != null ? formatCurrency(m.costo_real) : m.costo != null ? formatCurrency(m.costo) : '—'}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${estatusBadge[m.estatus] ?? 'bg-slate-100 text-slate-600'}`}>
                      {m.estatus}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1">
                      <button onClick={() => openEdit(m)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
                        <Pencil size={13} />
                      </button>
                      <button onClick={() => setDeleteId(m.id)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-slate-300 hover:text-red-400 transition-colors">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-12 text-center text-sm text-slate-400">Sin registros</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {mainTab === 'Calendario' && <CalendarioView items={filtered} />}

      {mainTab === 'Talleres' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {TALLERES.map((t) => (
            <div key={t.nombre} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                  <Building2 size={18} className="text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-800">{t.nombre}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{t.ciudad}</p>
                </div>
              </div>
              <div className="text-xs text-slate-500 space-y-1">
                <p>Tel: {t.telefono}</p>
                <p className="font-medium text-slate-700">
                  {items.filter((m) => m.taller === t.nombre).length} servicios realizados
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between shrink-0">
              <h2 className="text-base font-bold text-slate-800">{editing ? 'Editar mantenimiento' : 'Nuevo mantenimiento'}</h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 text-xl leading-none">×</button>
            </div>
            <div className="overflow-y-auto flex-1 px-6 py-5 space-y-4">
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Unidad</label>
                <select className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.id_unidad} onChange={set('id_unidad')}>
                  <option value="">Seleccionar unidad</option>
                  {UNIDADES.map((u) => <option key={u.id} value={u.id}>{u.numero_economico} — {u.placas}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Tipo</label>
                  <select className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.tipo_mantenimiento} onChange={set('tipo_mantenimiento')}>
                    {TIPOS.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Fecha</label>
                  <input type="date" className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.fecha} onChange={set('fecha')} />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Descripción</label>
                <textarea className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" rows={2} value={form.descripcion} onChange={set('descripcion')} />
              </div>
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Taller</label>
                <input className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.taller} onChange={set('taller')} placeholder="Nombre del taller" list="talleres-list" />
                <datalist id="talleres-list">
                  {TALLERES.map((t) => <option key={t.nombre} value={t.nombre} />)}
                </datalist>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Costo (MXN)</label>
                  <input type="number" min="0" className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.costo} onChange={set('costo')} />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Estatus</label>
                  <select className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.estatus} onChange={set('estatus')}>
                    {ESTATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-2 shrink-0">
              <button onClick={() => setModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-xl">Cancelar</button>
              <button onClick={handleSave} className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-xl">Guardar</button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm delete */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
            <h3 className="text-base font-bold text-slate-800 mb-2">Eliminar registro</h3>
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
