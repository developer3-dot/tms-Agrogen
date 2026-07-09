import api from '../lib/axios'

export const getClientes      = (params)      => api.get('/clientes', { params })
export const getCliente       = (id)          => api.get(`/clientes/${id}`)
export const createCliente    = (data)        => api.post('/clientes', data)
export const updateCliente    = (id, data)    => api.put(`/clientes/${id}`, data)
export const deleteCliente    = (id)          => api.delete(`/clientes/${id}`)

// Ubicaciones del cliente
export const getUbicaciones   = (clienteId)         => api.get(`/clientes/${clienteId}/ubicaciones`)
export const createUbicacion  = (clienteId, data)   => api.post(`/clientes/${clienteId}/ubicaciones`, data)
export const updateUbicacion  = (clienteId, id, data) => api.put(`/clientes/${clienteId}/ubicaciones/${id}`, data)
export const deleteUbicacion  = (clienteId, id)     => api.delete(`/clientes/${clienteId}/ubicaciones/${id}`)
