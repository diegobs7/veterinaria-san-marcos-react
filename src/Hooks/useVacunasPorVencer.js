import { useEffect, useState } from 'react'
import { listarVacunasPorVencer } from '../services/clinicaService'

export function useVacunasPorVencer(dias = 30) {
  const [avisos, setAvisos] = useState([])

  useEffect(() => {
    let activo = true
    listarVacunasPorVencer(dias)
      .then((lista) => {
        if (activo) setAvisos(lista)
      })
      .catch(() => {
        if (activo) setAvisos([])
      })
    return () => {
      activo = false
    }
  }, [dias])

  return avisos
}
