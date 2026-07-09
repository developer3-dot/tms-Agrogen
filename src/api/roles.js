import api from '../lib/axios'

export const getRoles     = (params)      => api.get('/roles', { params })
export const getRol       = (id)          => api.get(`/roles/${id}`)
export const createRol    = (data)        => api.post('/roles', data)
export const updateRol    = (id, data)    => api.put(`/roles/${id}`, data)
export const deleteRol    = (id)          => api.delete(`/roles/${id}`)
