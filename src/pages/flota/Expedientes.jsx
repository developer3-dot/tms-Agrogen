import { useState, useMemo } from 'react'
import { Trash2 } from 'lucide-react'
import { EXPEDIENTES } from '../../mocks/data'
import { formatDate } from '../../lib/utils'
import Button from '../../components/ui/Button'
import DataTable from '../../components/ui/DataTable'
import ConfirmDialog from '../../components/ui/ConfirmDialog'

export default function Expedientes() {
  const [items, setItems]       = useState(EXPEDIENTES)
  const [deleteId, setDeleteId] = useState(null)

  const columns = useMemo(() => [
    { header: 'Nombre', accessorKey: 'nombre' },
    { header: 'Tipo', accessorKey: 'tipo' },
    { header: 'Unidad / Operador', accessorFn: (r) => r.unidad?.numero_economico ?? r.operador?.nombre ?? '—' },
    { header: 'Fecha', accessorFn: (r) => formatDate(r.created_at) },
    {
      header: '', id: 'acciones',
      cell: ({ row }) => <Button variant="ghost" size="icon" onClick={() => setDeleteId(row.original.id)}><Trash2 size={14} className="text-red-400" /></Button>,
    },
  ], [])

  return (
    <div>
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="text-sm font-semibold text-slate-700">Expedientes de flota</h2>
        </div>
        <DataTable columns={columns} data={items} />
      </div>

      <ConfirmDialog open={!!deleteId} title="Eliminar expediente" message="Esta acción no se puede deshacer." confirmLabel="Eliminar" variant="danger"
        onConfirm={() => { setItems((p) => p.filter((x) => x.id !== deleteId)); setDeleteId(null) }}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}
