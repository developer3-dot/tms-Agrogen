import { useState, useRef } from 'react'
import { useParams } from 'react-router-dom'
import {
  Phone, Camera, ChevronDown, ChevronUp,
  CheckCircle, Send, Star,
  User, MapPin, Calendar, Package, Radio,
  FileText, Upload,
} from 'lucide-react'
import { VIAJES, PARADAS } from '../../mocks/data'
import { useEvidenciasStore } from '../../store/evidencias'
import { useChatStore } from '../../store/chat'

const ESTATUSES = [
  { label: 'Viaje Asignado',                    color: '#6366f1', bg: '#eef2ff', requiresPhoto: false },
  { label: 'Iniciado',                          color: '#3d8b3d', bg: '#f0fdf4', requiresPhoto: true,  photoLabel: 'Foto de la unidad y la carga' },
  { label: 'En trayecto',                       color: '#3d8b3d', bg: '#f0fdf4', requiresPhoto: false },
  { label: 'Detenido por Tráfico',              color: '#d97706', bg: '#fffbeb', requiresPhoto: false, commentLabel: 'Descripción del tráfico o incidente vial' },
  { label: 'Detenido por Carga de Combustible', color: '#0891b2', bg: '#ecfeff', requiresPhoto: true,  photoLabel: 'Foto del voucher de combustible' },
  { label: 'Detenido por Falla Mecánica',       color: '#f07521', bg: '#fff7ed', requiresPhoto: true,  photoLabel: 'Foto de la falla mecánica', commentLabel: 'Descripción de la falla' },
  { label: 'Autoridades',                       color: '#7c3aed', bg: '#f5f3ff', requiresPhoto: false, commentLabel: 'Motivo de la detención' },
  { label: 'Descanso',                          color: '#64748b', bg: '#f8fafc', requiresPhoto: false },
  { label: 'Seguridad',                         color: '#b45309', bg: '#fefce8', requiresPhoto: false, commentLabel: 'Descripción del incidente de seguridad' },
  { label: 'Concluido',                         color: '#059669', bg: '#ecfdf5', requiresPhoto: false },
]

const TABS = ['Info del viaje', 'Estatus', 'Despacho', 'Evidencias', 'Entrega']

const INCIDENCIAS = ['Detenido por Tráfico', 'Mecánica', 'Autoridades', 'Seguridad']

