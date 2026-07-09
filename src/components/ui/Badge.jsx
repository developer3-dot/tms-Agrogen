import { cn } from '../../lib/utils'

const variants = {
  default:  'bg-slate-100 text-slate-700',
  primary:  'bg-blue-100 text-blue-700',
  success:  'bg-emerald-100 text-emerald-700',
  warning:  'bg-amber-100 text-amber-700',
  danger:   'bg-red-100 text-red-700',
  info:     'bg-blue-50 text-blue-600',
  muted:    'bg-slate-100 text-slate-500',
  indigo:   'bg-indigo-100 text-indigo-700',
  cyan:     'bg-cyan-100 text-cyan-700',
  purple:   'bg-purple-100 text-purple-700',
}

const dotColors = {
  default:  'bg-slate-400',
  primary:  'bg-blue-500',
  success:  'bg-emerald-500',
  warning:  'bg-amber-500',
  danger:   'bg-red-500',
  info:     'bg-blue-500',
  muted:    'bg-slate-400',
  indigo:   'bg-indigo-500',
  cyan:     'bg-cyan-500',
  purple:   'bg-purple-500',
}

export const ESTATUS_VIAJE_VARIANT = {
  'Pendiente':    'warning',
  'En tránsito':  'info',
  'Completado':   'success',
  'Cancelado':    'danger',
}

export const ESTATUS_ORDEN_VARIANT = {
  'Pendiente':    'warning',
  'Asignada':     'info',
  'En tránsito':  'primary',
  'Completada':   'success',
  'Cancelada':    'danger',
}

export default function Badge({ variant = 'default', dot = false, className, children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium',
        variants[variant] ?? variants.default,
        className
      )}
    >
      {dot && (
        <span
          className={cn('w-1.5 h-1.5 rounded-full', dotColors[variant] ?? dotColors.default)}
        />
      )}
      {children}
    </span>
  )
}
