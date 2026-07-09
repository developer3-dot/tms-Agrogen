import { useState, useMemo } from 'react'
import { Plus, Search, Trash2, Pencil, AlertTriangle, Eye } from 'lucide-react'
import { LIQUIDACIONES, OPERADORES, VIAJES, INCIDENCIAS, uid } from '../../mocks/data'
import { formatDate, formatCurrency } from '../../lib/utils'
import { useEvidenciasStore } from '../../store/evidencias'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import DataTable from '../../components/ui/DataTable'
import FormModal from '../../components/ui/FormModal'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import { inputCls } from '../../components/ui/Input'

const ESTATUSES = ['Pendiente', 'Pagada', 'Cancelada']
const estatusVariant = { Pendiente: 'warning', Pagada: 'success', Cancelada: 'danger' }
const empty = { id_operador: '', monto_total: '', concepto: '', estatus: 'Pendiente', fecha_pago: '' }

export default function Liquidaciones() {
  const [items, setItems]             = useState(LIQUIDACIONES)
  const [search, setSearch]           = useState('')
  const [estatus, setEstatus]         = useState('')
  const [modalOpen, setModalOpen]     = useState(false)
  const [editing, setEditing]         = useState(null)
  const [form, setForm]               = useState(empty)
  const [deleteId, setDeleteId]       = useState(null)
  const [evidenciaModal, setEvidenciaModal] = useState(null)

  const evidencias = useEvidenciasStore((s) => s.evidencias)

  const filtered = useMemo(() => items.filter((l) => {
    const q      = search.toLowerCase()
    const nombre = l.operador ? `${l.operador.nombre} ${l.operador.apellido}` : ''
    return (!q || l.folio?.toLowerCase().includes(q) || nombre.toLowerCase().includes(q) || (l.concepto ?? '').toLowerCase().includes(q)) &&
           (!estatus || l.estatus === estatus)
  }), [items, search, estatus])

  function handleSave() {
    const op      = OPERADORES.find((o) => o.id === form.id_operador)
    const operador = op ? { nombre: op.nombre, apellido: op.apellido } : null
    if (editing) {
      setItems((p) => p.map((x) => x.id === editing.id ? { ...x, ...form, operador } : x))
    } else {
      const n = items.length + 1
      setItems((p) => [...p, { ...form, id: uid(), folio: `LIQ-${String(n).padStart(3, '0')}`, id_viaje: null, operador }])
    }
    setModalOpen(false); setEditing(null); setForm(empty)
  }

  function openEdit(l) {
    setEditing(l)
    setForm({ id_operador: l.id_operador, monto_total: l.monto_total, concepto: l.concepto ?? '', estatus: l.estatus, fecha_pago: l.fecha_pago ?? '' })
    setModalOpen(true)
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const columns = useMemo(() => [
    { header: 'Folio',    accessorKey: 'folio' },
    { header: 'Operador', accessorFn: (r) => r.operador ? `${r.operador.nombre} ${r.operador.apellido}` : r.id_operador },
    { header: 'Concepto', accessorKey: 'concepto' },
    { header: 'Monto',    accessorFn: (r) => formatCurrency(r.monto_total) },
    { header: 'F. Pago',  accessorFn: (r) => formatDate(r.fecha_pago) },
    {
      header: 'Estatus', accessorKey: 'estatus',
      cell: ({ getValue }) => <Badge variant={estatusVariant[getValue()] ?? 'default'} dot>{getValue()}</Badge>,
    },
    {
      header: 'Entrega', id: 'entrega',
      cell: ({ row }) => {
        const liq  = row.original
        if (!liq.id_viaje) return <span className="text-xs text-slate-300">—</span>
        const ev   = evidencias[liq.id_viaje]
        const incs = INCIDENCIAS.filter((i) => i.id_viaje === liq.id_viaje)
        if (!ev) {
          return <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-amber-100 text-amber-700">Pendiente</span>
        }
        return (
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-green-100 text-green-700">Completa</span>
            {incs.length > 0 && (
              <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-red-100 text-red-700">
                {incs.length} incid.
              </span>
            )}
          </div>
        )
      },
    },
    {
      header: '', id: 'acciones',
      cell: ({ row }) => (
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" onClick={() => openEdit(row.original)}><Pencil size={13} /></Button>
          <Button variant="ghost" size="icon" onClick={() => setDeleteId(row.original.id)}><Trash2 size={13} className="text-red-400" /></Button>
          {row.original.id_viaje && (
            <Button variant="ghost" size="icon" title="Ver evidencia de entrega" onClick={() => setEvidenciaModal(row.original.id_viaje)}>
              <Eye size={13} className="text-slate-400" />
            </Button>
          )}
        </div>
      ),
    },
  ], [evidencias])

  const evModal    = evidenciaModal ? evidencias[evidenciaModal] : null
  const viajeModal = evidenciaModal ? VIAJES.find((v) => v.id === evidenciaModal) : null
  const incsModal  = evidenciaModal ? INCIDENCIAS.filter((i) => i.id_viaje === evidenciaModal) : []

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input className={`${inputCls} pl-8`} placeholder="Buscar…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className={`${inputCls} w-40`} value={estatus} onChange={(e) => setEstatus(e.target.value)}>
          <option value="">Todos los estatus</option>
          {ESTATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <Button onClick={() => { setEditing(null); setForm(empty); setModalOpen(true) }}><Plus size={14} /> Nueva liquidación</Button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <DataTable columns={columns} data={filtered} />
      </div>

      {/* Modal: crear / editar */}
      <FormModal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Editar liquidación' : 'Nueva liquidación'} size="md"
        footer={<><Button variant="secondary" size="sm" onClick={() => setModalOpen(false)}>Cancelar</Button><Button size="sm" onClick={handleSave}>Guardar</Button></>}
      >
        <div className="space-y-4">
          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Operador</label>
            <select className={inputCls} value={form.id_operador} onChange={set('id_operador')}>
              <option value="">Seleccionar operador</option>
              {OPERADORES.map((o) => <option key={o.id} value={o.id}>{o.nombre} {o.apellido}</option>)}
            </select>
          </div>
          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Concepto</label>
            <input className={inputCls} placeholder="Ej. Flete, Bono, Anticipo" value={form.concepto} onChange={set('concepto')} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Monto (MXN)</label>
              <input className={inputCls} type="number" min="0" value={form.monto_total} onChange={set('monto_total')} />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Fecha de pago</label>
              <input className={inputCls} type="date" value={form.fecha_pago} onChange={set('fecha_pago')} />
            </div>
          </div>
          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Estatus</label>
            <select className={inputCls} value={form.estatus} onChange={set('estatus')}>
              {ESTATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>
      </FormModal>

      {/* Modal: eliminar */}
      <ConfirmDialog open={!!deleteId} title="Eliminar liquidación" message="Esta acción no se puede deshacer." confirmLabel="Eliminar" variant="danger"
        onConfirm={() => { setItems((p) => p.filter((x) => x.id !== deleteId)); setDeleteId(null) }}
        onCancel={() => setDeleteId(null)}
      />

      {/* Modal: evidencia de entrega */}
      {evidenciaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-base font-bold text-slate-800">Evidencia de entrega</h3>
                <p className="text-xs text-slate-400 mt-0.5">{viajeModal?.folio}</p>
              </div>
              <button
                onClick={() => setEvidenciaModal(null)}
                className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500 text-xl leading-none"
              >
                ×
              </button>
            </div>

            {evModal ? (
              <div className="space-y-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Receptor</p>
                  <p className="text-sm font-semibold text-slate-800">{evModal.receptor_nombre}</p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-slate-50 rounded-xl p-3 text-center">
                    <p className="text-2xl font-bold text-slate-800">{evModal.fotos}</p>
                    <p className="text-xs text-slate-400 mt-0.5">Fotos</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-3 text-center">
                    <p className="text-sm font-bold mt-1" style={{ color: evModal.firma ? '#3d8b3d' : '#dc2626' }}>
                      {evModal.firma ? 'Sí' : 'No'}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">Firma</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-3 text-center">
                    <p className="text-2xl font-bold" style={{ color: '#f07521' }}>{evModal.calificacion}/5</p>
                    <p className="text-xs text-slate-400 mt-0.5">Calif.</p>
                  </div>
                </div>

                {incsModal.length > 0 && (
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Incidencias del viaje</p>
                    <div className="space-y-1.5">
                      {incsModal.map((inc) => (
                        <div key={inc.id} className="flex items-start gap-2 text-sm bg-red-50 rounded-lg px-3 py-2.5">
                          <AlertTriangle size={13} className="text-red-400 mt-0.5 shrink-0" />
                          <div>
                            <p className="font-semibold text-red-700 text-xs">{inc.tipo}</p>
                            <p className="text-xs text-red-500 mt-0.5">{inc.descripcion}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <p className="text-xs text-slate-400">
                    Entrega: {evModal.fecha_entrega?.replace('T', ' ') ?? '—'}
                  </p>
                  {incsModal.length === 0 ? (
                    <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-green-100 text-green-700">
                      Apto para pago
                    </span>
                  ) : (
                    <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-amber-100 text-amber-700">
                      Revisar incidencias
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <div className="py-8 text-center">
                <p className="text-sm text-slate-400">Sin evidencia registrada para este viaje.</p>
                <p className="text-xs text-slate-300 mt-1">El operador aún no ha confirmado la entrega.</p>
              </div>
            )}

            <button
              onClick={() => setEvidenciaModal(null)}
              className="w-full mt-5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-600 font-medium hover:bg-slate-50 transition-colors"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
