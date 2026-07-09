import { useState, useMemo } from 'react'
import { Plus, Search, Trash2, Pencil } from 'lucide-react'
import { USUARIOS, ROLES, uid } from '../../mocks/data'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import DataTable from '../../components/ui/DataTable'
import FormModal from '../../components/ui/FormModal'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import { inputCls } from '../../components/ui/Input'

const estatusVariant = { Activo: 'success', Inactivo: 'muted' }
const empty = { nombre: '', email: '', password: '', id_rol: '', estatus: 'Activo' }

export default function Usuarios() {
  const [items, setItems]         = useState(USUARIOS)
  const [search, setSearch]       = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing]     = useState(null)
  const [form, setForm]           = useState(empty)
  const [deleteId, setDeleteId]   = useState(null)

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return !q ? items : items.filter((u) => u.nombre.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
  }, [items, search])

  function handleSave() {
    const rol = ROLES.find((r) => r.id === form.id_rol)
    const rolObj = rol ? { nombre: rol.nombre } : null
    if (editing) {
      setItems((p) => p.map((x) => x.id === editing.id ? { ...x, ...form, rol: rolObj } : x))
    } else {
      setItems((p) => [...p, { ...form, id: uid(), rol: rolObj }])
    }
    setModalOpen(false); setEditing(null); setForm(empty)
  }

  function openEdit(u) {
    setEditing(u)
    setForm({ nombre: u.nombre, email: u.email, password: '', id_rol: u.id_rol, estatus: u.estatus })
    setModalOpen(true)
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const columns = useMemo(() => [
    { header: 'Nombre', accessorKey: 'nombre' },
    { header: 'Email', accessorKey: 'email' },
    { header: 'Rol', accessorFn: (r) => r.rol?.nombre ?? r.id_rol },
    { header: 'Estatus', accessorKey: 'estatus', cell: ({ getValue }) => <Badge variant={estatusVariant[getValue()] ?? 'default'} dot>{getValue()}</Badge> },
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
          <input className={`${inputCls} pl-8`} placeholder="Buscar usuario…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Button onClick={() => { setEditing(null); setForm(empty); setModalOpen(true) }}><Plus size={14} /> Nuevo usuario</Button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <DataTable columns={columns} data={filtered} />
      </div>

      <FormModal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Editar usuario' : 'Nuevo usuario'} size="md"
        footer={<><Button variant="secondary" size="sm" onClick={() => setModalOpen(false)}>Cancelar</Button><Button size="sm" onClick={handleSave}>Guardar</Button></>}
      >
        <div className="space-y-4">
          <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Nombre</label><input className={inputCls} value={form.nombre} onChange={set('nombre')} /></div>
          <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Email</label><input className={inputCls} type="email" value={form.email} onChange={set('email')} /></div>
          <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Contraseña {editing ? '(dejar vacío para no cambiar)' : ''}</label><input className={inputCls} type="password" value={form.password} onChange={set('password')} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Rol</label>
              <select className={inputCls} value={form.id_rol} onChange={set('id_rol')}>
                <option value="">Seleccionar rol</option>
                {ROLES.map((r) => <option key={r.id} value={r.id}>{r.nombre}</option>)}
              </select>
            </div>
            <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Estatus</label>
              <select className={inputCls} value={form.estatus} onChange={set('estatus')}><option>Activo</option><option>Inactivo</option></select>
            </div>
          </div>
        </div>
      </FormModal>

      <ConfirmDialog open={!!deleteId} title="Eliminar usuario" message="Esta acción no se puede deshacer." confirmLabel="Eliminar" variant="danger"
        onConfirm={() => { setItems((p) => p.filter((x) => x.id !== deleteId)); setDeleteId(null) }}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}
