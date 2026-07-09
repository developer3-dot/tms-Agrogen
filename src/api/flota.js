import api from '../lib/axios'

// Unidades (tractos y remolques)
export const getUnidades      = (params)        => api.get('/unidades', { params })
export const getUnidad        = (id)            => api.get(`/unidades/${id}`)
export const createUnidad     = (data)          => api.post('/unidades', data)
export const updateUnidad     = (id, data)      => api.put(`/unidades/${id}`, data)
export const deleteUnidad     = (id)            => api.delete(`/unidades/${id}`)

// Historial de mantenimiento por unidad
export const getHistorialUnidad = (id)          => api.get(`/unidades/${id}/historial`)

// Expedientes
export const getExpedientes   = (params)        => api.get('/expedientes', { params })
export const createExpediente = (data)          => api.post('/expedientes', data)
export const deleteExpediente = (id)            => api.delete(`/expedientes/${id}`)
