import { describe, it, expect, vi, beforeEach } from 'vitest'

// Se simula la API: estas pruebas no necesitan el backend encendido
vi.mock('./api', () => ({
  api: { get: vi.fn(), post: vi.fn() },
}))

import { api } from './api'
import { registrarEvaluacion, listarEvaluaciones } from './evaluacionService'

const evaluacion = {
  calificacion: 5,
  comentario: 'Muy buena atención',
  correo: 'cliente@duocuc.cl',
}

describe('evaluacionService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('envía la evaluación a /evaluaciones y devuelve la que guardó el backend', async () => {
    const guardada = { id: 1, ...evaluacion, fecha: '2026-12-06T22:35:37' }
    api.post.mockResolvedValue({ data: guardada })

    const resultado = await registrarEvaluacion(evaluacion)

    expect(api.post).toHaveBeenCalledWith('/evaluaciones', evaluacion)
    expect(resultado).toEqual(guardada)
  })

  it('muestra el mensaje del backend cuando la calificación es inválida (400)', async () => {
    api.post.mockRejectedValue({
      response: { status: 400, data: { message: 'calificacion: La calificación máxima es 5' } },
    })

    await expect(registrarEvaluacion({ calificacion: 6 })).rejects.toThrow(
      'calificacion: La calificación máxima es 5',
    )
  })

  it('pide la lista de evaluaciones a /evaluaciones', async () => {
    api.get.mockResolvedValue({ data: [{ id: 2 }, { id: 1 }] })

    const lista = await listarEvaluaciones()

    expect(api.get).toHaveBeenCalledWith('/evaluaciones')
    expect(lista).toHaveLength(2)
  })

  it('avisa que no se pudo contactar la API cuando no hay respuesta', async () => {
    api.post.mockRejectedValue({ code: 'ERR_NETWORK' })

    await expect(registrarEvaluacion(evaluacion)).rejects.toThrow('No fue posible contactar la API')
  })
})
