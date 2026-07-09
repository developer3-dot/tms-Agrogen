import { create } from 'zustand'

let _id = 0
const mid = () => `m-${++_id}`
const now = () => new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })

const INICIAL = {
  'v-1': [
    { id: mid(), from: 'sistema',     text: 'Viaje asignado. Buen viaje.',                              ts: '08:00' },
    { id: mid(), from: 'coordinador', text: 'Hola Carlos, recuerda reportar al llegar a cada parada.',  ts: '08:05' },
    { id: mid(), from: 'operador',    text: 'Recibido, sin novedad por el momento.',                     ts: '08:10' },
  ],
  'v-2': [
    { id: mid(), from: 'sistema',     text: 'Viaje asignado. Buen viaje.',                              ts: '09:00' },
  ],
  'v-3': [
    { id: mid(), from: 'sistema',     text: 'Viaje asignado. Buen viaje.',                              ts: '07:00' },
    { id: mid(), from: 'coordinador', text: 'Pedro, el cliente confirma cita a las 15:00 en báscula sur.', ts: '09:15' },
    { id: mid(), from: 'operador',    text: 'Copiado, voy en tiempo.',                                  ts: '09:20' },
    { id: mid(), from: 'operador',    text: 'Llegando al destino, todo en orden.',                      ts: '16:30' },
    { id: mid(), from: 'coordinador', text: 'Perfecto, confirma cuando entregues.',                     ts: '16:32' },
    { id: mid(), from: 'operador',    text: 'Entrega completada. Receptor firmó de conformidad.',       ts: '16:45' },
    { id: mid(), from: 'sistema',     text: 'Entrega confirmada. Receptor: Ing. Rafael Guzmán. Calificacion: 5/5. Contabilidad y ventas notificados.', ts: '16:46' },
  ],
  'v-4': [
    { id: mid(), from: 'sistema',     text: 'Viaje asignado. Buen viaje.',                                        ts: '06:00' },
    { id: mid(), from: 'coordinador', text: 'Martín, el CEDIS Bimbo CDMX abre recepción a las 13:00. Tienes tiempo.', ts: '06:10' },
    { id: mid(), from: 'operador',    text: 'Perfecto, saliendo de Guadalajara ahora.',                           ts: '06:15' },
    { id: mid(), from: 'operador',    text: 'Reporte de estatus: Detenido por Carga de Combustible — Cargando diésel en estación Km 280.',  ts: '09:40' },
    { id: mid(), from: 'sistema',     text: 'Estatus "Detenido por Carga de Combustible" registrado correctamente.', ts: '09:40' },
    { id: mid(), from: 'coordinador', text: '¿Cuánto tiempo estimas para reanudar?',                              ts: '09:42' },
    { id: mid(), from: 'operador',    text: 'Unos 20 minutos, ya estoy en la bomba.',                             ts: '09:43' },
    { id: mid(), from: 'operador',    text: 'Reporte de estatus: En trayecto — Reanudando ruta sin novedad.',     ts: '10:05' },
    { id: mid(), from: 'sistema',     text: 'Estatus "En trayecto" registrado correctamente.',                    ts: '10:05' },
    { id: mid(), from: 'operador',    text: 'En CEDIS, hay un poco de fila en la báscula. Espero unos 15 min.',   ts: '13:10' },
    { id: mid(), from: 'coordinador', text: 'Sin problema, avísame cuando completes la descarga.',                ts: '13:12' },
    { id: mid(), from: 'operador',    text: 'Entrega completada. Señora Gabriela firmó. Todo bien.',              ts: '13:45' },
    { id: mid(), from: 'sistema',     text: 'Entrega confirmada. Receptor: Lic. Gabriela Fuentes. Calificacion: 4/5. Contabilidad y ventas notificados.', ts: '13:46' },
  ],
  'v-5': [
    { id: mid(), from: 'sistema',     text: 'Viaje asignado. Buen viaje.',                                        ts: '07:00' },
    { id: mid(), from: 'coordinador', text: 'Carlos, ruta corta hoy. Saltillo está despejado según reportes.',    ts: '07:05' },
    { id: mid(), from: 'operador',    text: 'Listo, saliendo de planta CEMEX MTY.',                               ts: '07:10' },
    { id: mid(), from: 'operador',    text: 'Reporte de estatus: Detenido por Tráfico — Accidente en carretera a Saltillo, Km 42. Hay retención de aprox. 30 min.', ts: '08:20' },
    { id: mid(), from: 'sistema',     text: 'Incidencia registrada: "Detenido por Tráfico". Coordinador y ventas notificados.', ts: '08:20' },
    { id: mid(), from: 'coordinador', text: 'Recibido. Notificaré al cliente el posible retraso.',                ts: '08:22' },
    { id: mid(), from: 'operador',    text: 'Ya liberaron la vía, continuando.',                                  ts: '08:55' },
    { id: mid(), from: 'coordinador', text: 'El supervisor César Vela está avisado, te espera en la entrada.',    ts: '09:00' },
    { id: mid(), from: 'operador',    text: 'Llegué a la obra. Descargando.',                                     ts: '14:10' },
    { id: mid(), from: 'operador',    text: 'Descarga finalizada. El ingeniero firmó y quedó muy contento.',      ts: '14:30' },
    { id: mid(), from: 'sistema',     text: 'Entrega confirmada. Receptor: Ing. César Vela. Calificacion: 5/5. Contabilidad y ventas notificados.', ts: '14:31' },
    { id: mid(), from: 'coordinador', text: 'Excelente trabajo Carlos. Regresa con cuidado.',                     ts: '14:35' },
  ],
}

export const useChatStore = create((set, get) => ({
  chats: INICIAL,
  send: (id_viaje, from, text, photo = null) => {
    const msg = { id: mid(), from, text, ts: now(), ...(photo ? { photo } : {}) }
    set((s) => ({
      chats: { ...s.chats, [id_viaje]: [...(s.chats[id_viaje] ?? []), msg] },
    }))
  },
  getChat: (id_viaje) => get().chats[id_viaje] ?? [],
}))
