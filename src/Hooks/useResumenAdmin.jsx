import { useEffect, useState } from 'react'
import { listarUsuarios } from '../services/usuarioService'
import { listarCitas } from '../services/citasService'
import { useCatalogo } from './useCatalogo'

export function useResumenAdmin() {
  const { servicios, categorias, cargando, error } = useCatalogo()

  const totalCatalogo = (lista) => {
    if (cargando) return 'Cargando...'
    if (error) return 'No disponible'
    return lista.length
  }
  const [totalUsuarios, setTotalUsuarios] = useState('Cargando...')

  useEffect(() => {
    listarUsuarios()
      .then((lista) => setTotalUsuarios(lista.length))
      .catch(() => setTotalUsuarios('No disponible'))
  }, [])
  // Citas desde el backend: mientras cargan se muestra "Cargando..."
  const [solicitudes, setSolicitudes] = useState({ total: 'Cargando...', pendientes: 'Cargando...' })

  useEffect(() => {
    listarCitas()
      .then((lista) =>
        setSolicitudes({
          total: lista.length,
          pendientes: lista.filter((c) => c.estado === 'Pendiente').length,
        }),
      )
      .catch(() => setSolicitudes({ total: 'No disponible', pendientes: 'No disponible' }))
  }, [])

  return {
    solicitudes,
    catalogo: {
      total: totalCatalogo(servicios),
      categorias: totalCatalogo(categorias),
    },
    usuarios: { total: totalUsuarios },
  }
}