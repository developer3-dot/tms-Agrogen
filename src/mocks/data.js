export function uid() {
  return Math.random().toString(36).slice(2, 9)
}

export const CLIENTES = [
  { id: 'cl-1', razon_social: 'CEMEX S.A.B. de C.V.',            rfc: 'CMX920701NW3', contacto: 'Ing. Roberto Garza',      telefono: '81-8888-0000', email: 'logistica@cemex.com',     estatus: 'Activo', credito: 150000, dias_credito: 30 },
  { id: 'cl-2', razon_social: 'Grupo Bimbo S.A.B. de C.V.',      rfc: 'GBI971218CR1', contacto: 'Lic. Patricia Torres',    telefono: '55-5627-6600', email: 'transporte@bimbo.com.mx', estatus: 'Activo', credito: 80000,  dias_credito: 15 },
  { id: 'cl-3', razon_social: 'Coca-Cola FEMSA S.A.B. de C.V.',  rfc: 'CCF911205MS2', contacto: 'Ing. Alejandro Ruiz',    telefono: '81-8151-1400', email: 'fletes@femsa.com',        estatus: 'Activo', credito: 200000, dias_credito: 45 },
]

export const OPERADORES = [
  { id: 'op-1', nombre: 'Carlos',   apellido: 'Ramírez García',   no_licencia: 'NL-CR-001234',   tipo_licencia: 'C', vigencia_licencia: '2026-08-15', telefono: '81-9900-1234', estatus: 'En ruta',  rfc: 'RAGC850315HDF', tipo_sangre: 'O+' },
  { id: 'op-2', nombre: 'Martín',   apellido: 'López Flores',     no_licencia: 'JAL-ML-005678',  tipo_licencia: 'C', vigencia_licencia: '2025-12-31', telefono: '33-8800-5678', estatus: 'Activo',   rfc: 'LOFM780910JK2', tipo_sangre: 'A+' },
  { id: 'op-3', nombre: 'Pedro',    apellido: 'Sánchez Torres',   no_licencia: 'CDMX-PS-009012', tipo_licencia: 'E', vigencia_licencia: '2027-03-20', telefono: '55-7700-9012', estatus: 'Activo',   rfc: 'SATP920220AB5', tipo_sangre: 'B+' },
  { id: 'op-4', nombre: 'Juan',     apellido: 'García Mendoza',   no_licencia: 'NL-JG-003456',   tipo_licencia: 'C', vigencia_licencia: '2025-06-30', telefono: '81-6600-3456', estatus: 'Inactivo', rfc: 'GAMJ680501CD8', tipo_sangre: 'AB+' },
  { id: 'op-5', nombre: 'Roberto',  apellido: 'Hernández Cruz',   no_licencia: 'TAM-RH-007890',  tipo_licencia: 'D', vigencia_licencia: '2026-11-10', telefono: '83-5500-7890', estatus: 'En ruta',  rfc: 'HECR750730EF1', tipo_sangre: 'O-' },
]

export const UNIDADES = [
  { id: 'u-1', tipo: 'Tracto',   marca: 'Kenworth',     modelo: 'T680',     anio: 2021, placas: 'NLE-1234-A', numero_economico: 'T-101', estatus: 'En ruta',       kilometraje: 150500 },
  { id: 'u-2', tipo: 'Tracto',   marca: 'Freightliner', modelo: 'Cascadia', anio: 2020, placas: 'JAL-5678-B', numero_economico: 'T-102', estatus: 'Disponible',    kilometraje: 284500 },
  { id: 'u-3', tipo: 'Tracto',   marca: 'Peterbilt',    modelo: '579',      anio: 2022, placas: 'CDMX-901-C', numero_economico: 'T-103', estatus: 'Disponible',    kilometraje: 98200  },
  { id: 'u-4', tipo: 'Remolque', marca: 'Remafersa',    modelo: '53 pies',  anio: 2019, placas: 'NLE-R-001',  numero_economico: 'R-201', estatus: 'En ruta',       kilometraje: 0      },
  { id: 'u-5', tipo: 'Remolque', marca: 'Wabash',       modelo: '48 pies',  anio: 2020, placas: 'JAL-R-002',  numero_economico: 'R-202', estatus: 'Mantenimiento', kilometraje: 0      },
]

