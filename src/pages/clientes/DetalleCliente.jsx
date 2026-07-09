import { useParams, useNavigate } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { CLIENTES } from '../../mocks/data'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import PageHeader from '../../components/ui/PageHeader'

const estatusVariant = { Activo: 'success', Inactivo: 'muted' }

function Field({ label, value }) {
  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-0.5">{label}</p>
      <p className="text-sm text-slate-800">{value || '—'}</p>
    </div>
  )
}

export default function DetalleCliente() {
  const { id } = useParams()
  const navigate = useNavigate()
  const cliente = CLIENTES.find((c) => c.id === id) ?? CLIENTES[0]

  return (
    <div>
      <PageHeader
        title={cliente.razon_social}
        subtitle={`RFC: ${cliente.rfc || '—'}`}
        badge={<Badge variant={estatusVariant[cliente.estatus] ?? 'default'} dot>{cliente.estatus}</Badge>}
        actions={
          <Button variant="outline" size="sm" onClick={() => navigate(`/clientes/${id}/ubicaciones`)}>
            <MapPin size={13} /> Ubicaciones
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h2 className="text-sm font-semibold text-slate-700 border-b border-slate-100 pb-3 mb-4">Datos de contacto</h2>
            <div className="grid grid-cols-2 gap-5">
              <Field label="Razón social" value={cliente.razon_social} />
              <Field label="RFC" value={cliente.rfc} />
              <Field label="Contacto" value={cliente.contacto} />
              <Field label="Teléfono" value={cliente.telefono} />
              <Field label="Email" value={cliente.email} />
              <Field label="Estatus" value={cliente.estatus} />
            </div>
          </div>
        </div>
        <div>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h2 className="text-sm font-semibold text-slate-700 border-b border-slate-100 pb-3 mb-4">Acciones rápidas</h2>
            <div className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start" onClick={() => navigate(`/clientes/${id}/ubicaciones`)}>
                <MapPin size={13} /> Ver ubicaciones
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start" onClick={() => navigate('/clientes/tarifas')}>
                Ver tarifas
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
