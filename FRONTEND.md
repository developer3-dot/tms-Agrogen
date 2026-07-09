# TMS Frontend — Documentación Técnica

## Índice

1. [Stack tecnológico](#1-stack-tecnológico)
2. [Estructura del proyecto](#2-estructura-del-proyecto)
3. [Instalación y configuración](#3-instalación-y-configuración)
4. [Sistema de diseño](#4-sistema-de-diseño)
5. [Componentes UI reutilizables](#5-componentes-ui-reutilizables)
6. [Sistema de autenticación](#6-sistema-de-autenticación)
7. [Cliente HTTP (Axios)](#7-cliente-http-axios)
8. [Capa de API](#8-capa-de-api)
9. [Gestión de estado (Zustand)](#9-gestión-de-estado-zustand)
10. [Consultas de datos (TanStack Query)](#10-consultas-de-datos-tanstack-query)
11. [Enrutamiento](#11-enrutamiento)
12. [Layout y navegación](#12-layout-y-navegación)
13. [Módulos de la aplicación](#13-módulos-de-la-aplicación)
14. [Utilidades](#14-utilidades)
15. [Cómo replicar el diseño en otro proyecto](#15-cómo-replicar-el-diseño-en-otro-proyecto)

---

## 1. Stack tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| React | 19.2 | Framework de UI |
| React Router DOM | 7.x | Enrutamiento SPA |
| TanStack Query | 5.x | Fetching y caché de datos del servidor |
| Zustand | 5.x | Estado global (autenticación) |
| Axios | 1.x | Cliente HTTP |
| Tailwind CSS | 3.x | Estilos utilitarios |
| Tailwind Merge | 3.x | Merge seguro de clases Tailwind |
| clsx | — | Condicionales de clases CSS |
| Lucide React | 1.x | Iconografía |
| React Hook Form | 7.x | Manejo de formularios |
| Zod | 4.x | Validación de esquemas |
| React Table | 8.x | Tablas con paginación y filtros |
| Leaflet / React Leaflet | 1.9 / 5.x | Mapas interactivos |
| MSW | 2.x | Mock Service Worker (desarrollo) |
| Vite | 8.x | Build tool y servidor de desarrollo |

---

## 2. Estructura del proyecto

```
tms-frontend/
├── public/
├── src/
│   ├── api/                  # Funciones de llamada a la API (una por módulo)
│   │   ├── auth.js
│   │   ├── clientes.js
│   │   ├── dashboard.js
│   │   ├── flota.js
│   │   ├── liquidaciones.js
│   │   ├── mantenimiento.js
│   │   ├── operadores.js
│   │   ├── ordenes.js
│   │   ├── roles.js
│   │   ├── tarifas.js
│   │   ├── usuarios.js
│   │   └── viajes.js
│   ├── assets/               # Imágenes y recursos estáticos
│   ├── components/
│   │   ├── layout/           # Estructura principal de la aplicación
│   │   │   ├── Layout.jsx
│   │   │   ├── PrivateRoute.jsx
│   │   │   ├── RequierePermiso.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── Topbar.jsx
│   │   └── ui/               # Componentes de diseño reutilizables
│   │       ├── Badge.jsx
│   │       ├── Button.jsx
│   │       ├── ConfirmDialog.jsx
│   │       ├── DataTable.jsx
│   │       ├── FormModal.jsx
│   │       ├── Input.jsx
│   │       ├── PageHeader.jsx
│   │       └── ValidatedUploader.jsx
│   ├── hooks/
│   │   └── useApiError.js    # Extrae mensajes de error de respuestas Axios
│   ├── lib/
│   │   ├── axios.js          # Instancia de Axios con interceptores
│   │   └── utils.js          # Funciones utilitarias (cn, formato de fechas/moneda)
│   ├── mocks/                # MSW — no activo en producción
│   │   ├── browser.js
│   │   └── handlers.js
│   ├── pages/                # Páginas por módulo
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   ├── clientes/
│   │   ├── configuracion/
│   │   ├── finanzas/
│   │   ├── flota/
│   │   ├── mantenimiento/
│   │   ├── monitoreo/
│   │   ├── operacion/
│   │   └── operador/
│   ├── router/
│   │   └── index.jsx         # Definición de todas las rutas
│   ├── services/
│   │   └── documentValidator.js
│   ├── store/
│   │   └── auth.js           # Store de Zustand para autenticación
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env                      # Variables de entorno (no commitear)
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 3. Instalación y configuración

### Requisitos

- Node.js 18 o superior
- npm 9 o superior

### Pasos

```bash
# 1. Clonar o copiar el proyecto
cd tms-frontend

# 2. Instalar dependencias
npm install

# 3. Crear el archivo de variables de entorno
# Copiar .env.example a .env y ajustar los valores
VITE_API_URL=http://localhost:3000/api

# 4. Iniciar en desarrollo
npm run dev

# 5. Build para producción
npm run build
```

### Variables de entorno

| Variable | Descripción |
|---|---|
| `VITE_API_URL` | URL base del backend (sin `/` al final) |

---

## 4. Sistema de diseño

### Paleta de colores

El diseño usa la paleta estándar de Tailwind CSS con los siguientes colores de acento principales:

| Rol | Clase Tailwind | Uso |
|---|---|---|
| Primario | `blue-600` | Botones principales, badges info, acciones |
| Éxito | `emerald-500 / 600` | Estatus positivos, confirmaciones |
| Advertencia | `amber-500` | Alertas, estados pendientes |
| Peligro | `red-600` | Eliminaciones, errores, cancelaciones |
| Neutro claro | `slate-50 / 100` | Fondos de sección, filas alternas |
| Neutro oscuro | `slate-800 / 900` | Texto principal |
| Borde | `slate-200` | Bordes de tarjetas y separadores |

### Fondo de la aplicación

```
bg-[#f0f4f9]   — fondo general (gris azulado muy claro)
bg-[#0c1e40]   — sidebar y headers oscuros (azul marino)
```

### Tipografía

- Fuente del sistema (sans-serif por defecto de Tailwind)
- Jerarquía de tamaños usada en el proyecto:

```
text-2xl font-bold    — títulos de página (h1 en headers de detalle)
text-sm font-semibold — títulos de sección dentro de cards
text-xs               — etiquetas, metadatos
text-[10px] font-bold uppercase tracking-widest — labels de campos (estilo "ALL CAPS")
```

### Tarjetas (Cards)

Patrón estándar para todas las secciones:

```jsx
<div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
  {/* Header de sección */}
  <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
    <h2 className="text-sm font-semibold text-slate-700">Título</h2>
  </div>
  {/* Contenido */}
  <div className="p-5">
    ...
  </div>
</div>
```

### Header de página (detalle)

Patrón para páginas de detalle con botón de regreso:

```jsx
<div className="mb-4">
  <button
    onClick={() => navigate(-1)}
    className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-blue-600 transition-colors"
  >
    <ArrowLeft size={14} /> Volver
  </button>
</div>

<div className="bg-white rounded-2xl border border-slate-200 p-6 mb-5 shadow-sm">
  <div className="flex items-start justify-between gap-4">
    <div>
      <div className="flex items-center gap-3 mb-1">
        <h1 className="text-2xl font-bold text-slate-900 font-mono">{folio}</h1>
        <Badge variant="info" dot>{estatus}</Badge>
      </div>
      <p className="text-slate-500 text-sm">Subtítulo o descripción</p>
    </div>
    <div className="flex gap-2">
      {/* Botones de acción */}
    </div>
  </div>
</div>
```

### Grid de dos columnas (detalle + sidebar)

```jsx
<div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
  <div className="lg:col-span-2 space-y-5">
    {/* Contenido principal */}
  </div>
  <div>
    {/* Sidebar sticky */}
    <div className="sticky top-4 space-y-5">
      ...
    </div>
  </div>
</div>
```

---

## 5. Componentes UI reutilizables

Todos se encuentran en `src/components/ui/`.

### Badge

Etiqueta de estado con variantes de color.

```jsx
import Badge from '../../components/ui/Badge'

// Variantes disponibles:
// default | primary | success | warning | danger | info | muted | indigo | cyan | purple

<Badge variant="success">Activo</Badge>
<Badge variant="warning" dot>Pendiente</Badge>  // dot agrega un punto de color
```

**Variantes predefinidas por módulo** (importar del mismo archivo):

```jsx
import Badge, { ESTATUS_VIAJE_VARIANT, ESTATUS_ORDEN_VARIANT } from '../../components/ui/Badge'

<Badge variant={ESTATUS_VIAJE_VARIANT[viaje.estatus]}>{viaje.estatus}</Badge>
```

### Button

```jsx
import Button from '../../components/ui/Button'

// Variantes: primary (default) | secondary | danger | ghost | outline
// Tamaños:   sm | md (default) | lg | icon

<Button onClick={handleSave}>Guardar</Button>
<Button variant="secondary" size="sm" onClick={handleCancel}>Cancelar</Button>
<Button variant="danger" disabled={isLoading}>Eliminar</Button>

// Con ícono (usar Lucide):
<Button><Plus size={14} /> Agregar</Button>
```

### FormModal

Modal reutilizable para formularios.

```jsx
import FormModal from '../../components/ui/FormModal'

<FormModal
  open={modalAbierto}
  onClose={() => setModalAbierto(false)}
  title="Título del modal"
  size="md"  // sm | md | lg | xl | 2xl
  footer={
    <>
      <Button variant="secondary" size="sm" onClick={() => setModalAbierto(false)}>
        Cancelar
      </Button>
      <Button size="sm" onClick={handleSubmit}>
        Guardar
      </Button>
    </>
  }
>
  {/* Contenido del formulario */}
</FormModal>
```

### ConfirmDialog

Diálogo de confirmación para acciones destructivas.

```jsx
import ConfirmDialog from '../../components/ui/ConfirmDialog'

<ConfirmDialog
  open={!!deleteId}
  title="Eliminar registro"
  message="Esta acción no se puede deshacer."
  confirmLabel="Eliminar"
  variant="danger"
  onConfirm={() => mutDelete.mutate(deleteId)}
  onCancel={() => setDeleteId(null)}
/>
```

### Inputs (estilo inline)

En lugar de un componente Input global, se usa una clase CSS estándar en todo el proyecto:

```jsx
const inputCls = 'w-full px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500'

<input type="text" className={inputCls} placeholder="..." />
<select className={inputCls}>...</select>
<textarea className={inputCls} rows={3} />
```

---

## 6. Sistema de autenticación

### Flujo

1. El usuario ingresa credenciales en `/login`
2. Se llama `POST /auth/login` → recibe `token`, `usuario` y `permisos`
3. El store de Zustand guarda los tres valores y los persiste en `localStorage`
4. Axios adjunta el token automáticamente en cada petición
5. Si el backend responde `401`, Axios limpia la sesión y redirige a `/login`

### PrivateRoute

Protege todas las rutas que requieren sesión activa:

```jsx
// src/components/layout/PrivateRoute.jsx
// Si no hay token → redirige a /login
// Si hay token pero no se cargaron los datos de usuario → llama restore()
```

### RequierePermiso

Oculta elementos según los permisos del usuario:

```jsx
import RequierePermiso from '../../components/layout/RequierePermiso'

<RequierePermiso clave="operadores.crear">
  <Button>Nuevo operador</Button>
</RequierePermiso>
```

### Verificar permisos en código

```jsx
import { useAuthStore } from '../../store/auth'

const tienePermiso = useAuthStore((s) => s.tienePermiso)

if (tienePermiso('ordenes.editar')) {
  // mostrar botón de editar
}
```

---

## 7. Cliente HTTP (Axios)

Archivo: `src/lib/axios.js`

```js
import axios from 'axios'
import { useAuthStore } from '../store/auth'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

// Interceptor de request: adjunta el JWT
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Interceptor de response: maneja 401 y 429
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      useAuthStore.getState().logout()
      window.location.href = '/login'
    }
    if (err.response?.status === 429) {
      return Promise.reject({
        code: 'RATE_LIMIT_EXCEEDED',
        message: 'Demasiadas peticiones. Espera un momento e intenta de nuevo.',
      })
    }
    return Promise.reject(err)
  }
)

export default api
```

**Uso en los archivos de API:**

```js
import api from '../lib/axios'

export const getOperadores = (params) => api.get('/operadores', { params })
export const createOperador = (data)  => api.post('/operadores', data)
export const updateOperador = (id, data) => api.put(`/operadores/${id}`, data)
export const deleteOperador = (id)    => api.delete(`/operadores/${id}`)
```

---

## 8. Capa de API

Cada módulo tiene su archivo en `src/api/`. Todas las funciones devuelven la promesa de Axios directamente.

### Convención de nombres

```js
getXxx(params)          // GET /xxx?params
getXxx(id)              // GET /xxx/:id
createXxx(data)         // POST /xxx
updateXxx(id, data)     // PUT /xxx/:id  o  PATCH /xxx/:id
deleteXxx(id)           // DELETE /xxx/:id
```

### Ejemplo — src/api/viajes.js

```js
import api from '../lib/axios'

export const getViajes          = (params) => api.get('/viajes', { params })
export const getViaje           = (id)     => api.get(`/viajes/${id}`)
export const createViaje        = (data)   => api.post('/viajes', data)
export const updateEstatusViaje = (id, estatus) => api.put(`/viajes/${id}/estatus`, { estatus })

// Sub-recursos
export const getParadas         = (viajeId)            => api.get(`/viajes/${viajeId}/paradas`)
export const createParada       = (viajeId, data)      => api.post(`/viajes/${viajeId}/paradas`, data)
export const getEvidencias      = (viajeId, paradaId)  => api.get(`/viajes/${viajeId}/paradas/${paradaId}/evidencias`)
export const createEvidencia    = (viajeId, paradaId, formData) =>
  api.post(`/viajes/${viajeId}/paradas/${paradaId}/evidencias`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
```

---

## 9. Gestión de estado (Zustand)

Solo se usa Zustand para el estado de autenticación. El estado del servidor se maneja con TanStack Query.

```js
// src/store/auth.js
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      token:    null,
      usuario:  null,
      permisos: [],

      login:   (token, usuario, permisos) => set({ token, usuario, permisos }),
      logout:  async () => { /* llama POST /auth/logout */ set({ token: null, usuario: null, permisos: [] }) },
      restore: async () => { /* llama GET /auth/me para refrescar datos */ },
      tienePermiso: (clave) => get().permisos.includes(clave),
    }),
    { name: 'tms-auth' }  // persiste en localStorage
  )
)
```

---

## 10. Consultas de datos (TanStack Query)

### Configuración global

```jsx
// src/main.jsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()

<QueryClientProvider client={queryClient}>
  <App />
</QueryClientProvider>
```

### Patrón de lectura (useQuery)

```jsx
import { useQuery } from '@tanstack/react-query'
import { getViajes } from '../../api/viajes'

const { data, isLoading, isError } = useQuery({
  queryKey: ['viajes', filtros],         // clave de caché — incluir filtros/params
  queryFn:  () => getViajes(filtros),
  select:   (r) => r.data.data ?? r.data, // extraer el array del wrapper de respuesta
  retry: false,                           // no reintentar en 404
})
```

### Patrón de escritura (useMutation)

```jsx
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createViaje } from '../../api/viajes'

const qc = useQueryClient()

const mutCreate = useMutation({
  mutationFn: (data) => createViaje(data),
  onSuccess: () => {
    qc.invalidateQueries({ queryKey: ['viajes'] })  // refresca la lista
    setModal(false)
  },
  onError: (e) => setApiError(getErrorMessage(e)),
})

// Llamar:
mutCreate.mutate({ id_operador: '...', id_tracto: '...' })
```

### Manejo de errores de API

```jsx
import { getErrorMessage } from '../../hooks/useApiError'

// getErrorMessage extrae el mensaje del error de Axios:
// 1. err.response.data.message
// 2. err.response.data.error
// 3. err.message
// 4. 'Error desconocido'
```

---

## 11. Enrutamiento

Archivo: `src/router/index.jsx`

### Estructura de rutas

```
/login                          → Login (público)
/                               → Dashboard (privado)
/operacion/ordenes              → Lista de órdenes
/operacion/ordenes/:id          → Detalle de orden
/operacion/viajes               → Lista de viajes
/operacion/viajes/:id           → Detalle de viaje
/operador                       → Vista del operador
/operador/viaje/:id             → Vista del operador (viaje específico)
/monitoreo                      → Mapa en tiempo real
/flota/operadores               → Lista de operadores
/flota/operadores/:id           → Detalle de operador
/flota/unidades                 → Lista de unidades
/flota/unidades/:id             → Detalle de unidad
/flota/expedientes              → Expedientes
/clientes                       → Lista de clientes
/clientes/:id                   → Detalle de cliente
/clientes/:id/ubicaciones       → Ubicaciones del cliente
/clientes/tarifas               → Tarifas
/finanzas/liquidaciones         → Liquidaciones
/finanzas/esquemas-pago         → Esquemas de pago
/mantenimiento                  → Mantenimiento
/configuracion/roles            → Roles
/configuracion/usuarios         → Usuarios
/configuracion/categorias-gasto → Categorías de gasto
```

### Agregar una nueva ruta

```jsx
// 1. Crear la página en src/pages/modulo/MiPagina.jsx
// 2. Importar en src/router/index.jsx
import MiPagina from '../pages/modulo/MiPagina'

// 3. Agregar dentro del array children del Layout
{ path: '/modulo/mi-pagina', element: <MiPagina /> }

// 4. Agregar link en src/components/layout/Sidebar.jsx
{ label: 'Mi Página', to: '/modulo/mi-pagina', icon: IconName }
```

---

## 12. Layout y navegación

### Layout principal

```
┌─────────────────────────────────────────┐
│  Sidebar (240px, fijo)                  │
│  ┌───────────────────────────────────┐  │
│  │  Topbar (64px, fijo arriba)       │  │
│  ├───────────────────────────────────┤  │
│  │                                   │  │
│  │  <main> — área de contenido       │  │
│  │  max-width: 1400px, p-8           │  │
│  │                                   │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

### Sidebar

- Fondo `bg-[#0c1e40]` (azul marino oscuro)
- Logo "Zentinel" en la parte superior
- Secciones colapsables con etiqueta y lista de items
- `NavLink` con estado activo automático (clase `.active`)
- Nombre del usuario en la parte inferior

### Topbar

- Fondo blanco, sombra sutil
- Título dinámico de la página actual
- Botón de logout
- Avatar del usuario

---

## 13. Módulos de la aplicación

### Operación

| Página | Ruta | Descripción |
|---|---|---|
| Ordenes | `/operacion/ordenes` | Lista con filtros por estatus, búsqueda, crear orden |
| DetalleOrden | `/operacion/ordenes/:id` | Info de la orden + mercancías (CRUD) |
| Viajes | `/operacion/viajes` | Lista de viajes + crear viaje asignando ordenes |
| DetalleViaje | `/operacion/viajes/:id` | Gestión de paradas, estatus, incidencias, evidencias |
| VistaOperador | `/operador` | Vista del operador: paradas, chat de estatus, evidencias, firma |

**Flujo de trabajo:**
```
Orden creada (Pendiente)
  → Se asigna a un Viaje (id_ordenes[])
  → Orden pasa a "Asignada"
  → Viaje inicia → Orden "En tránsito"
  → Viaje finaliza → Orden "Completada"
```

### Flota

| Página | Ruta | Descripción |
|---|---|---|
| Operadores | `/flota/operadores` | CRUD de operadores |
| DetalleOperador | `/flota/operadores/:id` | Info + documentos del operador |
| Unidades | `/flota/unidades` | CRUD de tractos y remolques |
| DetalleUnidad | `/flota/unidades/:id` | Info + historial de la unidad |
| Expedientes | `/flota/expedientes` | Documentación de flota |

### Clientes

| Página | Ruta | Descripción |
|---|---|---|
| Clientes | `/clientes` | CRUD de clientes |
| DetalleCliente | `/clientes/:id` | Info del cliente |
| Ubicaciones | `/clientes/:id/ubicaciones` | Direcciones del cliente (origen/destino) |
| Tarifas | `/clientes/tarifas` | Tarifas por cliente y ruta |

### Monitoreo

Página: `/monitoreo`

- Mapa con Leaflet + OpenStreetMap
- Marcadores animados (DivIcon) por unidad activa
- Panel izquierdo: lista de flota en ruta con búsqueda
- Panel derecho: telemetría de la unidad seleccionada (velocidad, combustible, ETA)
- Registro de incidencias por unidad
- Datos actualmente hardcodeados — pendiente conectar a GPS del backend

### Vista Operador

Página: `/operador` o `/operador/viaje/:id`

Diseñada para que el operador transportista gestione su viaje:

- **Paradas**: lista expandible con dirección, referencia, contacto y enlace `tel:` para llamar
- **Chat**: bitácora de comunicación con respuestas automáticas del sistema al reportar estatus
- **Estatus**: botones de reporte rápido (En trayecto, Detenido, Combustible, Emergencia, Concluido)
- **Evidencias**: subida de fotos directamente desde la cámara del dispositivo
- **Firma**: canvas táctil para captura de firma de conformidad del receptor

---

## 14. Utilidades

### src/lib/utils.js

```js
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Merge seguro de clases Tailwind (evita conflictos)
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

// Formato de fecha: 31/12/2025
export function formatDate(date) { ... }

// Formato de fecha y hora: 31/12/2025, 14:30
export function formatDateTime(date) { ... }

// Formato de moneda: $1,234.56 MXN
export function formatCurrency(amount, currency = 'MXN') { ... }
```

### src/hooks/useApiError.js

```js
// Extrae el mensaje legible de un error de Axios
export function getErrorMessage(error) {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.error  ||
    error?.message                 ||
    'Error desconocido'
  )
}
```

---

## 15. Cómo replicar el diseño en otro proyecto

Para aplicar el mismo sistema de diseño en un proyecto React + Vite nuevo:

### Paso 1 — Instalar dependencias

```bash
npm install tailwindcss @tailwindcss/vite lucide-react clsx tailwind-merge
npm install @tanstack/react-query axios zustand
```

### Paso 2 — Copiar archivos base

Los archivos mínimos para tener el mismo look & feel:

```
src/lib/utils.js                  ← cn(), formatDate(), formatCurrency()
src/components/ui/Badge.jsx       ← badges de estado
src/components/ui/Button.jsx      ← botones con variantes
src/components/ui/FormModal.jsx   ← modales de formulario
src/components/ui/ConfirmDialog.jsx ← diálogos de confirmación
```

### Paso 3 — Configurar Tailwind

Asegurarse de que el `tailwind.config.js` incluya el scan de archivos JSX:

```js
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: { extend: {} },
  plugins: [],
}
```

### Paso 4 — Agregar el fondo base

En el `Layout` o componente raíz:

```jsx
<div className="flex h-screen bg-[#f0f4f9] overflow-hidden">
  ...
</div>
```

### Paso 5 — Usar los patrones de tarjeta

```jsx
// Tarjeta estándar
<div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
  <div className="px-5 py-4 border-b border-slate-100">
    <h2 className="text-sm font-semibold text-slate-700">Sección</h2>
  </div>
  <div className="p-5">...</div>
</div>

// Input estándar
<input className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
```

Con estos 5 pasos, cualquier proyecto React tendrá el mismo estilo visual que este frontend.
