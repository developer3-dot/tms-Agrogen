import { useState, useMemo } from 'react'
import { Plus, Trash2, Pencil } from 'lucide-react'
import { ROLES, uid } from '../../mocks/data'
import Button from '../../components/ui/Button'
import DataTable from '../../components/ui/DataTable'
import FormModal from '../../components/ui/FormModal'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import { inputCls } from '../../components/ui/Input'

const PERMISOS_DISPONIBLES = [
  'ordenes.ver', 'ordenes.crear', 'ordenes.editar', 'ordenes.eliminar',
  'viajes.ver', 'viajes.crear', 'viajes.editar',
  'operadores.ver', 'operadores.crear', 'operadores.editar', 'operadores.eliminar',
  'unidades.ver', 'unidades.crear', 'unidades.editar', 'unidades.eliminar',
  'clientes.ver', 'clientes.crear', 'clientes.editar', 'clientes.eliminar',
  'liquidaciones.ver', 'liquidaciones.crear', 'liquidaciones.editar',
  'mantenimiento.ver', 'mantenimiento.crear', 'mantenimiento.editar',
  'configuracion.ver', 'configuracion.editar',
]

const empty = { nombre: '', permisos: [] }

export default function Roles() {
  const [items, setItems]         = useState(ROLES)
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

  function togglePermiso(p) {
    setForm((f) => ({ ...f, permisos: f.permisos.includes(p) ? f.permisos.filter((x) => x !== p) : [...f.permisos, p] }))
  }

  function openEdit(r) {
    setEditing(r)
    setForm({ nombre: r.nombre, permisos: r.permisos ?? [] })
    setModalOpen(true)
  }

  const columns = useMemo(() => [
    { header: 'Nombre', accessorKey: 'nombre' },
    { header: 'Permisos', accessorFn: (r) => `${r.permisos?.length ?? 0} permisos` },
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
        <Button onClick={() => { setEditing(null); setForm(empty); setModalOpen(true) }}><Plus size={14} /> Nuevo rol</Button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <DataTable columns={columns} data={items} />
      </div>

      <FormModal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Editar rol' : 'Nuevo rol'} size="lg"
        footer={<><Button variant="secondary" size="sm" onClick={() => setModalOpen(false)}>Cancelar</Button><Button size="sm" onClick={handleSave}>Guardar</Button></>}
      >
        <div className="space-y-4">
          <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Nombre del rol</label><input className={inputCls} value={form.nombre} onChange={(e) => setForm((f) => ({ ...f, nombre: e.target.value }))} /></div>
          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">Permisos ({form.permisos.length} seleccionados)</label>
            <div className="grid grid-cols-2 gap-1 border border-slate-200 rounded-xl p-3 max-h-56 overflow-y-auto">
              {PERMISOS_DISPONIBLES.map((p) => (
                <label key={p} className="flex items-center gap-2 py-1 cursor-pointer text-sm text-slate-700 hover:text-blue-600">
                  <input type="checkbox" checked={form.permisos.includes(p)} onChange={() => togglePermiso(p)} className="accent-blue-600" />
                  {p}
                </label>
              ))}
            </div>
          </div>
        </div>
      </FormModal>

      <ConfirmDialog open={!!deleteId} title="Eliminar rol" message="Esta acción eliminará el rol y puede afectar a los usuarios asignados." confirmLabel="Eliminar" variant="danger"
        onConfirm={() => { setItems((p) => p.filter((x) => x.id !== deleteId)); setDeleteId(null) }}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}