export const ORDENES = [
  { id: 'or-1',  folio: 'ORD-001', id_cliente: 'cl-1', cliente: { nombre: 'CEMEX S.A.B. de C.V.' },           origen: 'Ciudad de México',  destino: 'Monterrey, NL',    tipo_carga: 'Material de construcción', peso: 22000, monto_total: 18500, fecha_carga: '2025-05-15', fecha_requerida: '2025-05-15', estatus: 'Asignada',    created_at: '2025-05-07' },
  { id: 'or-2',  folio: 'ORD-002', id_cliente: 'cl-2', cliente: { nombre: 'Grupo Bimbo S.A.B. de C.V.' },     origen: 'Guadalajara, JAL',  destino: 'Monterrey, NL',    tipo_carga: 'Alimentos empacados',      peso: 18500, monto_total: 9800,  fecha_carga: '2025-05-12', fecha_requerida: '2025-05-12', estatus: 'En tránsito', created_at: '2025-05-06' },
  { id: 'or-3',  folio: 'ORD-003', id_cliente: 'cl-3', cliente: { nombre: 'Coca-Cola FEMSA S.A.B. de C.V.' }, origen: 'Monterrey, NL',     destino: 'San Luis Potosí',  tipo_carga: 'Bebidas',                  peso: 24000, monto_total: 7200,  fecha_carga: '2025-05-10', fecha_requerida: '2025-05-10', estatus: 'En tránsito', created_at: '2025-05-05' },
  { id: 'or-4',  folio: 'ORD-004', id_cliente: 'cl-1', cliente: { nombre: 'CEMEX S.A.B. de C.V.' },           origen: 'Ciudad de México',  destino: 'Guadalajara, JAL', tipo_carga: 'Cemento',                  peso: 25000, monto_total: 12000, fecha_carga: '2025-05-01', fecha_requerida: '2025-05-01', estatus: 'Completada',  created_at: '2025-04-28' },
  { id: 'or-5',  folio: 'ORD-005', id_cliente: 'cl-2', cliente: { nombre: 'Grupo Bimbo S.A.B. de C.V.' },     origen: 'Puebla',            destino: 'Ciudad de México', tipo_carga: 'Pan de caja',              peso: 12000, monto_total: 6500,  fecha_carga: '2025-05-18', fecha_requerida: '2025-05-18', estatus: 'Pendiente',   created_at: '2025-05-07' },
  { id: 'or-6',  folio: 'ORD-006', id_cliente: 'cl-3', cliente: { nombre: 'Coca-Cola FEMSA S.A.B. de C.V.' }, origen: 'Monterrey, NL',     destino: 'Ciudad de México', tipo_carga: 'Bebidas carbonatadas',     peso: 20000, monto_total: 8900,  fecha_carga: '2025-05-08', fecha_requerida: '2025-05-08', estatus: 'Cancelada',   created_at: '2025-05-04' },
  { id: 'or-7',  folio: 'ORD-007', id_cliente: 'cl-2', cliente: { nombre: 'Grupo Bimbo S.A.B. de C.V.' },     origen: 'Guadalajara, JAL',  destino: 'Ciudad de México', tipo_carga: 'Pan y galletas',           peso: 16000, monto_total: 8200,  fecha_carga: '2025-04-20', fecha_requerida: '2025-04-20', estatus: 'Completada',  created_at: '2025-04-18' },
  { id: 'or-8',  folio: 'ORD-008', id_cliente: 'cl-1', cliente: { nombre: 'CEMEX S.A.B. de C.V.' },           origen: 'Monterrey, NL',     destino: 'Saltillo, COAH',   tipo_carga: 'Varilla y cemento',        peso: 23000, monto_total: 5800,  fecha_carga: '2025-04-10', fecha_requerida: '2025-04-10', estatus: 'Completada',  created_at: '2025-04-08' },
]

export const MERCANCIAS = [
  { id: 'mc-1', id_orden: 'or-1', descripcion: 'Cemento gris CPC 30',    cantidad: 500,  unidad: 'SACO', peso: 12500, volumen: 25 },
  { id: 'mc-2', id_orden: 'or-1', descripcion: 'Varilla corrugada 3/8"', cantidad: 200,  unidad: 'PZA',  peso: 9500,  volumen: 15 },
  { id: 'mc-3', id_orden: 'or-2', descripcion: 'Pan de caja blanco',      cantidad: 3000, unidad: 'PZA',  peso: 6000,  volumen: 40 },
  { id: 'mc-4', id_orden: 'or-2', descripcion: 'Galletas surtidas',       cantidad: 1500, unidad: 'CAJA', peso: 12500, volumen: 50 },
]

