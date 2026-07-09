import api from '../lib/axios'

export const getOrdenes       = (params)          => api.get('/ordenes', { params })
export const getOrden         = (id)              => api.get(`/ordenes/${id}`)
export const createOrden      = (data)            => api.post('/ordenes', data)
export const updateOrden      = (id, data)        => api.put(`/ordenes/${id}`, data)
export const deleteOrden      = (id)              => api.delete(`/ordenes/${id}`)

// Mercancías
export const getMercancias    = (ordenId)         => api.get(`/ordenes/${ordenId}/mercancias`)
export const createMercancia  = (ordenId, data)   => api.post(`/ordenes/${ordenId}/mercancias`, data)
export const updateMercancia  = (ordenId, id, data) => api.put(`/ordenes/${ordenId}/mercancias/${id}`, data)
export const deleteMercancia  = (ordenId, id)     => api.delete(`/ordenes/${ordenId}/mercancias/${id}`)
