import { useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../../store/auth'
import { Outlet } from 'react-router-dom'

export default function PrivateRoute() {
  const token = useAuthStore((s) => s.token)
  const usuario = useAuthStore((s) => s.usuario)
  const restore = useAuthStore((s) => s.restore)

  useEffect(() => {
    if (token && !usuario) {
      restore()
    }
  }, [token, usuario, restore])

  if (!token) return <Navigate to="/login" replace />

  return <Outlet />
}
