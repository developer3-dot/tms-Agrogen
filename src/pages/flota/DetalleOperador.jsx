import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Trash2, Upload } from 'lucide-react'
import { OPERADORES, DOCUMENTOS, uid } from '../../mocks/data'
import { formatDate } from '../../lib/utils'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import PageHeader from '../../components/ui/PageHeader'
import ValidatedUploader from '../../components/ui/ValidatedUploader'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import { inputCls } from '../../components/ui/Input'

const estatusVariant = { Activo: 'success', Inactivo: 'muted', 'En ruta': 'info' }

function Field({ label, value }) {
  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-0.5">{label}</p>
      <p className="text-sm text-slate-800">{value || '—'}</p>
    </div>
  )
}

export default function DetalleOperador() {
  const { id } = useParams()
  const operador = OPERADORES.find((o) => o.id === id) ?? OPERADORES[0]

  const [documentos, setDocumentos] = useState(DOCUMENTOS.filter((d) => d.id_operador === operador.id))
  const [file, setFile]             = useState(null)
  const [docNombre, setDocNombre]   = useState('')
  const [deleteId, setDeleteId]     = useState(null)

  function handleUpload() {
    if (!file) return
    setDocumentos((prev) => [...prev, { id: uid(), id_operador: operador.id, nombre: docNombre || file.name, created_at: new Date().toISOString().split('T')[0] }])
    setFile(null); setDocNombre('')
  }

  return (
    <div>
      <PageHeader
        title={`${operador.nombre} ${operador.apellido}`}
        subtitle={`Licencia ${operador.tipo_licencia} — ${operador.no_licencia}`}
        badge={<Badge variant={estatusVariant[operador.estatus] ?? 'default'} dot>{operador.estatus}</Badge>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100">
              <h2 className="text-sm font-semibold text-slate-700">Documentos</h2>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Nombre del documento</label>
                  <input className={inputCls} placeholder="Ej. Licencia, IMSS, Contrato" value={docNombre} onChange={(e) => setDocNombre(e.target.value)} />
                </div>
                <ValidatedUploader label="Archivo" value={file} onFile={setFile} />
              </div>
              {file && (
                <Button size="sm" onClick={handleUpload}>
                  <Upload size={13} /> Subir documento
                </Button>
              )}
              <div className="divide-y divide-slate-100">
                {documentos.length === 0 ? (
                  <p className="text-slate-400 text-sm py-4 text-center">Sin documentos cargados</p>
                ) : (
                  documentos.map((d) => (
                    <div key={d.id} className="flex items-center justify-between py-2.5">
                      <div>
                        <p className="text-sm text-slate-700">{d.nombre}</p>
                        <p className="text-xs text-slate-400">{formatDate(d.created_at)}</p>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteId(d.id)}>
                        <Trash2 size={13} className="text-red-400" />
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="sticky top-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
              <h2 className="text-sm font-semibold text-slate-700 border-b border-slate-100 pb-3">Información</h2>
              <Field label="Nombre completo" value={`${operador.nombre} ${operador.apellido}`} />
              <Field label="No. licencia" value={operador.no_licencia} />
              <Field label="Tipo licencia" value={operador.tipo_licencia} />
              <Field label="Vigencia licencia" value={formatDate(operador.vigencia_licencia)} />
              <Field label="Teléfono" value={operador.telefono} />
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog open={!!deleteId} title="Eliminar documento" message="Esta acción no se puede deshacer." confirmLabel="Eliminar" variant="danger"
        onConfirm={() => { setDocumentos((p) => p.filter((x) => x.id !== deleteId)); setDeleteId(null) }}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}
