import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Search, Eye, Trash2, Building2 } from 'lucide-react'
import { CLIENTES, uid } from '../../mocks/data'
import { formatCurrency } from '../../lib/utils'

const estatusBadge = { Activo: 'bg-emerald-100 text-emerald-700', Inactivo: 'bg-slate-100 text-slate-500' }
const empty = { razon_social: '', rfc: '', contacto: '', telefono: '', email: '', estatus: 'Activo', credito: '', dias_credito: '' }

export default function Clientes() {
  const navigate = useNavigate()
  const [items, setItems]         = useState(CLIENTES)
  const [search, setSearch]       = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm]           = useState(empty)
  const [deleteId, setDeleteId]   = useState(null)

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return !q ? items : items.filter((c) =>
      c.razon_social.toLowerCase().includes(q) ||
      c.rfc.toLowerCase().includes(q) ||
      c.contacto?.toLowerCase().includes(q)
    )
  }, [items, search])

  function handleCreate() {
    setItems((prev) => [...prev, {
      ...form, id: uid(),
      credito: Number(form.credito) || 0,
      dias_credito: Number(form.dias_credito) || 0,
    }])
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
            placeholder="Buscar cliente, RFC…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button
          onClick={() => { setForm(empty); setModalOpen(true) }}
          className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors"
        >
          <Plus size={15} /> Nuevo cliente
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left">
              <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Cliente</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">RFC</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Contacto</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Crédito</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Días cred.</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Estatus</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filtered.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                      <Building2 size={16} className="text-blue-500" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">{c.razon_social}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{c.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-slate-600">{c.rfc}</td>
                <td className="px-4 py-3.5">
                  <p className="text-slate-700">{c.contacto}</p>
                  <p className="text-xs text-slate-400">{c.telefono}</p>
                </td>
                <td className="px-4 py-3.5 font-semibold text-slate-800">{c.credito != null ? formatCurrency(c.credito) : '—'}</td>
                <td className="px-4 py-3.5 text-slate-600">{c.dias_credito != null ? `${c.dias_credito} días` : '—'}</td>
                <td className="px-4 py-3.5">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${estatusBadge[c.estatus] ?? 'bg-slate-100 text-slate-500'}`}>
                    {c.estatus}
                  </span>
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-1">
                    <button onClick={() => navigate(`/clientes/${c.id}`)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
                      <Eye size={14} />
                    </button>
                    <button onClick={() => setDeleteId(c.id)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-slate-300 hover:text-red-400 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-12 text-center text-sm text-slate-400">Sin clientes que mostrar</td>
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
              <h2 className="text-base font-bold text-slate-800">Nuevo cliente</h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 text-xl leading-none">×</button>
            </div>
            <div className="overflow-y-auto flex-1 px-6 py-5 space-y-4">
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Razón social</label>
                <input className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.razon_social} onChange={set('razon_social')} />
              </div>
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">RFC</label>
                <input className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.rfc} onChange={set('rfc')} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Contacto</label>
                  <input className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.contacto} onChange={set('contacto')} />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Teléfono</label>
                  <input type="tel" className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.telefono} onChange={set('telefono')} />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Email</label>
                <input type="email" className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.email} onChange={set('email')} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Crédito (MXN)</label>
                  <input type="number" min="0" className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.credito} onChange={set('credito')} placeholder="0" />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1 block">Días de crédito</label>
                  <input type="number" min="0" className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400" value={form.dias_credito} onChange={set('dias_credito')} placeholder="0" />
                </div>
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
            <h3 className="text-base font-bold text-slate-800 mb-2">Eliminar cliente</h3>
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
