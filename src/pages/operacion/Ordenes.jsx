import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Search, Eye, Trash2, ArrowRight, Package } from 'lucide-react'
import { ORDENES, CLIENTES, uid } from '../../mocks/data'
import { formatCurrency } from '../../lib/utils'

const TABS = ['Todos', 'Pendiente', 'En tránsito', 'Completada', 'Cancelada']

const estatusBadge = {
  Completada:   'bg-emerald-100 text-emerald-700',
  'En tránsito':'bg-blue-100 text-blue-700',
  Asignada:     'bg-indigo-100 text-indigo-700',
  Cancelada:    'bg-red-100 text-red-700',
  Pendiente:    'bg-amber-100 text-amber-700',
}

const emptyTramo = { cliente: '', tipo_carga: '', peso: '', monto: '', origen: '', destino: '' }
const emptyForm  = { id_cliente: '', fecha_carga: '', tramos: [{ ...emptyTramo }] }

function TramoRow({ tramo, index, onChange, onRemove, clientes }) {
  const s = (k) => (e) => onChange(index, k, e.target.value)
  return (
    <div className="border border-slate-200 rounded-xl p-4 space-y-3 relative">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tramo {index + 1}</span>
        {index > 0 && (
          <button onClick={() => onRemove(index)} className="text-xs text-red-400 hover:text-red-600">Eliminar</button>
        )}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Tipo de carga</label>
          <input className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={tramo.tipo_carga} onChange={s('tipo_carga')} placeholder="Ej. Cemento" />
        </div>
        <div>
          <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Peso (kg)</label>
          <input type="number" className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={tramo.peso} onChange={s('peso')} placeholder="0" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Origen</label>
          <input className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={tramo.origen} onChange={s('origen')} placeholder="Ciudad" />
        </div>
        <div>
          <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Destino</label>
          <input className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={tramo.destino} onChange={s('destino')} placeholder="Ciudad" />
        </div>
      </div>
      <div>
        <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Monto</label>
        <input type="number" className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={tramo.monto} onChange={s('monto')} placeholder="0.00" />
      </div>
    </div>
  )
}

