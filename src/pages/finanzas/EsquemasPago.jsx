import { useState, useMemo } from 'react'
import { Plus, Trash2, Pencil } from 'lucide-react'
import { ESQUEMAS, uid } from '../../mocks/data'
import Button from '../../components/ui/Button'
import DataTable from '../../components/ui/DataTable'
import FormModal from '../../components/ui/FormModal'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import { inputCls } from '../../components/ui/Input'

const TIPOS = ['Fijo', 'Por km', 'Por tonelada', 'Porcentaje del flete']
const empty = { nombre: '', tipo: 'Fijo', valor: '', descripcion: '' }

export default function EsquemasPago() {
  const [items, setItems]         = useState(ESQUEMAS)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing]     = useState(null)
  const [form, setForm]           = useState(empty)
  const [deleteId, setDeleteId]   = useState(null)

  function handleSave() {
    if (editing) {
      setItems((p) => p.map((x) => x.id === editing.id ? { ...x, ...form } : x))
    } else {
      setItems((p) => [...p, { ...form, id: uid() }])
    }
    setModalOpen(false); setEditing(null); setForm(empty)
  }

  function openEdit(e) {
    setEditing(e)
    setForm({ nombre: e.nombre, tipo: e.tipo, valor: e.valor, descripcion: e.descripcion ?? '' })
    setModalOpen(true)
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const columns = useMemo(() => [
    { header: 'Nombre', accessorKey: 'nombre' },
    { header: 'Tipo', accessorKey: 'tipo' },
    { header: 'Valor', accessorKey: 'valor' },
    { header: 'Descripción', accessorKey: 'descripcion' },
    {
      header: '', id: 'acciones',
      cell: ({ row }) => (
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" onClick={() => openEdit(row.original)}><Pencil size={13} /></Button>
          <Button variant="ghost" size="icon" onClick={() => setDeleteId(row.original.id)}><Trash2 size={13} className="text-red-400" /></Button>
        </div>
      ),
    },
  ], [])

  return (
    <div>
      <div className="flex justify-end mb-5">
        <Button onClick={() => { setEditing(null); setForm(empty); setModalOpen(true) }}><Plus size={14} /> Nuevo esquema</Button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <DataTable columns={columns} data={items} />
      </div>

      <FormModal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Editar esquema' : 'Nuevo esquema de pago'} size="md"
        footer={<><Button variant="secondary" size="sm" onClick={() => setModalOpen(false)}>Cancelar</Button><Button size="sm" onClick={handleSave}>Guardar</Button></>}
      >
        <div className="space-y-4">
          <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Nombre</label><input className={inputCls} placeholder="Ej. Operador estándar MX" value={form.nombre} onChange={set('nombre')} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Tipo</label><select className={inputCls} value={form.tipo} onChange={set('tipo')}>{TIPOS.map((t) => <option key={t}>{t}</option>)}</select></div>
            <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Valor</label><input className={inputCls} type="number" min="0" value={form.valor} onChange={set('valor')} /></div>
          </div>
          <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Descripción</label><textarea className={inputCls} rows={2} value={form.descripcion} onChange={set('descripcion')} /></div>
        </div>
      </FormModal>

      <ConfirmDialog open={!!deleteId} title="Eliminar esquema" message="Esta acción no se puede deshacer." confirmLabel="Eliminar" variant="danger"
        onConfirm={() => { setItems((p) => p.filter((x) => x.id !== deleteId)); setDeleteId(null) }}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}
