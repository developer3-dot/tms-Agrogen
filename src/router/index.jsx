import { createBrowserRouter } from 'react-router-dom'
import Layout from '../components/layout/Layout'
import PrivateRoute from '../components/layout/PrivateRoute'

import Login           from '../pages/Login'
import Dashboard       from '../pages/Dashboard'

import Ordenes         from '../pages/operacion/Ordenes'
import DetalleOrden    from '../pages/operacion/DetalleOrden'
import Viajes          from '../pages/operacion/Viajes'
import DetalleViaje    from '../pages/operacion/DetalleViaje'

import Operadores      from '../pages/flota/Operadores'
import DetalleOperador from '../pages/flota/DetalleOperador'
import Unidades        from '../pages/flota/Unidades'
import DetalleUnidad   from '../pages/flota/DetalleUnidad'
import Expedientes     from '../pages/flota/Expedientes'

import Clientes        from '../pages/clientes/Clientes'
import DetalleCliente  from '../pages/clientes/DetalleCliente'
import Ubicaciones     from '../pages/clientes/Ubicaciones'
import Tarifas         from '../pages/clientes/Tarifas'

import Monitoreo       from '../pages/monitoreo/Monitoreo'

import Liquidaciones   from '../pages/finanzas/Liquidaciones'
import EsquemasPago    from '../pages/finanzas/EsquemasPago'

import Mantenimiento   from '../pages/mantenimiento/Mantenimiento'

import Roles           from '../pages/configuracion/Roles'
import Usuarios        from '../pages/configuracion/Usuarios'

import VistaOperador   from '../pages/operador/VistaOperador'

// Nuevos módulos Agrogen
import Coordinador           from '../pages/coordinador/Coordinador'
import CoordinadorConductores from '../pages/conductores/CoordinadorConductores'
import RecursosHumanos       from '../pages/rrhh/RecursosHumanos'
import GerenciaOperaciones   from '../pages/gerencia/GerenciaOperaciones'
import GestionComercial      from '../pages/comercial/GestionComercial'
import Administracion        from '../pages/administracion/Administracion'

const router = createBrowserRouter([
  { path: '/login', element: <Login /> },

  // App principal — con Layout
  {
    element: <PrivateRoute />,
    children: [
      {
        element: <Layout />,
        children: [
          { path: '/', element: <Dashboard /> },

          // Vista Operador — integrada en el layout
          { path: '/operador',           element: <VistaOperador /> },
          { path: '/operador/viaje/:id', element: <VistaOperador /> },

          // Módulos Agrogen
          { path: '/coordinador',    element: <Coordinador /> },
          { path: '/conductores',    element: <CoordinadorConductores /> },
          { path: '/rrhh',           element: <RecursosHumanos /> },
          { path: '/gerencia',       element: <GerenciaOperaciones /> },
          { path: '/comercial',      element: <GestionComercial /> },
          { path: '/administracion', element: <Administracion /> },

          // Operación
          { path: '/operacion/ordenes',       element: <Ordenes /> },
          { path: '/operacion/ordenes/:id',   element: <DetalleOrden /> },
          { path: '/operacion/viajes',        element: <Viajes /> },
          { path: '/operacion/viajes/:id',    element: <DetalleViaje /> },

          // Flota
          { path: '/flota/operadores',        element: <Operadores /> },
          { path: '/flota/operadores/:id',    element: <DetalleOperador /> },
          { path: '/flota/unidades',          element: <Unidades /> },
          { path: '/flota/unidades/:id',      element: <DetalleUnidad /> },
          { path: '/flota/expedientes',       element: <Expedientes /> },

          // Clientes
          { path: '/clientes',                element: <Clientes /> },
          { path: '/clientes/tarifas',        element: <Tarifas /> },
          { path: '/clientes/:id',            element: <DetalleCliente /> },
          { path: '/clientes/:id/ubicaciones',element: <Ubicaciones /> },

          // Monitoreo
          { path: '/monitoreo',               element: <Monitoreo /> },

          // Finanzas
          { path: '/finanzas/liquidaciones',  element: <Liquidaciones /> },
          { path: '/finanzas/esquemas-pago',  element: <EsquemasPago /> },

          // Mantenimiento
          { path: '/mantenimiento',           element: <Mantenimiento /> },

          // Configuración
          { path: '/configuracion/roles',     element: <Roles /> },
          { path: '/configuracion/usuarios',  element: <Usuarios /> },
        ],
      },
    ],
  },
])

export default router
