import { useState, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { Plus, Trash2, Pencil } from 'lucide-react'
import { ORDENES, MERCANCIAS, uid } from '../../mocks/data'
import { formatDate } from '../../lib/utils'
import { ESTATUS_ORDEN_VARIANT } from '../../components/ui/Badge'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import PageHeader from '../../components/ui/PageHeader'
import DataTable from '../../components/ui/DataTable'
import FormModal from '../../components/ui/FormModal'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import { inputCls } from '../../components/ui/Input'

const emptyMerc = { descripcion: '', cantidad: '', unidad: 'PZA', peso: '', volumen: '' }

function Field({ label, value }) {
  return <div><p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-0.5">{label}</p><p className="text-sm text-slate-800">{value || '—'}</p></div>
}

export default function DetalleOrden() {
  const { id } = useParams()
  const orden = ORDENES.find((o) => o.id === id) ?? ORDENES[0]

  const [mercancias, setMercancias] = useState(MERCANCIAS.filter((m) => m.id_orden === orden.id))
  const [modalOpen, setModalOpen]   = useState(false)
  const [editing, setEditing]       = useState(null)
  const [form, setForm]             = useState(emptyMerc)
  const [deleteId, setDeleteId]     = useState(null)

  function handleSave() {
    if (editing) {
      setMercancias((p) => p.map((x) => x.id === editing.id ? { ...x, ...form } : x))
    } else {
      setMercancias((p) => [...p, { ...form, id: uid(), id_orden: orden.id }])
    }
    setModalOpen(false); setEditing(null); setForm(emptyMerc)
  }

  function openEdit(m) { setEditing(m); setForm({ descripcion: m.descripcion, cantidad: m.cantidad, unidad: m.unidad, peso: m.peso, volumen: m.volumen ?? '' }); setModalOpen(true) }
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const columns = useMemo(() => [
    { header: 'Descripción', accessorKey: 'descripcion' },
    { header: 'Cantidad',    accessorKey: 'cantidad' },
    { header: 'Unidad',      accessorKey: 'unidad' },
    { header: 'Peso (kg)',   accessorKey: 'peso' },
    { header: 'Volumen m³',  accessorKey: 'volumen' },
    { header: '', id: 'acc', cell: ({ row }) => (
      <div className="flex gap-1">
        <Button variant="ghost" size="icon" onClick={() => openEdit(row.original)}><Pencil size={13} /></Button>
        <Button variant="ghost" size="icon" onClick={() => setDeleteId(row.original.id)}><Trash2 size={13} className="text-red-400" /></Button>
      </div>
    )},
  ], [])

  return (
    <div>
      <PageHeader title={orden.folio} subtitle={`${orden.origen} → ${orden.destino}`}
        badge={<Badge variant={ESTATUS_ORDEN_VARIANT[orden.estatus] ?? 'default'} dot>{orden.estatus}</Badge>}
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-700">Mercancías</h2>
              <Button size="sm" onClick={() => { setEditing(null); setForm(emptyMerc); setModalOpen(true) }}><Plus size={13} /> Agregar</Button>
            </div>
            <DataTable columns={columns} data={mercancias} />
          </div>
        </div>
        <div>
          <div className="sticky top-4 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
            <h2 className="text-sm font-semibold text-slate-700 border-b border-slate-100 pb-3">Información</h2>
            <Field label="Cliente"        value={orden.cliente?.nombre} />
            <Field label="Tipo de carga"  value={orden.tipo_carga} />
            <Field label="Peso total"     value={orden.peso ? `${orden.peso} kg` : null} />
            <Field label="F. Requerida"   value={formatDate(orden.fecha_requerida)} />
            <Field label="F. Creación"    value={formatDate(orden.created_at)} />
          </div>
        </div>
      </div>

      <FormModal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Editar mercancía' : 'Agregar mercancía'} size="md"
        footer={<><Button variant="secondary" size="sm" onClick={() => setModalOpen(false)}>Cancelar</Button><Button size="sm" onClick={handleSave}>Guardar</Button></>}
      >
        <div className="space-y-4">
          <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Descripción</label><input className={inputCls} value={form.descripcion} onChange={set('descripcion')} /></div>
          <div className="grid grid-cols-3 gap-3">
            <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Cantidad</label><input className={inputCls} type="number" value={form.cantidad} onChange={set('cantidad')} /></div>
            <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Unidad</label>
              <select className={inputCls} value={form.unidad} onChange={set('unidad')}>
                {['PZA', 'KG', 'TON', 'LT', 'M3', 'CAJA', 'PALLET'].map((u) => <option key={u}>{u}</option>)}
              </select>
            </div>
            <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Peso (kg)</label><input className={inputCls} type="number" value={form.peso} onChange={set('peso')} /></div>
          </div>
          <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Volumen (m³)</label><input className={inputCls} type="number" value={form.volumen} onChange={set('volumen')} /></div>
        </div>
      </FormModal>

      <ConfirmDialog open={!!deleteId} title="Eliminar mercancía" message="Esta acción no se puede deshacer." confirmLabel="Eliminar" variant="danger"
        onConfirm={() => { setMercancias((p) => p.filter((x) => x.id !== deleteId)); setDeleteId(null) }}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}
