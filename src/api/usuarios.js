import api from '../lib/axios'

export const getUsuarios    = (params)      => api.get('/usuarios', { params })
export const getUsuario     = (id)          => api.get(`/usuarios/${id}`)
export const createUsuario  = (data)        => api.post('/usuarios', data)
export const updateUsuario  = (id, data)    => api.put(`/usuarios/${id}`, data)
export const deleteUsuario  = (id)          => api.delete(`/usuarios/${id}`)
