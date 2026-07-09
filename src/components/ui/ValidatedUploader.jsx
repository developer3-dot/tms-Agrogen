import { useRef, useState } from 'react'
import { Upload, X, CheckCircle, AlertCircle } from 'lucide-react'
import { cn } from '../../lib/utils'
import Button from './Button'

export default function ValidatedUploader({
  label,
  accept = 'image/*,application/pdf',
  maxSizeMB = 5,
  onFile,
  value,
}) {
  const ref = useRef(null)
  const [error, setError] = useState(null)

  function handleChange(e) {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`El archivo supera los ${maxSizeMB} MB`)
      return
    }

    setError(null)
    onFile?.(file)
  }

  function handleRemove() {
    onFile?.(null)
    if (ref.current) ref.current.value = ''
    setError(null)
  }

  return (
    <div>
      {label && (
        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">
          {label}
        </p>
      )}

      {value ? (
        <div className="flex items-center gap-2 px-3 py-2 bg-emerald-50 border border-emerald-200 rounded-xl text-sm text-emerald-700">
          <CheckCircle size={14} />
          <span className="flex-1 truncate">{typeof value === 'string' ? value : value.name}</span>
          <button onClick={handleRemove} className="text-emerald-500 hover:text-emerald-700">
            <X size={14} />
          </button>
        </div>
      ) : (
        <div
          className={cn(
            'border-2 border-dashed rounded-xl p-4 flex flex-col items-center gap-2 cursor-pointer transition-colors',
            error
              ? 'border-red-300 bg-red-50'
              : 'border-slate-200 hover:border-blue-400 hover:bg-blue-50'
          )}
          onClick={() => ref.current?.click()}
        >
          {error ? (
            <AlertCircle size={20} className="text-red-400" />
          ) : (
            <Upload size={20} className="text-slate-400" />
          )}
          <p className="text-xs text-slate-500 text-center">
            {error ?? `Haz clic o arrastra un archivo (máx. ${maxSizeMB} MB)`}
          </p>
          <input ref={ref} type="file" accept={accept} className="hidden" onChange={handleChange} />
        </div>
      )}
    </div>
  )
}