export default function VistaOperador() {
  const { id } = useParams()
  const viaje   = VIAJES.find((v) => v.id === id) ?? VIAJES[0]
  const paradas = PARADAS.filter((p) => p.id_viaje === viaje.id)

  const guardarEvidencia = useEvidenciasStore((s) => s.guardar)
  const sendMsg  = useChatStore((s) => s.send)
  const chatMsgs = useChatStore((s) => s.chats[viaje.id] ?? [])
  const canvasRef = useRef(null)
  const [tab, setTab]                   = useState('Info del viaje')
  const [expandedParada, setExpanded]   = useState(null)
  const [chatInput, setChatInput]       = useState('')
  const [estatusActual, setEstatusActual] = useState('Viaje Asignado')
  const [drawing, setDrawing]           = useState(false)
  const [signedOk, setSignedOk]         = useState(false)
  const [receptorNombre, setReceptorNombre] = useState('')
  const [calificacion, setCalificacion] = useState(0)
  const [statusModal, setStatusModal]       = useState(false)
  const [pendingEstatus, setPendingEstatus] = useState(null)
  const [statusComment, setStatusComment]   = useState('')
  const [statusPhoto, setStatusPhoto]       = useState(null)
  const [evidencias, setEvidencias]     = useState([])
  const [receptorPuesto, setReceptorPuesto]     = useState('')
  const [comentarioEntrega, setComentarioEntrega] = useState('')
  const [documentos, setDocumentos] = useState({ cartaPorte: null, factura: null })

  function handleEstatusClick(est) {
    setPendingEstatus(est)
    setStatusComment('')
    setStatusPhoto(null)
    setStatusModal(true)
  }

  function confirmarEstatus() {
    const est = pendingEstatus
    if (!est) return
    setEstatusActual(est.label)
    const esIncidencia = INCIDENCIAS.includes(est.label)
    const textoChat = statusComment.trim()
      ? `Reporte de estatus: ${est.label} — ${statusComment.trim()}`
      : `Reporte de estatus: ${est.label}`
    sendMsg(viaje.id, 'operador', textoChat, statusPhoto ?? null)
    sendMsg(viaje.id, 'sistema', esIncidencia
      ? `Incidencia registrada: "${est.label}". Coordinador y ventas notificados.`
      : `Estatus "${est.label}" registrado correctamente.`)
    setStatusModal(false)
    setPendingEstatus(null)
    setStatusComment('')
    setStatusPhoto(null)
    if (est.label === 'Concluido') setTab('Entrega')
  }

  function sendChat() {
    if (!chatInput.trim()) return
    sendMsg(viaje.id, 'operador', chatInput)
    sendMsg(viaje.id, 'sistema', 'Mensaje recibido por despacho.')
    setChatInput('')
  }

  function handleSOS() {
    sendMsg(viaje.id, 'sistema', 'SOS enviado. El coordinador de ruta le llamará en los proximos minutos.')
    setTab('Despacho')
  }

  function startDraw(e) {
    setDrawing(true)
    const ctx = canvasRef.current.getContext('2d')
    const r   = canvasRef.current.getBoundingClientRect()
    const x   = (e.touches?.[0]?.clientX ?? e.clientX) - r.left
    const y   = (e.touches?.[0]?.clientY ?? e.clientY) - r.top
    ctx.beginPath(); ctx.moveTo(x, y)
  }
  function draw(e) {
    if (!drawing) return
    const ctx = canvasRef.current.getContext('2d')
    const r   = canvasRef.current.getBoundingClientRect()
    const x   = (e.touches?.[0]?.clientX ?? e.clientX) - r.left
    const y   = (e.touches?.[0]?.clientY ?? e.clientY) - r.top
    ctx.lineTo(x, y); ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2; ctx.stroke()
  }
  function endDraw() { setDrawing(false) }
  function clearFirma() {
    canvasRef.current.getContext('2d').clearRect(0, 0, canvasRef.current.width, canvasRef.current.height)
    setSignedOk(false)
  }

  const estObj = ESTATUSES.find((e) => e.label === estatusActual) ?? ESTATUSES[0]
  const paradaDescarga = paradas.find((p) => p.tipo === 'Descarga')

  return (
    <div>
      {/* Encabezado del viaje */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 mb-5">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 mb-1 flex-wrap">
              <h2 className="text-lg font-bold text-slate-800">{viaje.folio}</h2>
              <span
                className="text-xs px-2.5 py-1 rounded-full font-semibold"
                style={{ backgroundColor: estObj.bg, color: estObj.color }}
              >
                {estatusActual}
              </span>
            </div>
            <p className="text-sm text-slate-400 truncate">
              {viaje.operador?.nombre} {viaje.operador?.apellido}
              {viaje.tracto && <span> &middot; {viaje.tracto.numero_economico} ({viaje.tracto.placas})</span>}
            </p>
            <p className="text-xs text-slate-400 mt-0.5">
              ETA: {viaje.fecha_llegada_estimada?.replace('T', ' ') ?? '—'}
            </p>
          </div>
          {/* SOS */}
          <button
            onClick={handleSOS}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white transition-opacity hover:opacity-90 shrink-0"
            style={{ backgroundColor: '#dc2626' }}
          >
            <Radio size={15} />
            <span className="hidden xs:inline sm:inline">Emergencia </span>SOS
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-5 border-b border-slate-200 overflow-x-auto scrollbar-hide">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="px-4 py-2.5 text-sm font-medium transition-colors relative whitespace-nowrap"
            style={tab === t
              ? { color: '#3d8b3d' }
              : { color: '#64748b' }}
          >
            {t}
            {tab === t && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-t-full" style={{ backgroundColor: '#3d8b3d' }} />
            )}
          </button>
        ))}
      </div>

      {/* ── Info del viaje ── */}
      {tab === 'Info del viaje' && (
        <div className="space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Datos de entrega */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-slate-700 border-b border-slate-100 pb-3 mb-4">Información de entrega</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(61,139,61,0.1)' }}>
                  <Package size={14} style={{ color: '#3d8b3d' }} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-0.5">No. de entrega</p>
                  <p className="text-sm font-semibold text-slate-800">{viaje.folio}-ENT</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(61,139,61,0.1)' }}>
                  <User size={14} style={{ color: '#3d8b3d' }} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-0.5">Receptor</p>
                  <p className="text-sm font-semibold text-slate-800">{paradaDescarga?.contacto ?? 'Por confirmar'}</p>
                  {paradaDescarga?.telefono && (
                    <a href={`tel:${paradaDescarga.telefono}`} className="flex items-center gap-1 text-xs mt-0.5 font-medium" style={{ color: '#3d8b3d' }}>
                      <Phone size={11} /> {paradaDescarga.telefono}
                    </a>
                  )}
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(61,139,61,0.1)' }}>
                  <MapPin size={14} style={{ color: '#3d8b3d' }} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-0.5">Dirección de entrega</p>
                  <p className="text-sm text-slate-700">{paradaDescarga?.direccion ?? '—'}</p>
                  {paradaDescarga?.referencia && (
                    <p className="text-xs text-slate-400 mt-0.5">{paradaDescarga.referencia}</p>
                  )}
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(240,117,33,0.1)' }}>
                  <Calendar size={14} style={{ color: '#f07521' }} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-0.5">Fecha estimada de entrega</p>
                  <p className="text-sm font-semibold text-slate-800">{viaje.fecha_llegada_estimada?.replace('T', ' ') ?? '—'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Paradas */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100">
              <h3 className="text-sm font-semibold text-slate-700">Paradas del viaje</h3>
            </div>
            <div className="divide-y divide-slate-50">
              {paradas.map((p, i) => (
                <div key={p.id}>
                  <button
                    className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-50 transition-colors"
                    onClick={() => setExpanded(expandedParada === p.id ? null : p.id)}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0" style={{ backgroundColor: '#3d8b3d' }}>
                        {i + 1}
                      </span>
                      <div className="text-left">
                        <p className="text-sm font-medium text-slate-800">{p.tipo} — {p.direccion?.split(',')[0]}</p>
                        <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{
                          backgroundColor: p.estatus === 'Completada' ? '#d1fae5' : p.estatus === 'Pendiente' ? '#fef3c7' : '#dbeafe',
                          color:           p.estatus === 'Completada' ? '#065f46' : p.estatus === 'Pendiente' ? '#92400e' : '#1e40af',
                        }}>
                          {p.estatus}
                        </span>
                      </div>
                    </div>
                    {expandedParada === p.id ? <ChevronUp size={15} className="text-slate-400" /> : <ChevronDown size={15} className="text-slate-400" />}
                  </button>
                  {expandedParada === p.id && (
                    <div className="px-5 pb-4 space-y-1.5 bg-slate-50">
                      <p className="text-sm text-slate-600">{p.direccion}</p>
                      {p.referencia && <p className="text-xs text-slate-400">{p.referencia}</p>}
                      {p.telefono && (
                        <a href={`tel:${p.telefono}`} className="inline-flex items-center gap-1.5 text-sm font-medium" style={{ color: '#3d8b3d' }}>
                          <Phone size={13} /> {p.contacto} — {p.telefono}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              ))}
              {paradas.length === 0 && (
                <p className="px-5 py-10 text-center text-sm text-slate-400">Sin paradas registradas</p>
              )}
            </div>
          </div>
        </div>

        {/* Documentos del viaje */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <h3 className="text-sm font-semibold text-slate-700 border-b border-slate-100 pb-3 mb-4">Documentos del viaje</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { key: 'cartaPorte', label: 'Carta Porte',       desc: 'Requerida para el transporte de mercancías' },
              { key: 'factura',    label: 'Factura del viaje',  desc: 'Factura o remisión correspondiente al flete' },
            ].map(({ key, label, desc }) => {
              const doc = documentos[key]
              return (
                <div key={key}>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">{label}</p>
                  {doc ? (
                    <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 bg-slate-50">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(61,139,61,0.1)' }}>
                        <FileText size={16} style={{ color: '#3d8b3d' }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-800 truncate">{doc.nombre}</p>
                        <p className="text-xs text-slate-400">{doc.size}</p>
                      </div>
                      <button
                        onClick={() => setDocumentos((d) => ({ ...d, [key]: null }))}
                        className="w-6 h-6 rounded-full bg-red-100 text-red-500 flex items-center justify-center text-xs leading-none shrink-0 hover:bg-red-200 transition-colors"
                      >
                        ×
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center gap-2 px-4 py-6 rounded-xl border-2 border-dashed border-slate-200 cursor-pointer hover:border-slate-300 hover:bg-slate-50 transition-colors">
                      <Upload size={20} className="text-slate-300" />
                      <span className="text-xs text-slate-400 text-center">{desc}</span>
                      <span className="text-xs font-semibold px-3 py-1.5 rounded-lg border" style={{ color: '#3d8b3d', borderColor: 'rgba(61,139,61,0.3)' }}>
                        Seleccionar archivo
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0]
                          if (!file) return
                          const kb = file.size / 1024
                          const size = kb < 1024 ? `${kb.toFixed(1)} KB` : `${(kb / 1024).toFixed(1)} MB`
                          setDocumentos((d) => ({ ...d, [key]: { nombre: file.name, size } }))
                          e.target.value = ''
                        }}
                      />
                    </label>
                  )}
                </div>
              )
            })}
          </div>
        </div>
        </div>
      )}

      {/* ── Estatus ── */}
      {tab === 'Estatus' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <p className="text-sm text-slate-500 mb-5">Selecciona el estatus actual. El coordinador y ventas serán notificados automáticamente.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {ESTATUSES.map((e) => {
              const isActive = estatusActual === e.label
              return (
                <button
                  key={e.label}
                  onClick={() => handleEstatusClick(e)}
                  className="flex items-center justify-between px-4 py-3.5 rounded-xl border text-sm font-semibold text-left transition-all hover:shadow-sm active:scale-[0.98]"
                  style={{
                    backgroundColor: isActive ? e.color    : e.bg,
                    color:           isActive ? 'white'    : e.color,
                    borderColor:     isActive ? e.color    : e.color + '30',
                  }}
                >
                  <span>{e.label}</span>
                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                    {e.requiresPhoto && (
                      <span className="flex items-center gap-1 text-xs opacity-70 font-medium">
                        <Camera size={11} /> foto
                      </span>
                    )}
                    {isActive && <span className="w-2 h-2 rounded-full bg-white opacity-90" />}
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* ── Despacho / Chat ── */}
      {tab === 'Despacho' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden" style={{ height: 480 }}>
          <div className="px-5 py-4 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-slate-700">Chat con despacho</h3>
          </div>
          <div className="flex flex-col" style={{ height: 420 }}>
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {chatMsgs.map((m, i) => {
                if (m.from === 'sistema') return (
                  <div key={i} className="flex justify-center">
                    <span className="text-xs text-slate-400 bg-slate-100 px-3 py-1 rounded-full">{m.text}</span>
                  </div>
                )
                const isOp = m.from === 'operador'
                return (
                  <div key={i} className={`flex ${isOp ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className="max-w-[75%] rounded-2xl text-sm overflow-hidden"
                      style={isOp
                        ? { backgroundColor: '#3d8b3d', color: 'white', borderBottomRightRadius: 4 }
                        : { backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', color: '#334155', borderBottomLeftRadius: 4 }
                      }
                    >
                      {m.photo && (
                        <img src={m.photo} alt="Adjunto" className="w-full max-h-40 object-cover" />
                      )}
                      <p className="px-4 py-2.5">{m.text}</p>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="flex gap-2 px-5 py-3 border-t border-slate-100">
              <input
                className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none"
                onFocus={(e)  => e.target.style.boxShadow = '0 0 0 3px rgba(61,139,61,0.15)'}
                onBlur={(e)   => e.target.style.boxShadow = 'none'}
                placeholder="Escribe un mensaje al despacho…"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendChat()}
              />
              <button
                onClick={sendChat}
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
                style={{ backgroundColor: '#3d8b3d' }}
              >
                <Send size={15} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Evidencias ── */}
      {tab === 'Evidencias' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-slate-700">Evidencia fotográfica</h3>
            <p className="text-xs text-slate-400 mt-0.5">Sube fotografías del lugar y proceso de carga/descarga por cada parada.</p>
          </div>
          <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {paradas.map((p) => {
              const evs = evidencias.filter((e) => e.parada === p.id)
              return (
                <div key={p.id}>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">{p.tipo} — {p.direccion?.split(',')[0]}</p>
                  {evs.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {evs.map((item) => (
                        <div key={item.id} className="relative w-24 h-24 rounded-xl overflow-hidden border border-slate-200 group shrink-0">
                          <img src={item.dataUrl} alt="Evidencia" className="w-full h-full object-cover" />
                          <button
                            onClick={() => setEvidencias((all) => all.filter((x) => x.id !== item.id))}
                            className="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center text-xs leading-none transition-opacity opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                          >×</button>
                        </div>
                      ))}
                    </div>
                  )}
                  <label className="flex flex-col items-center gap-2 px-4 py-6 rounded-xl border-2 border-dashed border-slate-200 cursor-pointer hover:border-slate-300 hover:bg-slate-50 transition-colors">
                    <Camera size={20} className="text-slate-300" />
                    <span className="text-xs text-slate-400 text-center">Fotografías del proceso de {p.tipo.toLowerCase()}</span>
                    <span className="text-xs font-semibold px-3 py-1.5 rounded-lg border" style={{ color: '#3d8b3d', borderColor: 'rgba(61,139,61,0.3)' }}>
                      Agregar fotografía
                    </span>
                    <input type="file" accept="image/*" capture="environment" className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (!file) return
                        const reader = new FileReader()
                        reader.onload = (ev) => {
                          setEvidencias((all) => [...all, { id: Math.random().toString(36).slice(2), parada: p.id, dataUrl: ev.target.result, nombre: file.name }])
                          sendMsg(viaje.id, 'sistema', `Evidencia fotográfica recibida: ${p.tipo}`)
                        }
                        reader.readAsDataURL(file)
                        e.target.value = ''
                      }}
                    />
                  </label>
                </div>
              )
            })}
            {paradas.length === 0 && (
              <p className="col-span-2 py-10 text-center text-sm text-slate-400">Sin paradas registradas</p>
            )}
          </div>
        </div>
      )}

      {/* ── Entrega ── */}
      {tab === 'Entrega' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Datos del receptor + calificación */}
          <div className="space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-slate-700 border-b border-slate-100 pb-3 mb-4">Datos del receptor</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1.5 block">Nombre de quien recibe</label>
                  <input
                    className="w-full text-sm border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none"
                    onFocus={(e) => e.target.style.boxShadow = '0 0 0 3px rgba(61,139,61,0.15)'}
                    onBlur={(e)  => e.target.style.boxShadow = 'none'}
                    placeholder="Nombre completo"
                    value={receptorNombre}
                    onChange={(e) => setReceptorNombre(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1.5 block">Puesto</label>
                  <input
                    className="w-full text-sm border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none"
                    onFocus={(e) => e.target.style.boxShadow = '0 0 0 3px rgba(61,139,61,0.15)'}
                    onBlur={(e)  => e.target.style.boxShadow = 'none'}
                    placeholder="Ej. Jefe de almacén"
                    value={receptorPuesto}
                    onChange={(e) => setReceptorPuesto(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-slate-700 border-b border-slate-100 pb-3 mb-4">Comentarios de la entrega</h3>
              <textarea
                rows={4}
                className="w-full text-sm border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none resize-none placeholder-slate-300"
                onFocus={(e) => e.target.style.boxShadow = '0 0 0 3px rgba(61,139,61,0.15)'}
                onBlur={(e)  => e.target.style.boxShadow = 'none'}
                placeholder="Observaciones sobre la entrega, condición de la mercancía, indicaciones del receptor…"
                value={comentarioEntrega}
                onChange={(e) => setComentarioEntrega(e.target.value)}
              />
              {comentarioEntrega.trim() && (
                <p className="text-xs text-slate-400 mt-2 text-right">{comentarioEntrega.length} caracteres</p>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-slate-700 border-b border-slate-100 pb-3 mb-4">Satisfacción del cliente</h3>
              <p className="text-sm text-slate-500 mb-4">Pide al cliente que califique el servicio del 1 al 5:</p>
              <div className="flex gap-3">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    onClick={() => setCalificacion(s)}
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-all active:scale-95 border"
                    style={s <= calificacion
                      ? { backgroundColor: '#f07521', borderColor: '#f07521' }
                      : { backgroundColor: 'white', borderColor: '#e2e8f0' }}
                  >
                    <Star size={20} style={{
                      fill:  s <= calificacion ? 'white' : '#e2e8f0',
                      color: s <= calificacion ? 'white' : '#e2e8f0',
                    }} />
                  </button>
                ))}
              </div>
              {calificacion > 0 && (
                <p className="text-sm font-semibold mt-3" style={{ color: '#f07521' }}>
                  {calificacion === 5 ? 'Excelente' : calificacion === 4 ? 'Muy bueno' : calificacion === 3 ? 'Regular' : 'Necesita mejorar'}
                  {' '}({calificacion}/5)
                </p>
              )}
            </div>
          </div>

          {/* Firma */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-slate-700 border-b border-slate-100 pb-3 mb-4">Firma de conformidad</h3>
            <p className="text-sm text-slate-500 mb-3">Solicita al receptor que firme dentro del recuadro:</p>
            <div className="rounded-xl overflow-hidden border-2 border-dashed border-slate-200 bg-slate-50 mb-4">
              <canvas
                ref={canvasRef}
                width={500}
                height={200}
                className="w-full touch-none bg-white cursor-crosshair"
                onMouseDown={startDraw} onMouseMove={draw} onMouseUp={endDraw}
                onTouchStart={startDraw} onTouchMove={draw} onTouchEnd={endDraw}
              />
            </div>
            <div className="flex gap-3 mb-4">
              <button
                onClick={clearFirma}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-600 font-medium hover:bg-slate-50 transition-colors"
              >
                Limpiar
              </button>
              <button
                onClick={() => setSignedOk(true)}
                className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#3d8b3d' }}
              >
                Confirmar firma
              </button>
            </div>
            {signedOk && (
              <div className="flex items-center gap-2 text-sm font-medium p-3 rounded-xl" style={{ backgroundColor: '#f0fdf4', color: '#3d8b3d' }}>
                <CheckCircle size={15} /> Firma registrada correctamente
              </div>
            )}

            {signedOk && receptorNombre && calificacion > 0 && (
              <button
                onClick={() => {
                  guardarEvidencia(viaje.id, {
                    folio: viaje.folio,
                    receptor_nombre: receptorNombre,
                    receptor_puesto: receptorPuesto,
                    comentario: comentarioEntrega,
                    fotos: evidencias.length,
                    fotos_urls: evidencias.map((e) => e.dataUrl),
                    firma: signedOk,
                    firma_url: canvasRef.current?.toDataURL() ?? null,
                    documentos,
                    calificacion,
                    incidencias: chatMsgs
                      .filter((m) => m.text.startsWith('Incidencia'))
                      .map((m) => m.text),
                    fecha_entrega: new Date().toISOString().slice(0, 16),
                  })
                  sendMsg(viaje.id, 'sistema', `Entrega confirmada. Receptor: ${receptorNombre}. Calificacion: ${calificacion}/5. Contabilidad y ventas notificados.`)
                }}
                className="w-full mt-4 py-3 rounded-xl text-white font-semibold text-sm transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#3d8b3d' }}
              >
                Confirmar entrega y finalizar viaje
              </button>
            )}
          </div>
        </div>
      )}

      {/* Modal: actualizar estatus */}
      {statusModal && pendingEstatus && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm flex flex-col">
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-0.5">Actualizar estatus</p>
                <h3 className="text-sm font-bold text-slate-800">{pendingEstatus.label}</h3>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full font-semibold shrink-0"
                style={{ backgroundColor: pendingEstatus.bg, color: pendingEstatus.color }}>
                {pendingEstatus.label}
              </span>
            </div>

            <div className="px-5 py-4 space-y-4">
              {/* Zona de foto */}
              {(pendingEstatus.requiresPhoto || pendingEstatus.photoLabel) && (
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                    {pendingEstatus.photoLabel ?? 'Fotografía'}
                    {pendingEstatus.requiresPhoto && <span className="text-red-400 ml-1">*</span>}
                  </p>
                  {statusPhoto ? (
                    <div className="relative rounded-xl overflow-hidden border border-slate-200">
                      <img src={statusPhoto} alt="Foto" className="w-full h-36 object-cover" />
                      <button
                        onClick={() => setStatusPhoto(null)}
                        className="absolute top-2 right-2 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center text-xs leading-none"
                      >×</button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center gap-2 py-5 rounded-xl border-2 border-dashed border-slate-200 cursor-pointer hover:border-slate-300 hover:bg-slate-50 transition-colors">
                      <Camera size={20} className="text-slate-300" />
                      <span className="text-xs text-slate-400">Tomar o seleccionar foto</span>
                      <span className="text-xs font-semibold px-3 py-1.5 rounded-lg border"
                        style={{ color: '#3d8b3d', borderColor: 'rgba(61,139,61,0.3)' }}>
                        Agregar fotografía
                      </span>
                      <input type="file" accept="image/*" capture="environment" className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0]
                          if (!file) return
                          const reader = new FileReader()
                          reader.onload = (ev) => setStatusPhoto(ev.target.result)
                          reader.readAsDataURL(file)
                          e.target.value = ''
                        }}
                      />
                    </label>
                  )}
                </div>
              )}

              {/* Comentario */}
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                  {pendingEstatus.commentLabel ?? 'Comentario'}
                  {!pendingEstatus.commentLabel && <span className="text-slate-300 ml-1 normal-case font-normal">(opcional)</span>}
                </p>
                <textarea
                  rows={3}
                  className="w-full text-sm border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none resize-none placeholder-slate-300"
                  onFocus={(e) => e.target.style.boxShadow = '0 0 0 3px rgba(61,139,61,0.15)'}
                  onBlur={(e)  => e.target.style.boxShadow = 'none'}
                  placeholder={pendingEstatus.commentLabel ? `${pendingEstatus.commentLabel}…` : 'Agrega una nota o comentario…'}
                  value={statusComment}
                  onChange={(e) => setStatusComment(e.target.value)}
                />
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 py-4 border-t border-slate-100 flex gap-2">
              <button
                onClick={() => { setStatusModal(false); setPendingEstatus(null) }}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-600 font-medium hover:bg-slate-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={confirmarEstatus}
                disabled={pendingEstatus.requiresPhoto && !statusPhoto}
                className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-40"
                style={{ backgroundColor: pendingEstatus.color }}
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