export const VIAJES = [
  { id: 'v-1', folio: 'VIA-001', id_operador: 'op-1', operador: { nombre: 'Carlos',  apellido: 'Ramírez García',  telefono: '81-9900-1234' }, id_tracto: 'u-1', tracto: { numero_economico: 'T-101', placas: 'NLE-1234-A' }, id_remolque: 'u-4', remolque: { numero_economico: 'R-201' }, id_ordenes: ['or-1'],         estatus: 'En tránsito', fecha_salida: '2025-05-07T08:00', fecha_llegada_estimada: '2025-05-08T18:00', progreso: 35 },
  { id: 'v-2', folio: 'VIA-002', id_operador: 'op-5', operador: { nombre: 'Roberto', apellido: 'Hernández Cruz',  telefono: '83-5500-7890' }, id_tracto: 'u-2', tracto: { numero_economico: 'T-102', placas: 'JAL-5678-B' }, id_remolque: null,  remolque: null,                          id_ordenes: ['or-2', 'or-3'], estatus: 'En tránsito', fecha_salida: '2025-05-06T07:30', fecha_llegada_estimada: '2025-05-07T20:00', progreso: 70 },
  { id: 'v-3', folio: 'VIA-003', id_operador: 'op-3', operador: { nombre: 'Pedro',   apellido: 'Sánchez Torres', telefono: '55-7700-9012' }, id_tracto: 'u-3', tracto: { numero_economico: 'T-103', placas: 'CDMX-901-C' }, id_remolque: null,  remolque: null,                          id_ordenes: ['or-4'],         estatus: 'Completado',  fecha_salida: '2025-04-29T09:00', fecha_llegada_estimada: '2025-04-30T16:00', progreso: 100 },
  { id: 'v-4', folio: 'VIA-004', id_operador: 'op-2', operador: { nombre: 'Martín',  apellido: 'López Flores',   telefono: '33-8800-5678' }, id_tracto: 'u-2', tracto: { numero_economico: 'T-102', placas: 'JAL-5678-B' }, id_remolque: 'u-5', remolque: { numero_economico: 'R-202' }, id_ordenes: ['or-7'],         estatus: 'Completado',  fecha_salida: '2025-04-19T06:00', fecha_llegada_estimada: '2025-04-20T14:00', progreso: 100 },
  { id: 'v-5', folio: 'VIA-005', id_operador: 'op-1', operador: { nombre: 'Carlos',  apellido: 'Ramírez García',  telefono: '81-9900-1234' }, id_tracto: 'u-1', tracto: { numero_economico: 'T-101', placas: 'NLE-1234-A' }, id_remolque: 'u-4', remolque: { numero_economico: 'R-201' }, id_ordenes: ['or-8'],         estatus: 'Completado',  fecha_salida: '2025-04-09T07:00', fecha_llegada_estimada: '2025-04-09T15:00', progreso: 100 },
]

