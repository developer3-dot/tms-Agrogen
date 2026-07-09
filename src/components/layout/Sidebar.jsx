import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Layers, Map, FileText, Truck,
  UserCheck, Wrench, Users, Briefcase, BarChart3,
  Shield, LogOut, TabletSmartphone,
} from 'lucide-react'
import { cn } from '../../lib/utils'
import { useAuthStore } from '../../store/auth'

const navItems = [
  { to: '/',                   icon: LayoutDashboard, label: 'Dashboard',          end: true },
  { to: '/coordinador',        icon: Layers,           label: 'Coordinador' },
  { to: '/monitoreo',          icon: Map,              label: 'Monitoreo' },
  { to: '/operacion/ordenes',  icon: FileText,         label: 'Órdenes' },
  { to: '/operacion/viajes',   icon: Truck,            label: 'Viajes' },
  { to: '/operador',           icon: TabletSmartphone, label: 'Vista Operador' },
  { to: '/conductores',        icon: UserCheck,        label: 'Coor. Conductores' },
  { to: '/mantenimiento',      icon: Wrench,           label: 'Mantenimiento' },
  { to: '/rrhh',               icon: Users,            label: 'Recursos Humanos' },
  { to: '/comercial',          icon: Briefcase,        label: 'Gestión Comercial' },
  { to: '/gerencia',           icon: BarChart3,        label: 'Gerente de Ops.' },
  { to: '/administracion',     icon: Shield,           label: 'Administración' },
]

function getInitials(nombre) {
  if (!nombre) return 'US'
  const parts = nombre.trim().split(' ')
  return parts.length >= 2
    ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
    : nombre.slice(0, 2).toUpperCase()
}

export default function Sidebar() {
  const usuario   = useAuthStore((s) => s.usuario)
  const logout    = useAuthStore((s) => s.logout)
  const navigate  = useNavigate()
  const initials  = getInitials(usuario?.nombre)
  const [open, setOpen] = useState(false)

  function handleLogout() { logout(); navigate('/login') }

  return (
    <aside
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className="shrink-0 flex flex-col h-screen bg-[#0b2d10] select-none overflow-hidden z-40 transition-[width] duration-200 ease-in-out"
      style={{ width: open ? 220 : 60 }}
    >
      {/* Logo */}
      <div className="h-14 flex items-center border-b border-white/10 shrink-0 px-3 gap-3">
        <img
          src="/LogoAgrogen.png"
          alt="Agrogen"
          className="w-9 h-9 rounded-xl shadow-md object-contain bg-white p-0.5 shrink-0"
        />
        <span
          className="text-white font-bold text-sm whitespace-nowrap transition-opacity duration-150"
          style={{ opacity: open ? 1 : 0 }}
        >
          AGROGEN
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 flex flex-col gap-0.5 overflow-y-auto overflow-x-hidden px-2">
        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 h-10 rounded-xl px-2.5 transition-all duration-150',
                isActive
                  ? 'bg-[#f07521] text-white shadow-md shadow-orange-900/20'
                  : 'text-white/45 hover:bg-white/10 hover:text-white'
              )
            }
          >
            <Icon size={17} strokeWidth={1.8} className="shrink-0" />
            <span
              className="text-sm font-medium whitespace-nowrap transition-opacity duration-150"
              style={{ opacity: open ? 1 : 0 }}
            >
              {label}
            </span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="pb-3 pt-3 flex flex-col gap-1 border-t border-white/10 shrink-0 px-2">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 h-10 rounded-xl px-2.5 text-white/40 hover:bg-red-500/20 hover:text-red-400 transition-colors"
        >
          <LogOut size={16} strokeWidth={1.8} className="shrink-0" />
          <span
            className="text-sm font-medium whitespace-nowrap transition-opacity duration-150"
            style={{ opacity: open ? 1 : 0 }}
          >
            Cerrar sesión
          </span>
        </button>

        <div className="flex items-center gap-3 px-2.5 h-10">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-white text-[11px] font-bold cursor-default shrink-0"
            style={{ backgroundColor: '#3d8b3d' }}
          >
            {initials}
          </div>
          <span
            className="text-sm text-white/70 font-medium whitespace-nowrap transition-opacity duration-150"
            style={{ opacity: open ? 1 : 0 }}
          >
            {usuario?.nombre ?? 'Usuario'}
          </span>
        </div>
      </div>
    </aside>
  )
}
