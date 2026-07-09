import api from '../lib/axios'

export const getMantenimientos  = (params)      => api.get('/mantenimiento', { params })
export const getMantenimiento   = (id)          => api.get(`/mantenimiento/${id}`)
export const createMantenimiento = (data)       => api.post('/mantenimiento', data)
export const updateMantenimiento = (id, data)   => api.put(`/mantenimiento/${id}`, data)
export const deleteMantenimiento = (id)         => api.delete(`/mantenimiento/${id}`)