export default function Ordenes() {
  const navigate = useNavigate()
  const [items, setItems]         = useState(ORDENES)
  const [search, setSearch]       = useState('')
  const [tab, setTab]             = useState('Todos')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm]           = useState(emptyForm)
  const [deleteId, setDeleteId]   = useState(null)

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return items.filter((o) => {
      const matchSearch = !q || o.folio.toLowerCase().includes(q) || o.cliente?.nombre?.toLowerCase().includes(q) || o.origen?.toLowerCase().includes(q) || o.destino?.toLowerCase().includes(q)
      const matchTab = tab === 'Todos' || o.estatus === tab
      return matchSearch && matchTab
    })
  }, [items, search, tab])

  function setTramo(index, key, value) {
    setForm((f) => {
      const t = [...f.tramos]
      t[index] = { ...t[index], [key]: value }
      return { ...f, tramos: t }
    })
  }
  function addTramo() { setForm((f) => ({ ...f, tramos: [...f.tramos, { ...emptyTramo }] })) }
  function removeTramo(i) { setForm((f) => ({ ...f, tramos: f.tramos.filter((_, idx) => idx !== i) })) }

  function handleCreate() {
    const cliente = CLIENTES.find((c) => c.id === form.id_cliente)
    const n = items.length + 1
    const primerTramo = form.tramos[0] ?? {}
    setItems((prev) => [...prev, {
      id: uid(),
      folio: `ORD-${String(n + 6).padStart(3, '0')}`,
      id_cliente: form.id_cliente,
      cliente: { nombre: cliente?.razon_social ?? '' },
      origen: primerTramo.origen ?? '',
      destino: primerTramo.destino ?? '',
      tipo_carga: primerTramo.tipo_carga ?? '',
      peso: primerTramo.peso ? Number(primerTramo.peso) : 0,
      monto_total: form.tramos.reduce((sum, t) => sum + (Number(t.monto) || 0), 0),
      fecha_carga: form.fecha_carga,
      fecha_requerida: form.fecha_carga,
      estatus: 'Pendiente',
      created_at: new Date().toISOString().split('T')[0],
      tramos: form.tramos,
    }])
    setModalOpen(false)
    setForm(emptyForm)
  }

  const counts = useMemo(() => {
    const c = { Todos: items.length }
    TABS.slice(1).forEach((s) => { c[s] = items.filter((o) => o.estatus === s).length })
    return c
  }, [items])

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400 bg-white"
            placeholder="Buscar por folio, cliente o ruta…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button
          onClick={() => { setForm(emptyForm); setModalOpen(true) }}
          className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors"
        >
          <Plus size={15} /> Nueva orden
        </button>
      </div>

      {/* Status tabs */}
      <div className="flex gap-1 mb-4 border-b border-slate-200">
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

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left">
              <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Orden</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Ruta</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Carga</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Fecha carga</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Monto total</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Estatus</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filtered.map((o) => (
              <tr key={o.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3.5">
                  <p className="font-semibold text-slate-800">{o.folio}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{o.cliente?.nombre}</p>
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <span className="text-xs">{o.origen}</span>
                    <ArrowRight size={11} className="text-slate-300 shrink-0" />
                    <span className="text-xs">{o.destino}</span>
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-1.5">
                    <Package size={13} className="text-slate-300" />
                    <span className="text-xs text-slate-600">{o.tipo_carga}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{o.peso?.toLocaleString()} kg</p>
                </td>
                <td className="px-4 py-3.5 text-xs text-slate-600">{o.fecha_carga ?? o.fecha_requerida}</td>
                <td className="px-4 py-3.5 text-sm font-semibold text-slate-800">{formatCurrency(o.monto_total)}</td>
                <td className="px-4 py-3.5">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${estatusBadge[o.estatus] ?? 'bg-slate-100 text-slate-600'}`}>
                    {o.estatus}
                  </span>
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => navigate(`/operacion/ordenes/${o.id}`)}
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
                <td colSpan={7} className="px-5 py-12 text-center text-sm text-slate-400">Sin órdenes que mostrar</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal nueva orden */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between shrink-0">
              <h2 className="text-base font-bold text-slate-800">Nueva orden de trabajo</h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 text-xl leading-none">×</button>
            </div>

            <div className="overflow-y-auto flex-1 px-6 py-5 space-y-5">
              {/* Datos generales */}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Datos generales</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Cliente</label>
                    <select
                      className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400"
                      value={form.id_cliente}
                      onChange={(e) => setForm((f) => ({ ...f, id_cliente: e.target.value }))}
                    >
                      <option value="">Seleccionar…</option>
                      {CLIENTES.map((c) => <option key={c.id} value={c.id}>{c.razon_social}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Fecha de carga</label>
                    <input
                      type="date"
                      className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400"
                      value={form.fecha_carga}
                      onChange={(e) => setForm((f) => ({ ...f, fecha_carga: e.target.value }))}
                    />
                  </div>
                </div>
              </div>

              {/* Tramos */}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Tramos del viaje</p>
                <div className="space-y-3">
                  {form.tramos.map((t, i) => (
                    <TramoRow key={i} tramo={t} index={i} onChange={setTramo} onRemove={removeTramo} clientes={CLIENTES} />
                  ))}
                </div>
                <button
                  onClick={addTramo}
                  className="mt-3 flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                  <Plus size={14} /> Agregar tramo
                </button>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-2 shrink-0">
              <button onClick={() => setModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 border border-slate-200 rounded-xl transition-colors">
                Cancelar
              </button>
              <button onClick={handleCreate} className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors">
                Guardar orden
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm delete */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
            <h3 className="text-base font-bold text-slate-800 mb-2">Eliminar orden</h3>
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
