import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      token:    null,
      usuario:  null,
      permisos: [],

      login:   (token, usuario, permisos) => set({ token, usuario, permisos }),
      logout:  () => set({ token: null, usuario: null, permisos: [] }),
      restore: () => {},
      tienePermiso: (clave) => {
        const { permisos } = get()
        return permisos.includes('*') || permisos.includes(clave)
      },
    }),
    { name: 'tms-auth' }
  )
)
