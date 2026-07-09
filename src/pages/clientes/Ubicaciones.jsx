import { useState, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { Plus, Trash2, Pencil } from 'lucide-react'
import { CLIENTES, UBICACIONES, uid } from '../../mocks/data'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import DataTable from '../../components/ui/DataTable'
import FormModal from '../../components/ui/FormModal'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import PageHeader from '../../components/ui/PageHeader'
import { inputCls } from '../../components/ui/Input'

const TIPOS = ['Origen', 'Destino', 'Ambos']
const tipoVariant = { Origen: 'info', Destino: 'success', Ambos: 'purple' }
const empty = { nombre: '', direccion: '', ciudad: '', estado: '', tipo: 'Destino', referencia: '', contacto: '', telefono: '' }

export default function Ubicaciones() {
  const { id } = useParams()
  const cliente = CLIENTES.find((c) => c.id === id) ?? CLIENTES[0]

  const [items, setItems]         = useState(UBICACIONES.filter((u) => u.id_cliente === cliente.id))
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing]     = useState(null)
  const [form, setForm]           = useState(empty)
  const [deleteId, setDeleteId]   = useState(null)

  function handleSave() {
    if (editing) {
      setItems((p) => p.map((x) => x.id === editing.id ? { ...x, ...form } : x))
    } else {
      setItems((p) => [...p, { ...form, id: uid(), id_cliente: cliente.id }])
    }
    setModalOpen(false); setEditing(null); setForm(empty)
  }

  function openEdit(u) {
    setEditing(u)
    setForm({ nombre: u.nombre, direccion: u.direccion, ciudad: u.ciudad, estado: u.estado, tipo: u.tipo, referencia: u.referencia ?? '', contacto: u.contacto ?? '', telefono: u.telefono ?? '' })
    setModalOpen(true)
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const columns = useMemo(() => [
    { header: 'Nombre', accessorKey: 'nombre' },
    { header: 'Dirección', accessorKey: 'direccion' },
    { header: 'Ciudad', accessorKey: 'ciudad' },
    { header: 'Estado', accessorKey: 'estado' },
    { header: 'Tipo', accessorKey: 'tipo', cell: ({ getValue }) => <Badge variant={tipoVariant[getValue()] ?? 'default'}>{getValue()}</Badge> },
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
      <PageHeader title="Ubicaciones" subtitle={cliente.razon_social} />

      <div className="flex justify-end mb-4">
        <Button onClick={() => { setEditing(null); setForm(empty); setModalOpen(true) }}><Plus size={14} /> Nueva ubicación</Button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <DataTable columns={columns} data={items} />
      </div>

      <FormModal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Editar ubicación' : 'Nueva ubicación'} size="lg"
        footer={<><Button variant="secondary" size="sm" onClick={() => setModalOpen(false)}>Cancelar</Button><Button size="sm" onClick={handleSave}>Guardar</Button></>}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Nombre</label><input className={inputCls} placeholder="Ej. Planta Monterrey" value={form.nombre} onChange={set('nombre')} /></div>
            <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Tipo</label><select className={inputCls} value={form.tipo} onChange={set('tipo')}>{TIPOS.map((t) => <option key={t}>{t}</option>)}</select></div>
          </div>
          <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Dirección</label><input className={inputCls} value={form.direccion} onChange={set('direccion')} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Ciudad</label><input className={inputCls} value={form.ciudad} onChange={set('ciudad')} /></div>
            <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Estado</label><input className={inputCls} value={form.estado} onChange={set('estado')} /></div>
          </div>
          <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Referencia</label><input className={inputCls} placeholder="Ej. Bodega 3, puerta norte" value={form.referencia} onChange={set('referencia')} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Contacto</label><input className={inputCls} value={form.contacto} onChange={set('contacto')} /></div>
            <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Teléfono</label><input className={inputCls} type="tel" value={form.telefono} onChange={set('telefono')} /></div>
          </div>
        </div>
      </FormModal>

      <ConfirmDialog open={!!deleteId} title="Eliminar ubicación" message="Esta acción no se puede deshacer." confirmLabel="Eliminar" variant="danger"
        onConfirm={() => { setItems((p) => p.filter((x) => x.id !== deleteId)); setDeleteId(null) }}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}