export const PARADAS = [
  { id: 'pa-1',  id_viaje: 'v-1', tipo: 'Carga',    direccion: 'Bodega Central CEMEX, Av. Insurgentes Sur 3500, CDMX',        referencia: 'Puerta 12 — preguntar por Miguel',         contacto: 'Miguel Ángel Ortiz',  telefono: '55-1234-5678', estatus: 'Completada' },
  { id: 'pa-2',  id_viaje: 'v-1', tipo: 'Descarga', direccion: 'Planta CEMEX Monterrey, Carr. a Saltillo Km 14.5, NL',        referencia: 'Báscula norte, traer remisión sellada',    contacto: 'Ing. Javier Moreno',  telefono: '81-9876-5432', estatus: 'Pendiente'  },
  { id: 'pa-3',  id_viaje: 'v-2', tipo: 'Carga',    direccion: 'Planta Bimbo Guadalajara, Perif. Sur 8001, JAL',              referencia: 'Muelle 5 — cita 07:30',                    contacto: 'Tráfico Bimbo',       telefono: '33-5500-1234', estatus: 'Completada' },
  { id: 'pa-4',  id_viaje: 'v-2', tipo: 'Descarga', direccion: 'CEDIS Bimbo Monterrey, Av. Fundidora 501, NL',                referencia: 'Bodega B',                                 contacto: 'Recepción MTY',       telefono: '81-8800-5678', estatus: 'En camino'  },
  { id: 'pa-5',  id_viaje: 'v-3', tipo: 'Carga',    direccion: 'Bodega CEMEX Sur, Av. Insurgentes Sur 3500, CDMX',            referencia: 'Andén 3 — con cita previa',                contacto: 'Luis Espinoza',       telefono: '55-2345-6789', estatus: 'Completada' },
  { id: 'pa-6',  id_viaje: 'v-3', tipo: 'Descarga', direccion: 'Distribuidora CEMEX Guadalajara, Av. López Mateos 1200, JAL', referencia: 'Entrada principal, báscula sur',           contacto: 'Ing. Rafael Guzmán',  telefono: '33-9900-1122', estatus: 'Completada' },
  { id: 'pa-7',  id_viaje: 'v-4', tipo: 'Carga',    direccion: 'Planta Bimbo Guadalajara, Perif. Sur 8001, JAL',              referencia: 'Muelle 2 — cita 06:00',                    contacto: 'Tráfico Bimbo GDL',   telefono: '33-5500-1234', estatus: 'Completada' },
  { id: 'pa-8',  id_viaje: 'v-4', tipo: 'Descarga', direccion: 'CEDIS Bimbo CDMX, Av. 5 de Mayo 120, CDMX',                  referencia: 'Bodega D — traer orden de compra',         contacto: 'Almacén Bimbo CDMX',  telefono: '55-6600-4321', estatus: 'Completada' },
  { id: 'pa-9',  id_viaje: 'v-5', tipo: 'Carga',    direccion: 'Planta CEMEX MTY, Blvd. Carlos Salinas 400, NL',              referencia: 'Área de carga norte',                      contacto: 'Ing. Cesar Vela',     telefono: '81-7700-2233', estatus: 'Completada' },
  { id: 'pa-10', id_viaje: 'v-5', tipo: 'Descarga', direccion: 'Obra CEMEX Saltillo, Blvd. V. Carranza 2390, COAH',           referencia: 'Supervisor de obra: Lic. Miriam Pérez',   contacto: 'Lic. Miriam Pérez',   telefono: '84-4400-9988', estatus: 'Completada' },
]

export const INCIDENCIAS = [
  { id: 'inc-1', id_viaje: 'v-1', tipo: 'Retraso',    descripcion: 'Tráfico en caseta Querétaro, retraso estimado 45 min.', created_at: '2025-05-07T10:30' },
  { id: 'inc-2', id_viaje: 'v-2', tipo: 'Inspección', descripcion: 'Revisión en aduana de Tepic, documentación en regla.',  created_at: '2025-05-06T14:15' },
]

export const DOCUMENTOS = [
  { id: 'doc-1', id_operador: 'op-1', nombre: 'Licencia Federal Tipo C', vencimiento: '2026-04-16', created_at: '2024-08-01' },
  { id: 'doc-2', id_operador: 'op-1', nombre: 'IMSS vigente',            vencimiento: '2027-04-07', created_at: '2024-08-01' },
  { id: 'doc-3', id_operador: 'op-2', nombre: 'Licencia Federal Tipo C', vencimiento: '2025-05-02', created_at: '2024-06-15' },
]

export const UBICACIONES = [
  { id: 'ub-1', id_cliente: 'cl-1', nombre: 'Planta Monterrey',   direccion: 'Carr. a Saltillo Km 14.5',     ciudad: 'Monterrey',       estado: 'Nuevo León', tipo: 'Destino', contacto: 'Ing. Javier Moreno',  telefono: '81-9876-5432' },
  { id: 'ub-2', id_cliente: 'cl-1', nombre: 'Bodega CDMX',        direccion: 'Av. Insurgentes Sur 3500',     ciudad: 'Ciudad de México', estado: 'CDMX',       tipo: 'Origen',  contacto: 'Miguel Ángel Ortiz',  telefono: '55-1234-5678' },
  { id: 'ub-3', id_cliente: 'cl-2', nombre: 'Planta Guadalajara', direccion: 'Perif. Sur 8001',              ciudad: 'Guadalajara',      estado: 'Jalisco',    tipo: 'Origen',  contacto: 'Tráfico Bimbo',       telefono: '33-5500-1234' },
  { id: 'ub-4', id_cliente: 'cl-3', nombre: 'Planta MTY FEMSA',   direccion: 'Av. Alfonso Reyes 2202 Norte', ciudad: 'Monterrey',        estado: 'Nuevo León', tipo: 'Ambos',   contacto: 'Ing. Alejandro Ruiz', telefono: '81-8151-1400' },
]

