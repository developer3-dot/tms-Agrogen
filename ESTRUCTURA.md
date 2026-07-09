# Estructura del Proyecto — TMS Agrogen

Documento de referencia completo para replicar el proyecto desde cero.

---

## Tabla de contenido

1. [Stack tecnológico](#1-stack-tecnológico)
2. [Configuración inicial](#2-configuración-inicial)
3. [Árbol de archivos](#3-árbol-de-archivos)
4. [Punto de entrada](#4-punto-de-entrada)
5. [Enrutamiento](#5-enrutamiento)
6. [Layout y componentes estructurales](#6-layout-y-componentes-estructurales)
7. [Stores (Zustand)](#7-stores-zustand)
8. [Mock data](#8-mock-data)
9. [Páginas](#9-páginas)
10. [API layer](#10-api-layer)
11. [Utilidades y hooks](#11-utilidades-y-hooks)
12. [Componentes UI reutilizables](#12-componentes-ui-reutilizables)
13. [Assets y archivos públicos](#13-assets-y-archivos-públicos)
14. [Estilos](#14-estilos)
15. [Colores y marca Agrogen](#15-colores-y-marca-agrogen)
16. [Flujo de autenticación](#16-flujo-de-autenticación)
17. [Flujo operativo principal](#17-flujo-operativo-principal)

---

## 1. Stack tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| React | 19.2.5 | Framework UI principal |
| Vite | 8.0.10 | Build tool y dev server |
| Tailwind CSS | 4.2.4 | Utilidades de estilos (via plugin Vite) |
| React Router DOM | 7.15.0 | Enrutamiento SPA |
| Zustand | 5.0.13 | Estado global (auth, chat, evidencias) |
| Lucide React | 1.14.0 | Iconos |
| Axios | 1.16.0 | Cliente HTTP |
| React Query (`@tanstack/react-query`) | 5.100.9 | Caché de peticiones (preparado, no integrado completamente) |
| React Table (`@tanstack/react-table`) | 8.21.3 | Tablas (preparado) |
| React Hook Form | 7.75.0 | Formularios (preparado) |
| Zod | 4.4.3 | Validación de esquemas |
| Leaflet + React Leaflet | 1.9.4 / 5.0.0 | Mapas en Monitoreo |
| clsx + tailwind-merge | 2.1.1 / 3.5.0 | Construcción de clases CSS |
| MSW | 2.14.5 | Mock Service Worker (preparado) |

> **Nota:** La instalación de Tailwind CSS v4 se hace mediante el plugin oficial `@tailwindcss/vite`, NO con PostCSS. No existe archivo `tailwind.config.js`.

---

## 2. Configuración inicial

### `package.json` — Scripts
```json
"scripts": {
  "dev":     "vite",
  "build":   "vite build",
  "lint":    "eslint .",
  "preview": "vite preview"
}
```

### `vite.config.js`
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

### `index.html`
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>tms-agrogen</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

---

## 3. Árbol de archivos

```
tms-Agrogen/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   ├── agrogen-icon.svg
│   ├── agrogen-logo.svg
│   ├── LogoAgrogen.png          ← Logo cuadrado (usado en sidebar)
│   ├── LogoAgrogen2.png         ← Logo horizontal (usado en login)
│   ├── entrega.jpg              ← Foto mock de entrega #1
│   └── entrega2.jpeg            ← Foto mock de entrega #2
└── src/
    ├── main.jsx                 ← Punto de entrada
    ├── App.jsx                  ← Vacío (enrutamiento centralizado en router/)
    ├── index.css                ← Estilos globales + import Tailwind
    ├── App.css                  ← CSS base de Vite (puede ignorarse)
    ├── router/
    │   └── index.jsx            ← Definición de todas las rutas
    ├── store/
    │   ├── auth.js              ← Zustand: token, usuario, permisos
    │   ├── chat.js              ← Zustand: mensajes de chat por viaje
    │   └── evidencias.js        ← Zustand: evidencias de entrega por viaje
    ├── mocks/
    │   └── data.js              ← Datos mock estáticos (toda la app los usa)
    ├── lib/
    │   ├── axios.js             ← Instancia Axios con interceptores JWT
    │   └── utils.js             ← cn(), formatDate(), formatCurrency()
    ├── hooks/
    │   └── useApiError.js       ← Hook para manejo de errores de API
    ├── api/
    │   ├── auth.js
    │   ├── clientes.js
    │   ├── dashboard.js
    │   ├── flota.js
    │   ├── liquidaciones.js
    │   ├── mantenimiento.js
    │   ├── operadores.js
    │   ├── ordenes.js
    │   ├── roles.js
    │   ├── tarifas.js
    │   ├── usuarios.js
    │   └── viajes.js
    ├── components/
    │   ├── layout/
    │   │   ├── Layout.jsx        ← Wrapper: Sidebar + Topbar + <Outlet>
    │   │   ├── Sidebar.jsx       ← Navegación lateral colapsable
    │   │   ├── Topbar.jsx        ← Barra superior
    │   │   ├── PrivateRoute.jsx  ← Guard de autenticación
    │   │   └── RequierePermiso.jsx ← Guard de permisos granulares
    │   └── ui/
    │       ├── Badge.jsx
    │       ├── Button.jsx
    │       ├── ConfirmDialog.jsx
    │       ├── DataTable.jsx
    │       ├── FormModal.jsx
    │       ├── Input.jsx
    │       ├── PageHeader.jsx
    │       └── ValidatedUploader.jsx
    ├── pages/
    │   ├── Login.jsx
    │   ├── Dashboard.jsx
    │   ├── operador/
    │   │   └── VistaOperador.jsx      ← Vista móvil del operador (5 pestañas)
    │   ├── coordinador/
    │   │   └── Coordinador.jsx        ← Panel del coordinador + chat + evidencias
    │   ├── conductores/
    │   │   └── CoordinadorConductores.jsx ← Gestión de conductores
    │   ├── operacion/
    │   │   ├── Ordenes.jsx
    │   │   ├── DetalleOrden.jsx
    │   │   ├── Viajes.jsx
    │   │   └── DetalleViaje.jsx
    │   ├── flota/
    │   │   ├── Operadores.jsx
    │   │   ├── DetalleOperador.jsx
    │   │   ├── Unidades.jsx
    │   │   ├── DetalleUnidad.jsx
    │   │   └── Expedientes.jsx
    │   ├── clientes/
    │   │   ├── Clientes.jsx
    │   │   ├── DetalleCliente.jsx
    │   │   ├── Ubicaciones.jsx
    │   │   └── Tarifas.jsx
    │   ├── monitoreo/
    │   │   └── Monitoreo.jsx
    │   ├── finanzas/
    │   │   ├── Liquidaciones.jsx
    │   │   └── EsquemasPago.jsx
    │   ├── mantenimiento/
    │   │   └── Mantenimiento.jsx
    │   ├── rrhh/
    │   │   └── RecursosHumanos.jsx
    │   ├── comercial/
    │   │   └── GestionComercial.jsx
    │   ├── gerencia/
    │   │   └── GerenciaOperaciones.jsx
    │   ├── administracion/
    │   │   └── Administracion.jsx
    │   └── configuracion/
    │       ├── Roles.jsx
    │       └── Usuarios.jsx
    └── assets/
        ├── hero.png
        ├── react.svg
        └── vite.svg
```

---

## 4. Punto de entrada

### `src/main.jsx`
```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import './index.css'
import router from './router/index.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
```

No hay `App.jsx` funcional. El enrutamiento se define completamente en `src/router/index.jsx`.

### `src/index.css`
```css
@import "tailwindcss";
/* Estilos globales mínimos — el diseño es casi todo Tailwind inline */
```

---

## 5. Enrutamiento

Archivo: `src/router/index.jsx`

Usa `createBrowserRouter` de React Router v7. Estructura de rutas:

```
/login                         → Login (pública)
/                              → PrivateRoute > Layout > Dashboard
  /operador                    → VistaOperador (sin :id — carga VIAJES[0])
  /operador/viaje/:id          → VistaOperador (con id del viaje)
  /coordinador                 → Coordinador
  /conductores                 → CoordinadorConductores
  /rrhh                        → RecursosHumanos
  /gerencia                    → GerenciaOperaciones
  /comercial                   → GestionComercial
  /administracion              → Administracion
  /operacion/ordenes           → Ordenes
  /operacion/ordenes/:id       → DetalleOrden
  /operacion/viajes            → Viajes
  /operacion/viajes/:id        → DetalleViaje
  /flota/operadores            → Operadores
  /flota/operadores/:id        → DetalleOperador
  /flota/unidades              → Unidades
  /flota/unidades/:id          → DetalleUnidad
  /flota/expedientes           → Expedientes
  /clientes                    → Clientes
  /clientes/tarifas            → Tarifas
  /clientes/:id                → DetalleCliente
  /clientes/:id/ubicaciones    → Ubicaciones
  /monitoreo                   → Monitoreo
  /finanzas/liquidaciones      → Liquidaciones
  /finanzas/esquemas-pago      → EsquemasPago
  /mantenimiento               → Mantenimiento
  /configuracion/roles         → Roles
  /configuracion/usuarios      → Usuarios
```

**PrivateRoute** (`src/components/layout/PrivateRoute.jsx`) — redirige a `/login` si no hay `token` en el store de auth.

---

## 6. Layout y componentes estructurales

### `Layout.jsx`
```
<div flex h-screen bg-[#f0f4f9]>
  <Sidebar />               ← fijo a la izquierda
  <div flex-col flex-1>
    <Topbar />              ← barra superior fija
    <main overflow-y-auto>
      <div max-w-[1400px] mx-auto p-8>
        <Outlet />          ← contenido de la página actual
      </div>
    </main>
  </div>
</div>
```

### `Sidebar.jsx`
- Fondo: `#0b2d10` (verde oscuro Agrogen)
- Colapsa a 60px de ancho; se expande a 220px al hacer hover
- Logo `/LogoAgrogen.png` siempre visible; texto "AGROGEN" aparece al expandir
- Ítem activo: fondo `#f07521` (naranja Agrogen), texto blanco
- Ítem inactivo: texto `white/45`; hover: `white/10` bg
- Footer: botón de logout + avatar circular verde (`#3d8b3d`) con iniciales del usuario

**Items de navegación:**
```
/                  LayoutDashboard   Dashboard
/coordinador       Layers            Coordinador
/monitoreo         Map               Monitoreo
/operacion/ordenes FileText          Órdenes
/operacion/viajes  Truck             Viajes
/operador          TabletSmartphone  Vista Operador
/conductores       UserCheck         Coor. Conductores
/mantenimiento     Wrench            Mantenimiento
/rrhh              Users             Recursos Humanos
/comercial         Briefcase         Gestión Comercial
/gerencia          BarChart3         Gerente de Ops.
/administracion    Shield            Administración
```

---

## 7. Stores (Zustand)

### `src/store/auth.js`
```js
// Persistido en localStorage como "tms-auth"
{
  token:    string | null,
  usuario:  { nombre, email } | null,
  permisos: string[],           // ['*'] = superadmin

  login(token, usuario, permisos),
  logout(),
  restore(),
  tienePermiso(clave) → boolean  // '*' concede todo
}
```

### `src/store/chat.js`
```js
// Mensajes de chat indexados por id_viaje
// Estructura de un mensaje:
{
  id:    string,             // "m-1", "m-2", etc.
  from:  'sistema' | 'operador' | 'coordinador',
  text:  string,
  ts:    string,             // hora formateada "HH:MM"
  photo: string | undefined  // base64 dataUrl (opcional)
}

// Datos pre-cargados (INICIAL) para viajes: v-1, v-2, v-3, v-4, v-5

{
  chats: { [id_viaje]: Mensaje[] },
  send(id_viaje, from, text, photo?)  → void,
  getChat(id_viaje)                   → Mensaje[]
}
```

### `src/store/evidencias.js`
```js
// Evidencias de entrega indexadas por id_viaje
// Estructura de una evidencia:
{
  id_viaje:        string,
  folio:           string,        // "VIA-003"
  receptor_nombre: string,
  receptor_puesto: string,
  fotos:           number,        // cantidad de fotos
  fotos_urls:      string[],      // rutas o base64 dataUrls
  firma:           boolean,
  firma_url:       string | null, // base64 dataUrl o SVG data URL
  calificacion:    number,        // 1–5
  comentario:      string,
  documentos: {
    cartaPorte: { nombre, size } | null,
    factura:    { nombre, size } | null,
  },
  incidencias:     string[],
  fecha_entrega:   string,        // ISO 8601 parcial "YYYY-MM-DDTHH:MM"
}

// Datos pre-cargados (INICIAL) para viajes: v-3, v-4, v-5
// La firma se almacena como SVG inline: data:image/svg+xml;utf8,<svg...>

{
  evidencias: { [id_viaje]: Evidencia },
  guardar(id_viaje, data)     → void,
  getEvidencia(id_viaje)      → Evidencia | null
}
```

> **Patrón importante:** En el Coordinador, el estatus efectivo de un viaje se deriva con:
> ```js
> const efectivoEstatus = (v) => evidencias[v.id] ? 'Completado' : v.estatus
> ```
> Esto permite que cuando el operador confirma la entrega (y guarda evidencia), la tarjeta del coordinador cambie automáticamente a "Completado" sin modificar el mock estático.

---

## 8. Mock data

Archivo: `src/mocks/data.js`

Exporta las siguientes colecciones:

| Export | Registros | Descripción |
|---|---|---|
| `uid()` | función | Generador de ID aleatorio (Math.random base36) |
| `CLIENTES` | 3 | CEMEX, Grupo Bimbo, Coca-Cola FEMSA |
| `OPERADORES` | 5 | Carlos, Martín, Pedro, Juan, Roberto |
| `UNIDADES` | 5 | 3 tractos + 2 remolques |
| `ORDENES` | 8 | or-1…or-8 con estados variados |
| `MERCANCIAS` | 4 | Relacionadas a órdenes |
| `VIAJES` | 5 | v-1, v-2 (En tránsito) · v-3, v-4, v-5 (Completado) |
| `PARADAS` | 10 | 2 paradas por viaje (Carga + Descarga) |
| `INCIDENCIAS` | 2 | Para v-1 y v-2 |
| `DOCUMENTOS` | 3 | Documentos de operadores |
| `UBICACIONES` | 4 | Por cliente |
| `TARIFAS` | 4 | Por cliente y ruta |
| `LIQUIDACIONES` | 6 | lq-1…lq-6, incluye Pagadas y Pendientes |
| `MANTENIMIENTOS` | 4 | Preventivos y correctivos |
| `ROLES` | 3 | Administrador, Operaciones, Solo lectura |
| `USUARIOS` | 3 | us-1 Administrador (activo), us-2 Operaciones, us-3 inactivo |
| `EXPEDIENTES` | 3 | Documentos de unidades |
| `ESQUEMAS` | 2 | Por viaje ($3500) y por km ($4.50) |
| `HISTORIAL_UNIDAD` | 4 | Mantenimientos históricos |
| `TODOS_PERMISOS` | array | Listado completo de claves de permiso |

**Estructura de un VIAJE:**
```js
{
  id: 'v-1',
  folio: 'VIA-001',
  id_operador: 'op-1',
  operador: { nombre, apellido, telefono },
  id_tracto: 'u-1',
  tracto: { numero_economico, placas },
  id_remolque: 'u-4',          // puede ser null
  remolque: { numero_economico }, // puede ser null
  id_ordenes: ['or-1'],
  estatus: 'En tránsito',      // 'En tránsito' | 'Completado'
  fecha_salida: '2025-05-07T08:00',
  fecha_llegada_estimada: '2025-05-08T18:00',
  progreso: 35                 // 0–100
}
```

---

## 9. Páginas

### `Login.jsx`
- Pantalla dividida: panel izquierdo oscuro (`#0b2d10`) con animación SVG del camión + panel derecho blanco con formulario
- Autenticación **simulada**: cualquier email/password funciona
- Al hacer submit → `loginStore('mock-token', { nombre, email }, ['*'])` → navega a `/`
- Credenciales pre-cargadas: `admin@agrogen.mx` / `123456`

### `Dashboard.jsx`
- Saludo contextual según hora del día
- KPIs: Viajes activos, Órdenes pendientes, Operadores disponibles, Unidades en ruta
- Alerta naranja si hay viajes con `progreso < 40`
- Panel "Últimas órdenes" (tabla) + "Viajes en curso" (con barra de progreso)

### `VistaOperador.jsx` — Vista del operador (móvil)
Ruta: `/operador` o `/operador/viaje/:id`

Diseñada como una app móvil. Tiene **5 pestañas:**

| Pestaña | Descripción |
|---|---|
| Info del viaje | Datos de entrega, paradas colapsables, documentos del viaje (carta porte, factura) |
| Estatus | Grid de botones de estatus; al seleccionar uno abre un modal |
| Despacho | Chat en tiempo real con el coordinador (desde `useChatStore`) |
| Evidencias | Zonas de carga de fotos por parada (Carga / Descarga), grilla 2 columnas |
| Entrega | Datos del receptor + puesto, calificación de estrellas (1–5), comentarios, canvas de firma |

**Estatus disponibles:**
```
Viaje Asignado          (violeta,  sin foto)
Iniciado                (verde,    foto requerida: unidad + carga)
En trayecto             (verde,    sin foto)
Detenido por Tráfico    (ámbar,    comentario: descripción del tráfico)
Detenido por Carga de Combustible (cyan, foto requerida: voucher)
Detenido por Falla Mecánica       (naranja, foto requerida + comentario)
Autoridades             (violeta,  comentario: motivo)
Descanso                (slate,    sin foto)
Seguridad               (marrón,   comentario: descripción)
Concluido               (esmeralda, sin foto → auto-navega a pestaña Entrega)
```

**Modal de estatus:** Muestra zona de foto (dashed border, cámara) + textarea para comentario. El botón "Confirmar" está deshabilitado si `requiresPhoto && !statusPhoto`.

**Confirmar entrega:** El botón aparece cuando `signedOk && receptorNombre && calificacion > 0`. Al confirmar:
1. Llama `guardarEvidencia(viaje.id, {...})` → guarda en `evidenciasStore`
2. Envía mensaje al chat: `"Entrega confirmada. Receptor: {nombre}. Calificacion: {n}/5. Contabilidad y ventas notificados."`

### `Coordinador.jsx` — Panel del coordinador
Ruta: `/coordinador`

**Secciones:**
1. **KPIs** (4 tarjetas): Viajes activos, Órdenes pendientes, Sin incidencias, Con demora
2. **Tarjetas de viaje** — grid responsive (`md:grid-cols-2 xl:grid-cols-3`) — muestra viajes `En tránsito` + `Completado` (incluye los completados en tiempo real via `evidenciasStore`)
3. **Tabla de órdenes pendientes** — muestra órdenes con `estatus === 'Pendiente'`

**Cada tarjeta de viaje muestra:**
- Folio + badge de estatus (azul = En tránsito, esmeralda = Completado)
- Operador + teléfono con link `tel:`
- Ruta: origen → destino + nombre del cliente
- Fechas de salida y ETA (siempre visibles, sin colapso)
- Footer: botón "Chat" con badge de número de mensajes + botón "Ver evidencias" (solo si Completado)

**Modal de Chat:** Altura 520px. Mensajes del sistema como píldoras centradas; coordinador (verde `#3d8b3d`) a la derecha; operador (slate) a la izquierda. Las fotos se renderizan sobre el texto del mensaje. Auto-scroll al final.

**Modal de Evidencias:** Muestra info del viaje, receptor (nombre + puesto), calificación (estrellas naranjas), comentario, galería de fotos, imagen de firma, documentos (carta porte + factura).

### `CoordinadorConductores.jsx`
Ruta: `/conductores`

- Tabla de conductores con: nombre, licencia, tipo, vigencia, teléfono, estatus
- Botón "Nuevo conductor" (verde `#3d8b3d`) abre un modal
- Modal con campos: nombre\*, apellido\*, licencia, tipo (A/C/D/E/F), vigencia, teléfono, RFC, tipo de sangre, estatus
- Botón Guardar habilitado solo cuando nombre + apellido tienen contenido
- Al guardar: agrega al estado local de la tabla con `uid()` como ID

### `Viajes.jsx`
Ruta: `/operacion/viajes`

- Lista de viajes como tarjetas (`ViajeCard`)
- Fechas de salida y ETA siempre visibles (no requieren click)
- Sin barra de progreso
- Abre `DetalleViaje` al hacer click

### `Monitoreo.jsx`
- Usa React Leaflet para mapa
- Muestra marcadores con posición de viajes activos

---

## 10. API layer

Carpeta: `src/api/`

Cada archivo exporta funciones que usan la instancia `api` de Axios (`src/lib/axios.js`).

### `src/lib/axios.js`
```js
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL })

// Interceptor request: añade header Authorization: Bearer {token}
// Interceptor response:
//   401 → logout() + redirect a /login
//   429 → rechaza con { code: 'RATE_LIMIT_EXCEEDED', message: '...' }
```

La variable de entorno `VITE_API_URL` debe definirse en `.env` para producción.

**Actualmente el proyecto opera 100% con datos mock** (`src/mocks/data.js`). Los archivos de API están preparados pero no se usan activamente en las páginas principales.

---

## 11. Utilidades y hooks

### `src/lib/utils.js`
```js
cn(...inputs)           // clsx + twMerge — combina clases Tailwind
formatDate(date)        // "DD/MM/YYYY" en locale es-MX
formatDateTime(date)    // "DD/MM/YYYY HH:MM" en locale es-MX
formatCurrency(amount)  // "$X,XXX.XX MXN" en locale es-MX
```

### `src/hooks/useApiError.js`
Hook para capturar y exponer errores de llamadas a API (preparado para cuando se conecte el backend real).

---

## 12. Componentes UI reutilizables

Carpeta: `src/components/ui/`

| Componente | Descripción |
|---|---|
| `Badge.jsx` | Chip de estado con color |
| `Button.jsx` | Botón con variantes (primary, secondary, danger) |
| `ConfirmDialog.jsx` | Modal de confirmación con Aceptar / Cancelar |
| `DataTable.jsx` | Tabla con paginación usando `@tanstack/react-table` |
| `FormModal.jsx` | Modal genérico para formularios |
| `Input.jsx` | Input con label, error y estilos Agrogen |
| `PageHeader.jsx` | Encabezado de página con título + acciones |
| `ValidatedUploader.jsx` | Zona de carga de archivos con validación de tipo/tamaño |

---

## 13. Assets y archivos públicos

### `/public/` — Accesibles como URLs absolutas en runtime
| Archivo | Uso |
|---|---|
| `LogoAgrogen.png` | Logo cuadrado en sidebar (`/LogoAgrogen.png`) |
| `LogoAgrogen2.png` | Logo horizontal en pantalla de login (`/LogoAgrogen2.png`) |
| `agrogen-icon.svg` | Ícono de la aplicación |
| `agrogen-logo.svg` | Versión SVG del logo |
| `favicon.svg` | Favicon referenciado en `index.html` |
| `icons.svg` | Sprite de íconos SVG |
| `entrega.jpg` | Foto mock usada en evidencias de viajes completados |
| `entrega2.jpeg` | Segunda foto mock para evidencias |

### `src/assets/` — Procesados por Vite (hash en nombre)
| Archivo | Uso |
|---|---|
| `hero.png` | Imagen decorativa (no usada activamente) |
| `react.svg` | SVG genérico de Vite scaffold |
| `vite.svg` | SVG genérico de Vite scaffold |

---

## 14. Estilos

### Tailwind CSS v4
- Se importa en `src/index.css` como `@import "tailwindcss"`
- Integrado via plugin Vite (`@tailwindcss/vite`), sin archivo `tailwind.config.js`
- No se usa archivo de configuración de Tailwind — todas las personalizaciones son clases inline

### Convención de estilos en el proyecto
- Casi todo el estilo es **Tailwind inline** en los JSX
- Los colores de marca se aplican con `style={{ color: '#3d8b3d' }}` cuando se requiere precisión
- `cn()` de `src/lib/utils.js` se usa para combinar clases condicionalmente
- Patrón de foco en inputs: `onFocus` / `onBlur` con `boxShadow` inline en verde (`rgba(61,139,61,0.15)`)
- Bordes redondeados estándar: `rounded-2xl` para tarjetas, `rounded-xl` para inputs/botones

---

## 15. Colores y marca Agrogen

| Nombre | Hex | Uso |
|---|---|---|
| Verde primario | `#3d8b3d` | Botones CTA, bordes activos, avatares, iconos de acción |
| Verde oscuro | `#0b2d10` | Fondo del sidebar, panel izquierdo del login |
| Naranja Agrogen | `#f07521` | Ítem activo del sidebar, acento decorativo, calificación |
| Fondo app | `#f0f4f9` | Fondo del `<main>` |
| Texto principal | `#0f172a` / `slate-900` | Títulos |
| Texto secundario | `slate-500` / `slate-400` | Descripciones, labels |

**Badgets de estatus (clases Tailwind):**
```
En tránsito  → bg-blue-100 text-blue-700
Completado   → bg-emerald-100 text-emerald-700
Pendiente    → bg-amber-100 text-amber-700
Cancelado    → bg-red-100 text-red-700
Asignado     → bg-blue-100 text-blue-700
```

---

## 16. Flujo de autenticación

1. Usuario visita cualquier ruta → `PrivateRoute` verifica `token` en `useAuthStore`
2. Si no hay token → redirige a `/login`
3. En Login: submit → `loginStore('mock-token', { nombre, email }, ['*'])` → persiste en localStorage como `tms-auth`
4. Navega a `/` → `PrivateRoute` ve el token → renderiza `Layout` + página
5. Logout: llama `logout()` del store → borra token → navega a `/login`

> El sistema de autenticación es **mock** (sin validación real). En producción se reemplazaría el `loginStore` con una llamada a `src/api/auth.js`.

---

## 17. Flujo operativo principal

### Viaje completo (operador → coordinador)

```
1. ASIGNACIÓN
   Mock data → VIAJES tiene viaje "En tránsito"
   Coordinador ve tarjeta con badge azul "En tránsito"

2. OPERADOR EN RUTA
   VistaOperador → pestaña Estatus
   Selecciona estatus (ej. "Detenido por Carga de Combustible")
   Modal: sube foto del voucher + comentario
   Confirmar → envía mensaje al chat (useChatStore)
   Coordinador ve el mensaje + foto en el modal de chat

3. COMUNICACIÓN
   Ambos pueden enviar mensajes de texto desde sus respectivas vistas
   Chat compartido via useChatStore, keyed by id_viaje
   Mensajes de tipo 'sistema' aparecen como píldoras centradas

4. ENTREGA
   Operador selecciona estatus "Concluido" → auto-navega a pestaña Entrega
   Pestaña Evidencias: sube fotos por parada (Carga / Descarga)
   Pestaña Entrega:
     - Ingresa nombre + puesto del receptor
     - El receptor califica del 1 al 5
     - Agrega comentarios opcionales
     - Receptor firma en canvas táctil
     - Click "Confirmar firma"
     - Aparece botón "Confirmar entrega y finalizar viaje"

5. EVIDENCIA GUARDADA
   guardarEvidencia(viaje.id, {...}) → useEvidenciasStore
   sendMsg → chat: "Entrega confirmada. Receptor: {nombre}. Calificacion: {n}/5."

6. COORDINADOR VE EVIDENCIAS
   En tarjeta del viaje: efectivoEstatus(v) detecta evidencias[v.id] → 'Completado'
   Badge cambia a esmeralda "Completado"
   Botón "Ver evidencias" aparece
   Click → Modal con: receptor, puesto, calificación, comentario, fotos, firma, documentos
```

### Relaciones entre stores y datos

```
useChatStore.chats[id_viaje]        ↔  VistaOperador (Despacho tab)
                                    ↔  Coordinador (modal Chat)

useEvidenciasStore.evidencias[id_viaje]  ↔  VistaOperador (acción guardarEvidencia)
                                         ↔  Coordinador (efectivoEstatus + modal Evidencias)

useAuthStore.token                  ↔  PrivateRoute (guard)
useAuthStore.usuario                ↔  Sidebar (nombre e iniciales)
```

---

## Para replicar el proyecto

```bash
# 1. Crear proyecto con Vite
npm create vite@latest tms-agrogen -- --template react

# 2. Instalar dependencias
npm install react-router-dom zustand @tanstack/react-query @tanstack/react-table \
  axios clsx tailwind-merge lucide-react react-hook-form zod leaflet react-leaflet

npm install -D @tailwindcss/vite tailwindcss

# 3. Configurar Tailwind en vite.config.js (ver sección 2)

# 4. Reemplazar src/index.css con @import "tailwindcss"

# 5. Copiar estructura de carpetas y archivos en el orden:
#    lib/ → store/ → mocks/ → api/ → hooks/ → components/ → router/ → pages/

# 6. Copiar archivos de /public/ (logos, fotos de entrega)

# 7. npm run dev
```

---

*Documento generado el 2026-05-20*
