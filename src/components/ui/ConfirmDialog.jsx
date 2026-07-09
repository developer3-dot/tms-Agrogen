import Button from './Button'

const variantCls = {
  danger:  { icon: 'text-red-600 bg-red-50', confirm: 'danger' },
  warning: { icon: 'text-amber-600 bg-amber-50', confirm: 'primary' },
  default: { icon: 'text-blue-600 bg-blue-50', confirm: 'primary' },
}

export default function ConfirmDialog({
  open,
  title = '¿Confirmar acción?',
  message = 'Esta acción no se puede deshacer.',
  confirmLabel = 'Confirmar',
  variant = 'default',
  onConfirm,
  onCancel,
}) {
  if (!open) return null

  const cls = variantCls[variant] ?? variantCls.default

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-xl p-6">
        <h3 className="text-sm font-semibold text-slate-800 mb-2">{title}</h3>
        <p className="text-sm text-slate-500 mb-6">{message}</p>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" size="sm" onClick={onCancel}>
            Cancelar
          </Button>
          <Button variant={cls.confirm} size="sm" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
