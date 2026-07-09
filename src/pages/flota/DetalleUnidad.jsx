import { useParams } from 'react-router-dom'
import { UNIDADES, HISTORIAL_UNIDAD } from '../../mocks/data'
import { formatDate, formatCurrency } from '../../lib/utils'
import Badge from '../../components/ui/Badge'
import PageHeader from '../../components/ui/PageHeader'

const estatusVariant = { Disponible: 'success', 'En ruta': 'info', Mantenimiento: 'warning', 'Fuera de servicio': 'danger' }
const mantEstatus = { Programado: 'info', 'En proceso': 'warning', Completado: 'success', Cancelado: 'danger' }

function Field({ label, value }) {
  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-0.5">{label}</p>
      <p className="text-sm text-slate-800">{value || '—'}</p>
    </div>
  )
}

export default function DetalleUnidad() {
  const { id } = useParams()
  const unidad   = UNIDADES.find((u) => u.id === id) ?? UNIDADES[0]
  const historial = HISTORIAL_UNIDAD.filter((h) => h.id_unidad === unidad.id)

  return (
    <div>
      <PageHeader
        title={unidad.numero_economico}
        subtitle={`${unidad.marca} ${unidad.modelo} ${unidad.anio} — ${unidad.placas}`}
        badge={<Badge variant={estatusVariant[unidad.estatus] ?? 'default'} dot>{unidad.estatus}</Badge>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100">
              <h2 className="text-sm font-semibold text-slate-700">Historial de mantenimiento</h2>
            </div>
            <div className="divide-y divide-slate-100">
              {historial.length === 0 ? (
                <p className="text-slate-400 text-sm px-5 py-8 text-center">Sin registros de mantenimiento</p>
              ) : (
                historial.map((h) => (
                  <div key={h.id} className="flex items-start justify-between px-5 py-4">
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="text-sm font-medium text-slate-800">{h.tipo_mantenimiento}</p>
                        <Badge variant={mantEstatus[h.estatus] ?? 'default'}>{h.estatus}</Badge>
                      </div>
                      <p className="text-xs text-slate-500">{h.descripcion}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{formatDate(h.fecha)}</p>
                    </div>
                    <p className="text-sm font-semibold text-slate-700">{formatCurrency(h.costo)}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div>
          <div className="sticky top-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
              <h2 className="text-sm font-semibold text-slate-700 border-b border-slate-100 pb-3">Información</h2>
              <Field label="Tipo" value={unidad.tipo} />
              <Field label="No. Económico" value={unidad.numero_economico} />
              <Field label="Marca" value={unidad.marca} />
              <Field label="Modelo" value={unidad.modelo} />
              <Field label="Año" value={String(unidad.anio)} />
              <Field label="Placas" value={unidad.placas} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
