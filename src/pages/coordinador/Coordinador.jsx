import { useState, useEffect, useRef } from 'react'
import { Truck, ClipboardList, AlertTriangle, CheckCircle, Clock, Phone, User, MapPin, ArrowRight, Star, FileText, Camera, MessageCircle, Send } from 'lucide-react'
import { VIAJES, ORDENES } from '../../mocks/data'
import { formatCurrency } from '../../lib/utils'
import { useEvidenciasStore } from '../../store/evidencias'
import { useChatStore } from '../../store/chat'

const estatusBadge = {
  'En tránsito': 'bg-blue-100 text-blue-700',
  Pendiente:     'bg-amber-100 text-amber-700',
  Completado:    'bg-emerald-100 text-emerald-700',
  Cancelado:     'bg-red-100 text-red-700',
  Asignado:      'bg-blue-100 text-blue-700',
}

const labelCls = 'text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1'

export default function Coordinador() {
  const evidencias  = useEvidenciasStore((s) => s.evidencias)
  const sendMsg     = useChatStore((s) => s.send)
  const allChats    = useChatStore((s) => s.chats)
  const activos     = VIAJES.filter((v) => v.estatus === 'En tránsito')
  const viajes      = VIAJES.filter((v) => ['En tránsito', 'Completado'].includes(v.estatus) || !!evidencias[v.id])

  const efectivoEstatus = (v) => evidencias[v.id] ? 'Completado' : v.estatus
  const pendientes  = ORDENES.filter((o) => o.estatus === 'Pendiente')
  const [selected, setSelected]   = useState(null)
  const [chatViaje, setChatViaje] = useState(null)
  const [chatInput, setChatInput] = useState('')
  const bottomRef = useRef(null)

  const chatMsgs = chatViaje ? (allChats[chatViaje] ?? []) : []
  const chatViajeObj = chatViaje ? VIAJES.find((v) => v.id === chatViaje) : null

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMsgs.length, chatViaje])

  function sendCoord() {
    if (!chatInput.trim() || !chatViaje) return
    sendMsg(chatViaje, 'coordinador', chatInput)
    setChatInput('')
  }

  const selViaje = selected ? VIAJES.find((v) => v.id === selected) : null
  const selEv    = selected ? evidencias[selected] ?? null : null
  const selOrden = selViaje ? ORDENES.find((o) => selViaje.id_ordenes?.includes(o.id)) : null

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: 'Viajes activos',     value: activos.length,    icon: Truck,         color: 'text-green-600',  bg: 'bg-green-50',  bar: 'bg-green-500' },
          { label: 'Órdenes pendientes', value: pendientes.length, icon: ClipboardList, color: 'text-orange-500', bg: 'bg-orange-50', bar: 'bg-orange-500' },
          { label: 'Sin incidencias',    value: activos.filter((v) => v.progreso >= 50).length, icon: CheckCircle,   color: 'text-emerald-600', bg: 'bg-emerald-50', bar: 'bg-emerald-500' },
          { label: 'Con demora',         value: activos.filter((v) => v.progreso < 50).length,  icon: AlertTriangle, color: 'text-red-500',     bg: 'bg-red-50',     bar: 'bg-red-500' },
        ].map(({ label, value, icon: Icon, color, bg, bar }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5">
              <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center mb-4`}>
                <Icon size={18} className={color} strokeWidth={1.8} />
              </div>
              <p className="text-3xl font-bold text-slate-900 mb-1">{value}</p>
              <p className="text-sm text-slate-500">{label}</p>
            </div>
            <div className={`h-[3px] ${bar}`} />
          </div>
        ))}
      </div>

      {/* Viajes */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-slate-800">Viajes en curso</h2>
          <span className="text-xs font-medium" style={{ color: '#3d8b3d' }}>{activos.length} en tránsito</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {viajes.map((v) => {
            const orden = ORDENES.find((o) => v.id_ordenes?.includes(o.id))
            const estActual = efectivoEstatus(v)
            const isCompletado = estActual === 'Completado'
            return (
              <div key={v.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                {/* Header */}
                <div className="px-5 pt-4 pb-3 flex items-start justify-between gap-2">
                  <p className="text-sm font-bold text-slate-800">{v.folio}</p>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium shrink-0 ${estatusBadge[estActual] ?? 'bg-slate-100 text-slate-600'}`}>
                    {estActual}
                  </span>
                </div>

                {/* Operador */}
                <div className="px-5 pb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs text-slate-600">
                    <User size={12} className="text-slate-300 shrink-0" />
                    <span className="font-medium">{v.operador?.nombre} {v.operador?.apellido}</span>
                  </div>
                  {v.operador?.telefono && (
                    <a href={`tel:${v.operador.telefono}`} className="flex items-center gap-1 text-xs font-semibold hover:underline shrink-0" style={{ color: '#3d8b3d' }}>
                      <Phone size={10} /> {v.operador.telefono}
                    </a>
                  )}
                </div>

                {/* Ruta y cliente */}
                {orden && (
                  <div className="px-5 pb-3">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-0.5">
                      <MapPin size={11} className="text-slate-300 shrink-0" />
                      <span className="truncate">{orden.origen}</span>
                      <ArrowRight size={10} className="text-slate-300 shrink-0" />
                      <span className="truncate">{orden.destino}</span>
                    </div>
                    {orden.cliente?.nombre && (
                      <p className="text-xs text-slate-400 pl-4">Cliente: <span className="font-medium text-slate-600">{orden.cliente.nombre}</span></p>
                    )}
                  </div>
                )}

                {/* Fechas */}
                <div className="px-5 py-3 border-t border-slate-100 bg-slate-50 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <div className="flex items-center gap-1 text-slate-400 mb-0.5"><Clock size={10} /> Salida</div>
                    <p className="font-medium text-slate-700">{v.fecha_salida?.replace('T', ' ') ?? '—'}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-slate-400 mb-0.5"><Clock size={10} /> ETA</div>
                    <p className="font-medium text-slate-700">{v.fecha_llegada_estimada?.replace('T', ' ') ?? '—'}</p>
                  </div>
                </div>

                {/* Acciones footer */}
                <div className={`border-t border-slate-100 grid ${isCompletado ? 'grid-cols-2' : 'grid-cols-1'}`}>
                  <button
                    onClick={() => { setChatViaje(v.id); setChatInput('') }}
                    className="flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold transition-colors hover:bg-slate-50 text-slate-500"
                  >
                    <MessageCircle size={13} /> Chat
                    {(allChats[v.id]?.length ?? 0) > 0 && (
                      <span className="w-4 h-4 rounded-full text-white text-[10px] flex items-center justify-center" style={{ backgroundColor: '#3d8b3d' }}>
                        {allChats[v.id].length}
                      </span>
                    )}
                  </button>
                  {isCompletado && (
                    <button
                      onClick={() => setSelected(v.id)}
                      className="flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold border-l border-slate-100 transition-colors hover:bg-slate-50"
                      style={{ color: '#3d8b3d' }}
                    >
                      Ver evidencias
                    </button>
                  )}
                </div>
              </div>
            )
          })}
          {viajes.length === 0 && (
            <p className="col-span-full py-12 text-center text-sm text-slate-400">Sin viajes activos</p>
          )}
        </div>
      </div>

      {/* Órdenes pendientes */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="text-sm font-semibold text-slate-800">Órdenes pendientes de asignación</h2>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left">
              <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Folio</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Cliente</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Ruta</th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Monto</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {pendientes.map((o) => (
              <tr key={o.id} className="hover:bg-slate-50">
                <td className="px-5 py-3 font-semibold text-slate-800">{o.folio}</td>
                <td className="px-4 py-3 text-slate-600">{o.cliente?.nombre}</td>
                <td className="px-4 py-3 text-xs text-slate-500">{o.origen} → {o.destino}</td>
                <td className="px-4 py-3 font-semibold text-slate-800">{formatCurrency(o.monto_total)}</td>
              </tr>
            ))}
            {pendientes.length === 0 && (
              <tr><td colSpan={4} className="px-5 py-10 text-center text-sm text-slate-400">Sin órdenes pendientes</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal chat */}
      {chatViaje && chatViajeObj && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md flex flex-col" style={{ height: 520 }}>
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between shrink-0">
              <div>
                <h3 className="text-sm font-bold text-slate-800">Chat — {chatViajeObj.folio}</h3>
                <p className="text-xs text-slate-400">{chatViajeObj.operador?.nombre} {chatViajeObj.operador?.apellido}</p>
              </div>
              <button onClick={() => setChatViaje(null)} className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 text-xl leading-none">×</button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2.5">
              {chatMsgs.map((m) => {
                const isCoord = m.from === 'coordinador'
                const isSis   = m.from === 'sistema'
                if (isSis) return (
                  <div key={m.id} className="flex justify-center">
                    <span className="text-xs text-slate-400 bg-slate-100 px-3 py-1 rounded-full">{m.text}</span>
                  </div>
                )
                return (
                  <div key={m.id} className={`flex ${isCoord ? 'justify-end' : 'justify-start'}`}>
                    <div className="max-w-[75%]">
                      <p className={`text-[10px] mb-0.5 ${isCoord ? 'text-right text-slate-400' : 'text-slate-400'}`}>
                        {isCoord ? 'Coordinador' : 'Operador'} · {m.ts}
                      </p>
                      <div
                        className="rounded-2xl text-sm overflow-hidden"
                        style={isCoord
                          ? { backgroundColor: '#3d8b3d', color: 'white', borderBottomRightRadius: 4 }
                          : { backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', color: '#334155', borderBottomLeftRadius: 4 }}
                      >
                        {m.photo && (
                          <img
                            src={m.photo}
                            alt="Adjunto"
                            className="w-full max-h-48 object-cover cursor-pointer"
                            onClick={() => window.open(m.photo, '_blank')}
                          />
                        )}
                        <p className="px-3.5 py-2.5">{m.text}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
              <div ref={bottomRef} />
            </div>

            <div className="flex gap-2 px-5 py-3 border-t border-slate-100 shrink-0">
              <input
                className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none"
                onFocus={(e) => e.target.style.boxShadow = '0 0 0 3px rgba(61,139,61,0.15)'}
                onBlur={(e)  => e.target.style.boxShadow = 'none'}
                placeholder="Escribe un mensaje al operador…"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendCoord()}
              />
              <button
                onClick={sendCoord}
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#3d8b3d' }}
              >
                <Send size={15} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal evidencias de entrega */}
      {selected && selViaje && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">

            {/* Header modal */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between shrink-0">
              <div>
                <h3 className="text-base font-bold text-slate-800">Evidencias de entrega — {selViaje.folio}</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {selViaje.operador?.nombre} {selViaje.operador?.apellido}
                  {selViaje.tracto && <> · {selViaje.tracto.numero_economico}</>}
                </p>
              </div>
              <button onClick={() => setSelected(null)} className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 text-xl leading-none">×</button>
            </div>

            <div className="overflow-y-auto flex-1 px-6 py-5 space-y-5">

              {/* Info del viaje */}
              <div className="bg-slate-50 rounded-xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div>
                  <p className={labelCls}>Salida</p>
                  <p className="font-medium text-slate-700">{selViaje.fecha_salida?.replace('T', ' ') ?? '—'}</p>
                </div>
                <div>
                  <p className={labelCls}>Llegada estimada</p>
                  <p className="font-medium text-slate-700">{selViaje.fecha_llegada_estimada?.replace('T', ' ') ?? '—'}</p>
                </div>
                {selOrden && <>
                  <div className="col-span-2">
                    <p className={labelCls}>Ruta</p>
                    <p className="font-medium text-slate-700">{selOrden.origen} → {selOrden.destino}</p>
                    {selOrden.cliente?.nombre && <p className="text-slate-400 mt-0.5">Cliente: {selOrden.cliente.nombre}</p>}
                  </div>
                </>}
              </div>

              {selEv ? (<>

                {/* Receptor */}
                <div>
                  <p className={labelCls}>Datos del receptor</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white border border-slate-200 rounded-xl px-4 py-3">
                      <p className="text-[10px] text-slate-400 mb-0.5">Nombre</p>
                      <p className="text-sm font-semibold text-slate-800">{selEv.receptor_nombre ?? '—'}</p>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-xl px-4 py-3">
                      <p className="text-[10px] text-slate-400 mb-0.5">Puesto</p>
                      <p className="text-sm font-semibold text-slate-800">{selEv.receptor_puesto || '—'}</p>
                    </div>
                  </div>
                </div>

                {/* Calificación */}
                <div>
                  <p className={labelCls}>Satisfacción del cliente</p>
                  <div className="flex items-center gap-1.5">
                    {[1,2,3,4,5].map((s) => (
                      <Star key={s} size={18} style={{
                        fill:  s <= (selEv.calificacion ?? 0) ? '#f07521' : '#e2e8f0',
                        color: s <= (selEv.calificacion ?? 0) ? '#f07521' : '#e2e8f0',
                      }} />
                    ))}
                    <span className="text-sm font-bold ml-1" style={{ color: '#f07521' }}>{selEv.calificacion ?? '—'}/5</span>
                  </div>
                </div>

                {/* Comentario */}
                {selEv.comentario && (
                  <div>
                    <p className={labelCls}>Comentarios de la entrega</p>
                    <p className="text-sm text-slate-700 bg-slate-50 rounded-xl px-4 py-3 leading-relaxed">{selEv.comentario}</p>
                  </div>
                )}

                {/* Evidencia fotográfica */}
                <div>
                  <p className={labelCls}>Evidencia fotográfica</p>
                  {selEv.fotos_urls?.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {selEv.fotos_urls.map((url, i) => (
                        <div key={i} className="w-24 h-24 rounded-xl overflow-hidden border border-slate-200 shrink-0">
                          <img src={url} alt={`Foto ${i + 1}`} className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-50 rounded-xl px-4 py-3">
                      <Camera size={13} />
                      {selEv.fotos > 0 ? `${selEv.fotos} foto(s) registrada(s)` : 'Sin fotos registradas'}
                    </div>
                  )}
                </div>

                {/* Firma */}
                <div>
                  <p className={labelCls}>Firma de conformidad</p>
                  {selEv.firma_url ? (
                    <div className="rounded-xl overflow-hidden border border-slate-200 bg-white inline-block">
                      <img src={selEv.firma_url} alt="Firma" className="h-28 w-auto" />
                    </div>
                  ) : (
                    <div className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${selEv.firma ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                      <CheckCircle size={12} /> {selEv.firma ? 'Firma registrada' : 'Sin firma'}
                    </div>
                  )}
                </div>

                {/* Documentos */}
                {selEv.documentos && (selEv.documentos.cartaPorte || selEv.documentos.factura) && (
                  <div>
                    <p className={labelCls}>Documentos</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { key: 'cartaPorte', label: 'Carta Porte' },
                        { key: 'factura',    label: 'Factura del viaje' },
                      ].map(({ key, label }) => {
                        const doc = selEv.documentos[key]
                        if (!doc) return null
                        return (
                          <div key={key} className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 bg-slate-50">
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(61,139,61,0.1)' }}>
                              <FileText size={14} style={{ color: '#3d8b3d' }} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{label}</p>
                              <p className="text-sm text-slate-800 truncate">{doc.nombre}</p>
                              <p className="text-xs text-slate-400">{doc.size}</p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}

                <p className="text-xs text-slate-400">Entrega registrada: {selEv.fecha_entrega?.replace('T', ' ') ?? '—'}</p>

              </>) : (
                <div className="py-10 text-center">
                  <p className="text-sm text-slate-400">Sin evidencia registrada para este viaje.</p>
                  <p className="text-xs text-slate-300 mt-1">El operador aún no ha confirmado la entrega.</p>
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-slate-100 shrink-0">
              <button onClick={() => setSelected(null)} className="w-full py-2.5 rounded-xl border border-slate-200 text-sm text-slate-600 font-medium hover:bg-slate-50 transition-colors">
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
