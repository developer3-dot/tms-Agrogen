import api from '../lib/axios'

export const getTarifas     = (params)      => api.get('/tarifas', { params })
export const getTarifa      = (id)          => api.get(`/tarifas/${id}`)
export const createTarifa   = (data)        => api.post('/tarifas', data)
export const updateTarifa   = (id, data)    => api.put(`/tarifas/${id}`, data)
export const deleteTarifa   = (id)          => api.delete(`/tarifas/${id}`)
