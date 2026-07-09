import api from '../lib/axios'

export const getViajes            = (params)                => api.get('/viajes', { params })
export const getViaje             = (id)                    => api.get(`/viajes/${id}`)
export const createViaje          = (data)                  => api.post('/viajes', data)
export const updateViaje          = (id, data)              => api.put(`/viajes/${id}`, data)
export const updateEstatusViaje   = (id, estatus)           => api.put(`/viajes/${id}/estatus`, { estatus })

// Paradas
export const getParadas           = (viajeId)               => api.get(`/viajes/${viajeId}/paradas`)
export const createParada         = (viajeId, data)         => api.post(`/viajes/${viajeId}/paradas`, data)
export const updateParada         = (viajeId, id, data)     => api.put(`/viajes/${viajeId}/paradas/${id}`, data)
export const deleteParada         = (viajeId, id)           => api.delete(`/viajes/${viajeId}/paradas/${id}`)

// Evidencias
export const getEvidencias        = (viajeId, paradaId)     => api.get(`/viajes/${viajeId}/paradas/${paradaId}/evidencias`)
export const createEvidencia      = (viajeId, paradaId, fd) =>
  api.post(`/viajes/${viajeId}/paradas/${paradaId}/evidencias`, fd, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })

// Incidencias
export const getIncidencias       = (viajeId)               => api.get(`/viajes/${viajeId}/incidencias`)
export const createIncidencia     = (viajeId, data)         => api.post(`/viajes/${viajeId}/incidencias`, data)
