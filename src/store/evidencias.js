import { create } from 'zustand'

const FIRMA_SVG = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='160' style='background:white'><path d='M 30 120 C 60 80, 80 60, 110 90 C 130 110, 140 70, 170 60 C 200 50, 210 90, 240 80 C 265 72, 275 55, 300 65 C 325 75, 335 100, 360 95' stroke='%230f172a' stroke-width='2.5' fill='none' stroke-linecap='round' stroke-linejoin='round'/></svg>`

const INICIAL = {
  'v-4': {
    id_viaje: 'v-4',
    folio: 'VIA-004',
    receptor_nombre: 'Lic. Gabriela Fuentes',
    receptor_puesto: 'Coordinadora de almacén',
    fotos: 2,
    fotos_urls: ['/entrega.jpg', '/entrega2.jpeg'],
    firma: true,
    firma_url: FIRMA_SVG,
    calificacion: 4,
    comentario: 'La mercancía llegó bien empacada. Se presentó un pequeño retraso por tráfico en acceso al CEDIS pero sin afectación al producto.',
    documentos: {
      cartaPorte: { nombre: 'CartaPorte_VIA004.pdf', size: '118.7 KB' },
      factura:    { nombre: 'Factura_VIA004.pdf',    size: '92.1 KB'  },
    },
    incidencias: [],
    fecha_entrega: '2025-04-20T13:45',
  },
  'v-5': {
    id_viaje: 'v-5',
    folio: 'VIA-005',
    receptor_nombre: 'Ing. César Vela',
    receptor_puesto: 'Superintendente de obra',
    fotos: 2,
    fotos_urls: ['/entrega.jpg', '/entrega2.jpeg'],
    firma: true,
    firma_url: FIRMA_SVG,
    calificacion: 5,
    comentario: 'Descarga rápida y sin incidentes. El equipo en obra fue muy eficiente en la recepción del material.',
    documentos: {
      cartaPorte: { nombre: 'CartaPorte_VIA005.pdf', size: '105.4 KB' },
      factura:    null,
    },
    incidencias: [],
    fecha_entrega: '2025-04-09T14:30',
  },
  'v-3': {
    id_viaje: 'v-3',
    folio: 'VIA-003',
    receptor_nombre: 'Ing. Rafael Guzmán',
    receptor_puesto: 'Jefe de almacén',
    fotos: 2,
    fotos_urls: ['/entrega.jpg', '/entrega2.jpeg'],
    firma: true,
    firma_url: FIRMA_SVG,
    calificacion: 5,
    comentario: 'Entrega sin contratiempos. La mercancía llegó en perfectas condiciones. El receptor revisó el contenido y firmó de conformidad.',
    documentos: {
      cartaPorte: { nombre: 'CartaPorte_VIA003.pdf', size: '124.3 KB' },
      factura:    { nombre: 'Factura_VIA003.pdf',    size: '87.6 KB' },
    },
    incidencias: [],
    fecha_entrega: '2025-04-30T16:45',
  },
}

export const useEvidenciasStore = create((set, get) => ({
  evidencias: INICIAL,
  guardar: (id_viaje, data) =>
    set((s) => ({ evidencias: { ...s.evidencias, [id_viaje]: { id_viaje, ...data } } })),
  getEvidencia: (id_viaje) => get().evidencias[id_viaje] ?? null,
}))
