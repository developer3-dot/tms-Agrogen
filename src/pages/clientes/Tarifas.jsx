import { useState, useMemo } from 'react'
import { Plus, Trash2, Pencil, Search } from 'lucide-react'
import { TARIFAS, CLIENTES, uid } from '../../mocks/data'
import { formatCurrency } from '../../lib/utils'
import Button from '../../components/ui/Button'
import DataTable from '../../components/ui/DataTable'
import FormModal from '../../components/ui/FormModal'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import { inputCls } from '../../components/ui/Input'

const TIPOS = ['Por viaje', 'Por km', 'Por tonelada']
const empty = { id_cliente: '', origen: '', destino: '', precio: '', tipo: 'Por viaje' }

export default function Tarifas() {
  const [items, setItems]         = useState(TARIFAS)
  const [search, setSearch]       = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing]     = useState(null)
  const [form, setForm]           = useState(empty)
  const [deleteId, setDeleteId]   = useState(null)

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return !q ? items : items.filter((t) =>
      (t.cliente?.razon_social ?? '').toLowerCase().includes(q) ||
      t.origen.toLowerCase().includes(q) ||
      t.destino.toLowerCase().includes(q)
    )
  }, [items, search])

  function handleSave() {
    const cliente = CLIENTES.find((c) => c.id === form.id_cliente)
    if (editing) {
      setItems((p) => p.map((x) => x.id === editing.id ? { ...x, ...form, cliente: cliente ? { razon_social: cliente.razon_social } : x.cliente } : x))
    } else {
      setItems((p) => [...p, { ...form, id: uid(), cliente: cliente ? { razon_social: cliente.razon_social } : null }])
    }
    setModalOpen(false); setEditing(null); setForm(empty)
  }

  function openEdit(t) {
    setEditing(t)
    setForm({ id_cliente: t.id_cliente, origen: t.origen, destino: t.destino, precio: t.precio, tipo: t.tipo })
    setModalOpen(true)
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const columns = useMemo(() => [
    { header: 'Cliente', accessorFn: (r) => r.cliente?.razon_social ?? r.id_cliente },
    { header: 'Origen', accessorKey: 'origen' },
    { header: 'Destino', accessorKey: 'destino' },
    { header: 'Tipo', accessorKey: 'tipo' },
    { header: 'Precio', accessorFn: (r) => formatCurrency(r.precio) },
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
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input className={`${inputCls} pl-8`} placeholder="Buscar tarifa…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Button onClick={() => { setEditing(null); setForm(empty); setModalOpen(true) }}><Plus size={14} /> Nueva tarifa</Button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <DataTable columns={columns} data={filtered} />
      </div>

      <FormModal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Editar tarifa' : 'Nueva tarifa'} size="md"
        footer={<><Button variant="secondary" size="sm" onClick={() => setModalOpen(false)}>Cancelar</Button><Button size="sm" onClick={handleSave}>Guardar</Button></>}
      >
        <div className="space-y-4">
          <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Cliente</label>
            <select className={inputCls} value={form.id_cliente} onChange={set('id_cliente')}>
              <option value="">Seleccionar cliente</option>
              {CLIENTES.map((c) => <option key={c.id} value={c.id}>{c.razon_social}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Origen</label><input className={inputCls} value={form.origen} onChange={set('origen')} /></div>
            <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Destino</label><input className={inputCls} value={form.destino} onChange={set('destino')} /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Tipo</label><select className={inputCls} value={form.tipo} onChange={set('tipo')}>{TIPOS.map((t) => <option key={t}>{t}</option>)}</select></div>
            <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Precio (MXN)</label><input className={inputCls} type="number" min="0" value={form.precio} onChange={set('precio')} /></div>
          </div>
        </div>
      </FormModal>

      <ConfirmDialog open={!!deleteId} title="Eliminar tarifa" message="Esta acción no se puede deshacer." confirmLabel="Eliminar" variant="danger"
        onConfirm={() => { setItems((p) => p.filter((x) => x.id !== deleteId)); setDeleteId(null) }}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}
