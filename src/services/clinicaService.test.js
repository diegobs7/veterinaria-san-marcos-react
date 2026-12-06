import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('./api', () => ({
  api: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}))

import { api } from './api'
import {
  listarConsultas,
  registrarConsulta,
  eliminarConsulta,
  listarVacunas,
  registrarVacuna,
  eliminarVacuna,
  listarVacunasPorVencer,
} from './clinicaService'

function errorHttp(status, message) {
  return { response: { status, data: { message } } }
}

describe('clinicaService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('consultas', () => {
    it('lista el historial y traduce null a texto vacío', async () => {
      api.get.mockResolvedValue({
        data: [{
          id: 4, mascotaId: 7, fecha: '2026-12-01', motivo: 'Control',
          diagnostico: null, tratamiento: null, medicamentos: null,
          proximoControl: null, registradaPor: 'Rita',
        }],
      })

      const lista = await listarConsultas('7')

      expect(api.get).toHaveBeenCalledWith('/mascotas/7/consultas')
      expect(lista).toEqual([{
        id: '4', mascotaId: '7', fecha: '2026-12-01', motivo: 'Control',
        diagnostico: '', tratamiento: '', medicamentos: '',
        proximoControl: '', registradaPor: 'Rita',
      }])
    })

    it('registra limpiando espacios y mandando null en lo opcional vacío', async () => {
      api.post.mockResolvedValue({
        data: { id: 5, mascotaId: 7, fecha: '2026-12-01', motivo: 'Control', registradaPor: 'Rita' },
      })

      const creada = await registrarConsulta('7', {
        fecha: '2026-12-01', motivo: '  Control  ', diagnostico: ' Sano ',
        tratamiento: '', medicamentos: '  ', proximoControl: '',
      })

      expect(api.post).toHaveBeenCalledWith('/mascotas/7/consultas', {
        fecha: '2026-12-01', motivo: 'Control', diagnostico: 'Sano',
        tratamiento: null, medicamentos: null, proximoControl: null,
      })
      expect(creada.id).toBe('5')
    })

    it('muestra el mensaje del backend si la consulta es rechazada', async () => {
      api.post.mockRejectedValue(errorHttp(403, 'Solo el personal puede registrar consultas'))

      await expect(registrarConsulta('7', { fecha: '2026-12-01', motivo: 'x' }))
        .rejects.toThrow('Solo el personal puede registrar consultas')
    })

    it('elimina con DELETE a la consulta de la mascota', async () => {
      api.delete.mockResolvedValue({})

      await eliminarConsulta('7', '4')

      expect(api.delete).toHaveBeenCalledWith('/mascotas/7/consultas/4')
    })
  })

  describe('vacunas', () => {
    it('lista el historial de vacunas', async () => {
      api.get.mockResolvedValue({
        data: [{
          id: 9, mascotaId: 7, nombre: 'Antirrábica', fechaAplicacion: '2026-01-10',
          fechaVencimiento: '2027-01-10', observacion: null, registradaPor: 'Rita',
        }],
      })

      const lista = await listarVacunas('7')

      expect(api.get).toHaveBeenCalledWith('/mascotas/7/vacunas')
      expect(lista[0]).toMatchObject({ id: '9', nombre: 'Antirrábica', observacion: '' })
    })

    it('registra la vacuna con la observación vacía como null', async () => {
      api.post.mockResolvedValue({
        data: { id: 9, mascotaId: 7, nombre: 'Antirrábica', fechaAplicacion: '2026-01-10', fechaVencimiento: '2027-01-10' },
      })

      await registrarVacuna('7', {
        nombre: ' Antirrábica ', fechaAplicacion: '2026-01-10',
        fechaVencimiento: '2027-01-10', observacion: '',
      })

      expect(api.post).toHaveBeenCalledWith('/mascotas/7/vacunas', {
        nombre: 'Antirrábica', fechaAplicacion: '2026-01-10',
        fechaVencimiento: '2027-01-10', observacion: null,
      })
    })

    it('elimina con DELETE a la vacuna de la mascota', async () => {
      api.delete.mockResolvedValue({})

      await eliminarVacuna('7', '9')

      expect(api.delete).toHaveBeenCalledWith('/mascotas/7/vacunas/9')
    })

    it('muestra el 404 del backend si la mascota no existe', async () => {
      api.get.mockRejectedValue(errorHttp(404, 'Mascota no encontrada'))

      await expect(listarVacunas('99')).rejects.toThrow('Mascota no encontrada')
    })
  })

  describe('listarVacunasPorVencer', () => {
    it('pide 30 días por defecto y traduce los avisos', async () => {
      api.get.mockResolvedValue({
        data: [{
          id: 9, mascotaId: 7, mascotaNombre: 'Rocky', duenoId: 3, duenoNombre: 'Ana',
          nombre: 'Antirrábica', fechaVencimiento: '2026-12-20', diasRestantes: 14,
        }],
      })

      const avisos = await listarVacunasPorVencer()

      expect(api.get).toHaveBeenCalledWith('/mascotas/vacunas-por-vencer', { params: { dias: 30 } })
      expect(avisos).toEqual([{
        id: '9', mascotaId: '7', mascotaNombre: 'Rocky', duenoNombre: 'Ana',
        nombre: 'Antirrábica', fechaVencimiento: '2026-12-20', diasRestantes: 14,
      }])
    })

    it('manda el rango de días pedido', async () => {
      api.get.mockResolvedValue({ data: [] })

      await listarVacunasPorVencer(7)

      expect(api.get).toHaveBeenCalledWith('/mascotas/vacunas-por-vencer', { params: { dias: 7 } })
    })

    it('muestra el 400 del backend si el rango es inválido', async () => {
      api.get.mockRejectedValue(errorHttp(400, 'El rango de días debe estar entre 1 y 365'))

      await expect(listarVacunasPorVencer(0)).rejects.toThrow('El rango de días debe estar entre 1 y 365')
    })
  })
})
