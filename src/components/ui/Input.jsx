import { cn } from '../../lib/utils'

export const inputCls =
  'w-full px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500'

export default function Input({ className, ...props }) {
  return <input className={cn(inputCls, className)} {...props} />
}
