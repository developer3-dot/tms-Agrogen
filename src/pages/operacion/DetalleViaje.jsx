import { useState, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { Plus, Trash2, AlertTriangle, Phone } from 'lucide-react'
import { VIAJES, PARADAS, INCIDENCIAS, uid } from '../../mocks/data'
import { formatDate, formatDateTime } from '../../lib/utils'
import { ESTATUS_VIAJE_VARIANT } from '../../components/ui/Badge'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import PageHeader from '../../components/ui/PageHeader'
import FormModal from '../../components/ui/FormModal'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import { inputCls } from '../../components/ui/Input'

const ESTATUSES_VIAJE   = ['Pendiente', 'En tránsito', 'Completado', 'Cancelado']
const TIPOS_PARADA      = ['Carga', 'Descarga', 'Escala']
const ESTATUSES_PARADA  = ['Pendiente', 'En camino', 'Llegó', 'Completada']
const emptyParada = { tipo: 'Descarga', direccion: '', referencia: '', contacto: '', telefono: '', estatus: 'Pendiente' }
const emptyInc    = { tipo: '', descripcion: '' }
const paradaVariant = { Pendiente: 'muted', 'En camino': 'warning', 'Llegó': 'info', Completada: 'success' }

function Field({ label, value }) {
  return <div><p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-0.5">{label}</p><p className="text-sm text-slate-800">{value || '—'}</p></div>
}

export default function DetalleViaje() {
  const { id } = useParams()
  const [viaje, setViaje]         = useState(VIAJES.find((v) => v.id === id) ?? VIAJES[0])
  const [paradas, setParadas]     = useState(PARADAS.filter((p) => p.id_viaje === viaje.id))
  const [incidencias, setInc]     = useState(INCIDENCIAS.filter((i) => i.id_viaje === viaje.id))
  const [paradaModal, setParadaModal]   = useState(false)
  const [incModal, setIncModal]         = useState(false)
  const [formParada, setFormParada]     = useState(emptyParada)
  const [formInc, setFormInc]           = useState(emptyInc)
  const [deleteId, setDeleteId]         = useState(null)

  const setp = (k) => (e) => setFormParada((f) => ({ ...f, [k]: e.target.value }))
  const seti = (k) => (e) => setFormInc((f) => ({ ...f, [k]: e.target.value }))

  return (
    <div>
      <PageHeader
        title={viaje.folio}
        subtitle={`${viaje.operador?.nombre} ${viaje.operador?.apellido} — ${viaje.tracto?.numero_economico}`}
        badge={<Badge variant={ESTATUS_VIAJE_VARIANT[viaje.estatus] ?? 'default'} dot>{viaje.estatus}</Badge>}
        actions={
          <div className="flex flex-wrap gap-2">
            {ESTATUSES_VIAJE.filter((s) => s !== viaje.estatus).map((s) => (
              <Button key={s} variant="outline" size="sm" onClick={() => setViaje((v) => ({ ...v, estatus: s }))}>→ {s}</Button>
            ))}
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          {/* Paradas */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-700">Paradas</h2>
              <Button size="sm" onClick={() => { setFormParada(emptyParada); setParadaModal(true) }}><Plus size={13} /> Agregar</Button>
            </div>
            <div className="divide-y divide-slate-100">
              {paradas.length === 0 ? <p className="text-slate-400 text-sm px-5 py-8 text-center">Sin paradas</p> :
                paradas.map((p, i) => (
                  <div key={p.id} className="flex items-start gap-3 px-5 py-4">
                    <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold mt-0.5 shrink-0">{i + 1}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-xs font-semibold text-slate-500 uppercase">{p.tipo}</span>
                        <Badge variant={paradaVariant[p.estatus] ?? 'default'} dot>{p.estatus}</Badge>
                      </div>
                      <p className="text-sm text-slate-800 truncate">{p.direccion}</p>
                      {p.referencia && <p className="text-xs text-slate-400">{p.referencia}</p>}
                      {p.contacto && <p className="text-xs text-slate-500 mt-0.5">{p.contacto}{p.telefono && <a href={`tel:${p.telefono}`} className="ml-2 text-blue-500">{p.telefono}</a>}</p>}
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => setDeleteId(p.id)}><Trash2 size={13} className="text-red-400" /></Button>
                  </div>
                ))
              }
            </div>
          </div>
          {/* Incidencias */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-700">Incidencias</h2>
              <Button size="sm" variant="outline" onClick={() => { setFormInc(emptyInc); setIncModal(true) }}><AlertTriangle size={13} /> Reportar</Button>
            </div>
            <div className="divide-y divide-slate-100">
              {incidencias.length === 0 ? <p className="text-slate-400 text-sm px-5 py-8 text-center">Sin incidencias</p> :
                incidencias.map((inc) => (
                  <div key={inc.id} className="px-5 py-3">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-semibold text-amber-600">{inc.tipo}</span>
                      <span className="text-xs text-slate-400">{formatDateTime(inc.created_at)}</span>
                    </div>
                    <p className="text-sm text-slate-700">{inc.descripcion}</p>
                  </div>
                ))
              }
            </div>
          </div>
        </div>

        <div>
          <div className="sticky top-4 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
            <h2 className="text-sm font-semibold text-slate-700 border-b border-slate-100 pb-3">Detalles</h2>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-0.5">Operador</p>
              <p className="text-sm font-semibold text-slate-800">{viaje.operador?.nombre} {viaje.operador?.apellido}</p>
              {viaje.operador?.telefono && (
                <a
                  href={`tel:${viaje.operador.telefono}`}
                  className="inline-flex items-center gap-1 text-xs mt-0.5 font-medium hover:underline"
                  style={{ color: '#3d8b3d' }}
                >
                  <Phone size={11} /> {viaje.operador.telefono}
                </a>
              )}
            </div>
            <Field label="Tracto"   value={viaje.tracto?.numero_economico} />
            <Field label="Remolque" value={viaje.remolque?.numero_economico ?? 'Sin remolque'} />
            <Field label="Órdenes"  value={viaje.id_ordenes?.length ?? 0} />
            <Field label="Salida"   value={formatDateTime(viaje.fecha_salida)} />
            <Field label="ETA"      value={formatDateTime(viaje.fecha_llegada_estimada)} />
          </div>
        </div>
      </div>

      <FormModal open={paradaModal} onClose={() => setParadaModal(false)} title="Nueva parada" size="md"
        footer={<><Button variant="secondary" size="sm" onClick={() => setParadaModal(false)}>Cancelar</Button><Button size="sm" onClick={() => { setParadas((p) => [...p, { ...formParada, id: uid(), id_viaje: viaje.id }]); setParadaModal(false) }}>Guardar</Button></>}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Tipo</label><select className={inputCls} value={formParada.tipo} onChange={setp('tipo')}>{TIPOS_PARADA.map((t) => <option key={t}>{t}</option>)}</select></div>
            <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Estatus</label><select className={inputCls} value={formParada.estatus} onChange={setp('estatus')}>{ESTATUSES_PARADA.map((s) => <option key={s}>{s}</option>)}</select></div>
          </div>
          <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Dirección</label><input className={inputCls} value={formParada.direccion} onChange={setp('direccion')} /></div>
          <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Referencia</label><input className={inputCls} value={formParada.referencia} onChange={setp('referencia')} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Contacto</label><input className={inputCls} value={formParada.contacto} onChange={setp('contacto')} /></div>
            <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Teléfono</label><input className={inputCls} type="tel" value={formParada.telefono} onChange={setp('telefono')} /></div>
          </div>
        </div>
      </FormModal>

      <FormModal open={incModal} onClose={() => setIncModal(false)} title="Reportar incidencia" size="sm"
        footer={<><Button variant="secondary" size="sm" onClick={() => setIncModal(false)}>Cancelar</Button><Button size="sm" onClick={() => { setInc((p) => [...p, { ...formInc, id: uid(), id_viaje: viaje.id, created_at: new Date().toISOString() }]); setIncModal(false) }}>Reportar</Button></>}
      >
        <div className="space-y-4">
          <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Tipo</label>
            <select className={inputCls} value={formInc.tipo} onChange={seti('tipo')}><option value="">Seleccionar tipo</option>{['Accidente','Desvío','Falla mecánica','Clima','Retraso','Otro'].map((t) => <option key={t}>{t}</option>)}</select>
          </div>
          <div><label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Descripción</label><textarea className={inputCls} rows={3} value={formInc.descripcion} onChange={seti('descripcion')} /></div>
        </div>
      </FormModal>

      <ConfirmDialog open={!!deleteId} title="Eliminar parada" message="Esta acción no se puede deshacer." confirmLabel="Eliminar" variant="danger"
        onConfirm={() => { setParadas((p) => p.filter((x) => x.id !== deleteId)); setDeleteId(null) }}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}
