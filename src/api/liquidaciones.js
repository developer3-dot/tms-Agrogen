import api from '../lib/axios'

export const getLiquidaciones   = (params)      => api.get('/liquidaciones', { params })
export const getLiquidacion     = (id)          => api.get(`/liquidaciones/${id}`)
export const createLiquidacion  = (data)        => api.post('/liquidaciones', data)
export const updateLiquidacion  = (id, data)    => api.put(`/liquidaciones/${id}`, data)
export const deleteLiquidacion  = (id)          => api.delete(`/liquidaciones/${id}`)

// Esquemas de pago
export const getEsquemas    = (params)    => api.get('/esquemas-pago', { params })
export const createEsquema  = (data)      => api.post('/esquemas-pago', data)
export const updateEsquema  = (id, data)  => api.put(`/esquemas-pago/${id}`, data)
export const deleteEsquema  = (id)        => api.delete(`/esquemas-pago/${id}`)
