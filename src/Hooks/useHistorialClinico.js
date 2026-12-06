import { useCallback, useEffect, useState } from 'react'
import { obtenerMascota } from '../services/mascotaService'
import {
  listarConsultas,
  listarVacunas,
  registrarConsulta,
  registrarVacuna,
  eliminarConsulta,
  eliminarVacuna,
} from '../services/clinicaService'

export function useHistorialClinico(mascotaId) {
  const [mascota, setMascota] = useState(null)
  const [consultas, setConsultas] = useState([])
  const [vacunas, setVacunas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let activo = true
    setCargando(true)
    setError('')
    Promise.all([obtenerMascota(mascotaId), listarConsultas(mascotaId), listarVacunas(mascotaId)])
      .then(([m, c, v]) => {
        if (!activo) return
        setMascota(m)
        setConsultas(c)
        setVacunas(v)
        if (!m) setError('La mascota no existe.')
      })
      .catch((e) => {
        if (activo) setError(e.message)
      })
      .finally(() => {
        if (activo) setCargando(false)
      })
    return () => {
      activo = false
    }
  }, [mascotaId])

  const agregarConsulta = useCallback(async (datos) => {
    const creada = await registrarConsulta(mascotaId, datos)
    setConsultas(await listarConsultas(mascotaId))
    return creada
  }, [mascotaId])

  const agregarVacuna = useCallback(async (datos) => {
    const creada = await registrarVacuna(mascotaId, datos)
    setVacunas(await listarVacunas(mascotaId))
    return creada
  }, [mascotaId])

  const quitarConsulta = useCallback(async (id) => {
    await eliminarConsulta(mascotaId, id)
    setConsultas((actuales) => actuales.filter((c) => c.id !== id))
  }, [mascotaId])

  const quitarVacuna = useCallback(async (id) => {
    await eliminarVacuna(mascotaId, id)
    setVacunas((actuales) => actuales.filter((v) => v.id !== id))
  }, [mascotaId])

  return { mascota, consultas, vacunas, cargando, error, agregarConsulta, agregarVacuna, quitarConsulta, quitarVacuna }
}
