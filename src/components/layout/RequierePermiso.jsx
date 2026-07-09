import { useAuthStore } from '../../store/auth'

export default function RequierePermiso({ clave, children }) {
  const tienePermiso = useAuthStore((s) => s.tienePermiso)
  if (!tienePermiso(clave)) return null
  return children
}
