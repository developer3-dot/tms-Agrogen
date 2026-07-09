import { useLocation } from 'react-router-dom'
import { Bell, ChevronRight } from 'lucide-react'
import { useAuthStore } from '../../store/auth'

const routeMap = {
  '/':                          { title: 'Dashboard' },
  '/operador':                  { title: 'Vista Operador' },
  '/coordinador':               { title: 'Coordinador' },
  '/monitoreo':                 { title: 'Monitoreo de viajes' },
  '/operacion/ordenes':         { section: 'Operación',         title: 'Órdenes de trabajo' },
  '/operacion/viajes':          { section: 'Operación',         title: 'Viajes' },
  '/conductores':               { title: 'Coordinador de Conductores' },
  '/mantenimiento':             { title: 'Mantenimiento' },
  '/rrhh':                      { title: 'Recursos Humanos' },
  '/comercial':                 { title: 'Gestión Comercial' },
  '/gerencia':                  { title: 'Gerente de Operaciones' },
  '/administracion':            { title: 'Administración' },
  '/flota/operadores':          { section: 'Flota',             title: 'Operadores' },
  '/flota/unidades':            { section: 'Flota',             title: 'Unidades' },
  '/flota/expedientes':         { section: 'Flota',             title: 'Expedientes' },
  '/clientes':                  { section: 'Clientes',          title: 'Clientes' },
  '/clientes/tarifas':          { section: 'Clientes',          title: 'Tarifas' },
  '/finanzas/liquidaciones':    { section: 'Finanzas',          title: 'Liquidaciones' },
  '/finanzas/esquemas-pago':    { section: 'Finanzas',          title: 'Esquemas de pago' },
  '/configuracion/roles':       { section: 'Configuración',     title: 'Roles' },
  '/configuracion/usuarios':    { section: 'Configuración',     title: 'Usuarios' },
}

function getBreadcrumb(pathname) {
  if (routeMap[pathname]) return routeMap[pathname]
  if (pathname.startsWith('/operador/viaje/'))        return { title: 'Vista Operador' }
  if (pathname.startsWith('/operacion/ordenes/'))    return { section: 'Operación', title: 'Detalle de orden' }
  if (pathname.startsWith('/operacion/viajes/'))     return { section: 'Operación', title: 'Detalle de viaje' }
  if (pathname.startsWith('/flota/operadores/'))     return { section: 'Flota',     title: 'Expediente operador' }
  if (pathname.startsWith('/flota/unidades/'))       return { section: 'Flota',     title: 'Detalle de unidad' }
  if (pathname.match(/^\/clientes\/[^/]+\/ubicaciones/)) return { section: 'Clientes', title: 'Ubicaciones' }
  if (pathname.match(/^\/clientes\/[^/]+$/))         return { section: 'Clientes', title: 'Detalle cliente' }
  return { title: 'Agrogen TMS' }
}

function getInitials(nombre) {
  if (!nombre) return 'US'
  const parts = nombre.trim().split(' ')
  return parts.length >= 2
    ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
    : nombre.slice(0, 2).toUpperCase()
}

export default function Topbar() {
  const { pathname } = useLocation()
  const usuario = useAuthStore((s) => s.usuario)
  const { section, title } = getBreadcrumb(pathname)
  const initials = getInitials(usuario?.nombre)

  return (
    <header className="h-14 shrink-0 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-sm min-w-0">
        {section && (
          <>
            <span className="text-slate-400 shrink-0">{section}</span>
            <ChevronRight size={13} className="text-slate-300 shrink-0" />
          </>
        )}
        <span className="text-slate-800 font-semibold truncate">{title}</span>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2 shrink-0">
        <button className="relative w-9 h-9 rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-500 transition-colors">
          <Bell size={17} strokeWidth={1.8} />
          <span className="absolute top-1.5 right-1.5 w-[18px] h-[18px] rounded-full text-[9px] text-white font-bold flex items-center justify-center" style={{ backgroundColor: '#f07521' }}>2</span>
        </button>
        <div className="flex items-center gap-2.5 pl-1">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow" style={{ backgroundColor: '#3d8b3d' }}>
            {initials}
          </div>
          <span className="text-sm text-slate-700 font-medium hidden sm:block">
            {usuario?.nombre ?? 'Usuario'}
          </span>
        </div>
      </div>
    </header>
  )
}