export const TARIFAS = [
  { id: 'ta-1', id_cliente: 'cl-1', cliente: { razon_social: 'CEMEX S.A.B. de C.V.' },           origen: 'Ciudad de México', destino: 'Monterrey, NL',    tipo: 'Por viaje', precio: 18500 },
  { id: 'ta-2', id_cliente: 'cl-1', cliente: { razon_social: 'CEMEX S.A.B. de C.V.' },           origen: 'Ciudad de México', destino: 'Guadalajara, JAL', tipo: 'Por viaje', precio: 12000 },
  { id: 'ta-3', id_cliente: 'cl-2', cliente: { razon_social: 'Grupo Bimbo S.A.B. de C.V.' },     origen: 'Guadalajara, JAL', destino: 'Monterrey, NL',    tipo: 'Por viaje', precio: 9800  },
  { id: 'ta-4', id_cliente: 'cl-3', cliente: { razon_social: 'Coca-Cola FEMSA S.A.B. de C.V.' }, origen: 'Monterrey, NL',    destino: 'San Luis Potosí',  tipo: 'Por viaje', precio: 7200  },
]

export const LIQUIDACIONES = [
  { id: 'lq-1', folio: 'LIQ-001', id_viaje: 'v-1',  id_operador: 'op-1', operador: { nombre: 'Carlos',  apellido: 'Ramírez García'  }, concepto: 'Flete VIA-001',        monto_total: 4200, estatus: 'Pagada',    fecha_pago: '2025-05-02' },
  { id: 'lq-2', folio: 'LIQ-002', id_viaje: 'v-2',  id_operador: 'op-5', operador: { nombre: 'Roberto', apellido: 'Hernández Cruz'  }, concepto: 'Flete VIA-002',        monto_total: 3800, estatus: 'Pendiente', fecha_pago: null          },
  { id: 'lq-3', folio: 'LIQ-003', id_viaje: 'v-3',  id_operador: 'op-3', operador: { nombre: 'Pedro',   apellido: 'Sánchez Torres'  }, concepto: 'Flete VIA-003 + bono', monto_total: 5100, estatus: 'Pagada',    fecha_pago: '2025-05-01' },
  { id: 'lq-4', folio: 'LIQ-004', id_viaje: null,   id_operador: 'op-2', operador: { nombre: 'Martín',  apellido: 'López Flores'    }, concepto: 'Anticipo quincenal',   monto_total: 2900, estatus: 'Pagada',    fecha_pago: '2025-04-30' },
  { id: 'lq-5', folio: 'LIQ-005', id_viaje: 'v-4',  id_operador: 'op-2', operador: { nombre: 'Martín',  apellido: 'López Flores'    }, concepto: 'Flete VIA-004',        monto_total: 4800, estatus: 'Pagada',    fecha_pago: '2025-04-22' },
  { id: 'lq-6', folio: 'LIQ-006', id_viaje: 'v-5',  id_operador: 'op-1', operador: { nombre: 'Carlos',  apellido: 'Ramírez García'  }, concepto: 'Flete VIA-005',        monto_total: 3200, estatus: 'Pagada',    fecha_pago: '2025-04-11' },
]

export const MANTENIMIENTOS = [
  { id: 'mt-1', id_unidad: 'u-1', unidad: { numero_economico: 'T-101', placas: 'NLE-1234-A' }, tipo_mantenimiento: 'Preventivo', descripcion: 'Cambio de aceite y filtros',                       fecha: '2025-04-13', costo: null, costo_real: 3200, estatus: 'Completado',  taller: 'Taller Central S.A.' },
  { id: 'mt-2', id_unidad: 'u-5', unidad: { numero_economico: 'R-202', placas: 'JAL-R-002'  }, tipo_mantenimiento: 'Correctivo', descripcion: 'Reparación de sistema de frenos',                   fecha: '2025-04-05', costo: null, costo_real: null, estatus: 'En proceso',   taller: 'Servicios Mecánicos del Norte' },
  { id: 'mt-3', id_unidad: 'u-2', unidad: { numero_economico: 'T-102', placas: 'JAL-5678-B' }, tipo_mantenimiento: 'Preventivo', descripcion: 'Cambio de llantas y alineación',                    fecha: '2025-03-23', costo: null, costo_real: 3500, estatus: 'Completado',  taller: 'Taller Central S.A.' },
  { id: 'mt-4', id_unidad: 'u-3', unidad: { numero_economico: 'T-103', placas: 'CDMX-901-C'}, tipo_mantenimiento: 'Preventivo', descripcion: 'Cambio de aceite y filtros',                         fecha: '2025-04-14', costo: null, costo_real: null, estatus: 'Programado',   taller: 'Taller Central S.A.' },
]

