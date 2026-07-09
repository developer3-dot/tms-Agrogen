import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Search, ArrowRight, Truck, User } from 'lucide-react'
import { VIAJES, OPERADORES, UNIDADES, ORDENES, uid } from '../../mocks/data'

const TABS = ['Todos', 'En tránsito', 'Pendiente', 'Completado', 'Cancelado']

const estatusBadge = {
  'En tránsito': 'bg-blue-100 text-blue-700',
  Pendiente:     'bg-amber-100 text-amber-700',
  Completado:    'bg-emerald-100 text-emerald-700',
  Cancelado:     'bg-red-100 text-red-700',
}

const empty = { id_operador: '', id_tracto: '', id_remolque: '', id_ordenes: [], fecha_salida: '', fecha_llegada_estimada: '' }

function ViajeCard({ viaje, onView }) {
  const op = viaje.operador
  const tr = viaje.tracto

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-5 pt-4 pb-3">
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="flex items-center gap-2.5">
              <p className="text-sm font-bold text-slate-800">{viaje.folio}</p>
              <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${estatusBadge[viaje.estatus] ?? 'bg-slate-100 text-slate-600'}`}>
                {viaje.estatus}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {viaje.id_ordenes?.length ?? 0} {viaje.id_ordenes?.length === 1 ? 'orden' : 'órdenes'}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => onView(viaje.id)}
              className="text-xs text-blue-600 font-medium hover:underline"
            >
              Ver detalle
            </button>
          </div>
        </div>

        {/* Meta */}
        <div className="flex items-center gap-4 text-xs text-slate-500">
          {op && (
            <div className="flex items-center gap-1.5">
              <User size={12} className="text-slate-300" />
              <span>{op.nombre} {op.apellido}</span>
            </div>
          )}
          {tr && (
            <div className="flex items-center gap-1.5">
              <Truck size={12} className="text-slate-300" />
              <span>{tr.numero_economico}</span>
              {tr.placas && <span className="text-slate-300">·</span>}
              {tr.placas && <span>{tr.placas}</span>}
            </div>
          )}
        </div>
      </div>

      {/* Fechas */}
      <div className="px-5 py-3 border-t border-slate-100 grid grid-cols-2 gap-4 text-xs bg-slate-50">
        <div>
          <p className="text-slate-400 mb-0.5">Fecha de salida</p>
          <p className="font-medium text-slate-700">{viaje.fecha_salida?.replace('T', ' ') ?? '—'}</p>
        </div>
        <div>
          <p className="text-slate-400 mb-0.5">Llegada estimada</p>
          <p className="font-medium text-slate-700">{viaje.fecha_llegada_estimada?.replace('T', ' ') ?? '—'}</p>
        </div>
      </div>
    </div>
  )
}

export default function Viajes() {
  const navigate = useNavigate()
  const [items, setItems]         = useState(VIAJES)
  const [search, setSearch]       = useState('')
  const [tab, setTab]             = useState('Todos')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm]           = useState(empty)

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return items.filter((v) => {
      const opNombre = `${v.operador?.nombre ?? ''} ${v.operador?.apellido ?? ''}`.toLowerCase()
      const matchSearch = !q || v.folio.toLowerCase().includes(q) || opNombre.includes(q)
      const matchTab = tab === 'Todos' || v.estatus === tab
      return matchSearch && matchTab
    })
  }, [items, search, tab])

  const counts = useMemo(() => {
    const c = { Todos: items.length }
    TABS.slice(1).forEach((s) => { c[s] = items.filter((v) => v.estatus === s).length })
    return c
  }, [items])

  function handleCreate() {
    const op  = OPERADORES.find((o) => o.id === form.id_operador)
    const tr  = UNIDADES.find((u) => u.id === form.id_tracto)
    const rem = UNIDADES.find((u) => u.id === form.id_remolque)
    const n   = items.length + 1
    setItems((prev) => [...prev, {
      ...form, id: uid(), folio: `VIA-${String(n + 3).padStart(3, '0')}`,
      operador: op  ? { nombre: op.nombre, apellido: op.apellido, telefono: op.telefono } : null,
      tracto:   tr  ? { numero_economico: tr.numero_economico, placas: tr.placas }         : null,
      remolque: rem ? { numero_economico: rem.numero_economico }                            : null,
      estatus: 'Pendiente', progreso: 0,
    }])
    setModalOpen(false)
    setForm(empty)
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  function toggleOrden(id) {
    setForm((f) => ({
      ...f,
      id_ordenes: f.id_ordenes.includes(id)
        ? f.id_ordenes.filter((x) => x !== id)
        : [...f.id_ordenes, id],
    }))
  }

  const tractos    = UNIDADES.filter((u) => u.tipo === 'Tracto')
  const remolques  = UNIDADES.filter((u) => u.tipo === 'Remolque')
  const pendientes = ORDENES.filter((o) => ['Pendiente', 'Asignada'].includes(o.estatus))

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400 bg-white"
            placeholder="Buscar por folio u operador…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button
          onClick={() => { setForm(empty); setModalOpen(true) }}
          className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors"
        >
          <Plus size={15} /> Nuevo viaje
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-5 border-b border-slate-200">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-sm font-medium transition-colors relative whitespace-nowrap ${
              tab === t ? 'text-blue-600' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {t}
            {counts[t] > 0 && (
              <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full font-semibold ${tab === t ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>
                {counts[t]}
              </span>
            )}
            {tab === t && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-t-full" />}
          </button>
        ))}
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((v) => (
          <ViajeCard key={v.id} viaje={v} onView={(id) => navigate(`/operacion/viajes/${id}`)} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-16 text-center text-sm text-slate-400">
            Sin viajes que mostrar
          </div>
        )}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between shrink-0">
              <h2 className="text-base font-bold text-slate-800">Nuevo viaje</h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 text-xl leading-none">×</button>
            </div>
            <div className="overflow-y-auto flex-1 px-6 py-5 space-y-4">
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Operador</label>
                <select className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.id_operador} onChange={set('id_operador')}>
                  <option value="">Seleccionar</option>
                  {OPERADORES.map((o) => <option key={o.id} value={o.id}>{o.nombre} {o.apellido}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Tracto</label>
                  <select className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.id_tracto} onChange={set('id_tracto')}>
                    <option value="">Seleccionar</option>
                    {tractos.map((u) => <option key={u.id} value={u.id}>{u.numero_economico} — {u.placas}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Remolque</label>
                  <select className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.id_remolque} onChange={set('id_remolque')}>
                    <option value="">Sin remolque</option>
                    {remolques.map((u) => <option key={u.id} value={u.id}>{u.numero_economico} — {u.placas}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Fecha salida</label>
                  <input type="datetime-local" className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.fecha_salida} onChange={set('fecha_salida')} />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Llegada estimada</label>
                  <input type="datetime-local" className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.fecha_llegada_estimada} onChange={set('fecha_llegada_estimada')} />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-2 block">Órdenes ({form.id_ordenes.length} seleccionadas)</label>
                <div className="border border-slate-200 rounded-xl max-h-40 overflow-y-auto divide-y divide-slate-100">
                  {pendientes.map((o) => (
                    <label key={o.id} className="flex items-center gap-3 px-3 py-2 cursor-pointer hover:bg-slate-50">
                      <input type="checkbox" checked={form.id_ordenes.includes(o.id)} onChange={() => toggleOrden(o.id)} className="accent-blue-600" />
                      <span className="text-sm text-slate-700">{o.folio} — {o.origen} <ArrowRight size={10} className="inline" /> {o.destino}</span>
                    </label>
                  ))}
                  {pendientes.length === 0 && <p className="px-3 py-4 text-sm text-slate-400 text-center">Sin órdenes pendientes</p>}
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-2 shrink-0">
              <button onClick={() => setModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-xl">Cancelar</button>
              <button onClick={handleCreate} className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-xl">Crear viaje</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
