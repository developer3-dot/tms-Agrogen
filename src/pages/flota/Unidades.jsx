import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Search, Eye, Trash2, Truck } from 'lucide-react'
import { UNIDADES, uid } from '../../mocks/data'

const TIPOS    = ['Tracto', 'Remolque']
const ESTATUSES = ['Disponible', 'En ruta', 'Mantenimiento', 'Fuera de servicio']

const estatusBadge = {
  Disponible:         'bg-emerald-100 text-emerald-700',
  'En ruta':          'bg-blue-100 text-blue-700',
  Mantenimiento:      'bg-amber-100 text-amber-700',
  'Fuera de servicio':'bg-red-100 text-red-700',
}

const empty = { tipo: 'Tracto', marca: '', modelo: '', anio: '', placas: '', numero_economico: '', estatus: 'Disponible', kilometraje: '' }

export default function Unidades() {
  const navigate = useNavigate()
  const [items, setItems]         = useState(UNIDADES)
  const [search, setSearch]       = useState('')
  const [tab, setTab]             = useState('Tracto')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm]           = useState(empty)
  const [deleteId, setDeleteId]   = useState(null)

  const tractos  = useMemo(() => items.filter((u) => u.tipo === 'Tracto'),   [items])
  const remolques = useMemo(() => items.filter((u) => u.tipo === 'Remolque'), [items])

  const filtered = useMemo(() => {
    const base = tab === 'Tracto' ? tractos : remolques
    const q = search.toLowerCase()
    return !q ? base : base.filter((u) =>
      u.numero_economico.toLowerCase().includes(q) ||
      u.placas.toLowerCase().includes(q) ||
      `${u.marca} ${u.modelo}`.toLowerCase().includes(q)
    )
  }, [tractos, remolques, tab, search])

  function handleCreate() {
    setItems((prev) => [...prev, { ...form, id: uid(), anio: Number(form.anio), kilometraje: Number(form.kilometraje) || 0 }])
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
            placeholder="Buscar por No. económico, placas…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button
          onClick={() => { setForm(empty); setModalOpen(true) }}
          className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors"
        >
          <Plus size={15} /> Nueva unidad
        </button>
      </div>

      {/* Type tabs */}
      <div className="flex gap-1 mb-4 border-b border-slate-200">
        {TIPOS.map((t) => {
          const count = t === 'Tracto' ? tractos.length : remolques.length
          return (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2.5 text-sm font-medium transition-colors relative whitespace-nowrap ${
                tab === t ? 'text-blue-600' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Truck size={13} />
                {t}s
                <span className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${tab === t ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>
                  {count}
                </span>
              </span>
              {tab === t && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-t-full" />}
            </button>
          )
        })}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left">
              <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">No. Económico</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Marca / Modelo</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Año</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Placas</th>
              {tab === 'Tracto' && (
                <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Kilometraje</th>
              )}
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Estatus</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filtered.map((u) => (
              <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                      <Truck size={14} className="text-slate-400" />
                    </div>
                    <span className="font-semibold text-slate-800">{u.numero_economico}</span>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-slate-600">{u.marca} {u.modelo}</td>
                <td className="px-4 py-3.5 text-slate-600">{u.anio}</td>
                <td className="px-4 py-3.5 text-slate-600">{u.placas}</td>
                {tab === 'Tracto' && (
                  <td className="px-4 py-3.5 text-slate-600">{u.kilometraje?.toLocaleString()} km</td>
                )}
                <td className="px-4 py-3.5">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${estatusBadge[u.estatus] ?? 'bg-slate-100 text-slate-500'}`}>
                    {u.estatus}
                  </span>
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-1">
                    <button onClick={() => navigate(`/flota/unidades/${u.id}`)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
                      <Eye size={14} />
                    </button>
                    <button onClick={() => setDeleteId(u.id)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-slate-300 hover:text-red-400 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-12 text-center text-sm text-slate-400">Sin unidades que mostrar</td>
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
              <h2 className="text-base font-bold text-slate-800">Nueva unidad</h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 text-xl leading-none">×</button>
            </div>
            <div className="overflow-y-auto flex-1 px-6 py-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Tipo</label>
                  <select className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.tipo} onChange={set('tipo')}>
                    {TIPOS.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">No. Económico</label>
                  <input className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.numero_economico} onChange={set('numero_economico')} placeholder="T-104" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Marca</label>
                  <input className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.marca} onChange={set('marca')} />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Modelo</label>
                  <input className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.modelo} onChange={set('modelo')} />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Año</label>
                  <input type="number" min="1990" max="2030" className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.anio} onChange={set('anio')} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Placas</label>
                  <input className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.placas} onChange={set('placas')} />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Kilometraje</label>
                  <input type="number" className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.kilometraje} onChange={set('kilometraje')} placeholder="0" />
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
            <h3 className="text-base font-bold text-slate-800 mb-2">Eliminar unidad</h3>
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