const TODOS_PERMISOS = [
  'ordenes.ver', 'ordenes.crear', 'ordenes.editar', 'ordenes.eliminar',
  'viajes.ver', 'viajes.crear', 'viajes.editar',
  'operadores.ver', 'operadores.crear', 'operadores.editar', 'operadores.eliminar',
  'unidades.ver', 'unidades.crear', 'unidades.editar', 'unidades.eliminar',
  'clientes.ver', 'clientes.crear', 'clientes.editar', 'clientes.eliminar',
  'liquidaciones.ver', 'liquidaciones.crear', 'liquidaciones.editar',
  'mantenimiento.ver', 'mantenimiento.crear', 'mantenimiento.editar',
  'configuracion.ver', 'configuracion.editar',
]

export const ROLES = [
  { id: 'ro-1', nombre: 'Administrador', permisos: TODOS_PERMISOS },
  { id: 'ro-2', nombre: 'Operaciones',   permisos: ['ordenes.ver', 'ordenes.crear', 'ordenes.editar', 'viajes.ver', 'viajes.crear', 'viajes.editar', 'operadores.ver', 'unidades.ver'] },
  { id: 'ro-3', nombre: 'Solo lectura',  permisos: ['ordenes.ver', 'viajes.ver', 'operadores.ver', 'unidades.ver', 'clientes.ver'] },
]

export const USUARIOS = [
  { id: 'us-1', nombre: 'Ricardo',     email: 'admin@zentinel.mx',       id_rol: 'ro-1', rol: { nombre: 'Administrador' }, estatus: 'Activo',   ultimo_acceso: '2025-05-07T14:42:00' },
  { id: 'us-2', nombre: 'Ana López',   email: 'operaciones@zentinel.mx', id_rol: 'ro-2', rol: { nombre: 'Operaciones'   }, estatus: 'Activo',   ultimo_acceso: '2025-05-07T09:15:00' },
  { id: 'us-3', nombre: 'Luis García', email: 'viewer@zentinel.mx',       id_rol: 'ro-3', rol: { nombre: 'Solo lectura'  }, estatus: 'Inactivo', ultimo_acceso: null                  },
]

export const EXPEDIENTES = [
  { id: 'ex-1', nombre: 'Tarjeta de circulación T-101', tipo: 'Tracto',  unidad: { numero_economico: 'T-101' }, created_at: '2025-01-10' },
  { id: 'ex-2', nombre: 'Seguro vehicular T-101',        tipo: 'Tracto',  unidad: { numero_economico: 'T-101' }, created_at: '2025-01-10' },
  { id: 'ex-3', nombre: 'Verificación T-102',            tipo: 'Tracto',  unidad: { numero_economico: 'T-102' }, created_at: '2025-02-20' },
]

export const ESQUEMAS = [
  { id: 'es-1', nombre: 'Operador estándar MX', tipo: 'Por viaje', valor: 3500, descripcion: 'Pago fijo por viaje completado' },
  { id: 'es-2', nombre: 'Operador por km',       tipo: 'Por km',    valor: 4.5,  descripcion: '$4.50 MXN por kilómetro recorrido' },
]

export const HISTORIAL_UNIDAD = [
  { id: 'h-1', id_unidad: 'u-1', tipo_mantenimiento: 'Preventivo', descripcion: 'Cambio de aceite y filtros',          fecha: '2025-04-15', costo: 3200, estatus: 'Completado' },
  { id: 'h-2', id_unidad: 'u-1', tipo_mantenimiento: 'Inspección', descripcion: 'Revisión pre-viaje',                  fecha: '2025-03-10', costo: 500,  estatus: 'Completado' },
  { id: 'h-3', id_unidad: 'u-2', tipo_mantenimiento: 'Preventivo', descripcion: 'Cambio de llantas traseras',          fecha: '2025-02-20', costo: 6800, estatus: 'Completado' },
  { id: 'h-4', id_unidad: 'u-3', tipo_mantenimiento: 'Correctivo', descripcion: 'Reparación sistema de climatización', fecha: '2025-01-15', costo: 4200, estatus: 'Completado' },
]
