import { cn } from '../../lib/utils'

const variantCls = {
  primary:   'bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-300',
  secondary: 'bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-50',
  danger:    'bg-red-600 text-white hover:bg-red-700 disabled:bg-red-300',
  ghost:     'bg-transparent text-slate-600 hover:bg-slate-100 disabled:opacity-50',
  outline:   'border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-50',
}

const sizeCls = {
  sm:   'px-3 py-1.5 text-xs',
  md:   'px-4 py-2 text-sm',
  lg:   'px-5 py-2.5 text-base',
  icon: 'p-2',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-1.5 rounded-xl font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 disabled:cursor-not-allowed',
        variantCls[variant] ?? variantCls.primary,
        sizeCls[size] ?? sizeCls.md,
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
