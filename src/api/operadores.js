import api from '../lib/axios'

export const getOperadores    = (params)      => api.get('/operadores', { params })
export const getOperador      = (id)          => api.get(`/operadores/${id}`)
export const createOperador   = (data)        => api.post('/operadores', data)
export const updateOperador   = (id, data)    => api.put(`/operadores/${id}`, data)
export const deleteOperador   = (id)          => api.delete(`/operadores/${id}`)

// Documentos del operador
export const getDocumentos    = (id)          => api.get(`/operadores/${id}/documentos`)
export const uploadDocumento  = (id, fd)      =>
  api.post(`/operadores/${id}/documentos`, fd, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
export const deleteDocumento  = (opId, docId) => api.delete(`/operadores/${opId}/documentos/${docId}`)
