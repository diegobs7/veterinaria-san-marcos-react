import { describe, it, expect, vi, beforeEach } from 'vitest'

// Se simula la API: estas pruebas no necesitan el backend encendido
vi.mock('./api', () => ({
  api: { get: vi.fn(), post: vi.fn(), patch: vi.fn(), delete: vi.fn() },
}))

import { api } from './api'
import {
  listarCitas,
  obtenerCitaPorId,
  crearCita,
  cambiarEstadoCita,
  confirmarCita,
  cancelarCita,
  eliminarCita,
} from './citasService'

const CITA_BACKEND = {
  id: 7,
  codigo: 'SOL-0007',
  usuarioId: 5,
  cliente: 'Ana Pérez',
  correo: 'ana@duocuc.cl',
  servicioId: 1,
  servicio: 'Consulta general',
  mascota: 'Firulais',
  especie: 'Perro',
  fecha: '2026-12-01',
  hora: '10:00',
  estado: 'PENDIENTE',
  creadaEn: '2026-11-28T21:00:00',
}

const FORMULARIO = {
  servicioId: '1',
  mascotaId: 'm1',
  mascota: 'Firulais',
  especie: 'Perro',
  fecha: '2026-12-01',
  hora: '10:00',
}

function errorHttp(status, message) {
  return { response: { status, data: { message } } }
}

describe('citasService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('lista las citas con los nombres y estados que usan las páginas', async () => {
    api.get.mockResolvedValue({ data: [CITA_BACKEND] })

    const [cita] = await listarCitas()

    expect(api.get).toHaveBeenCalledWith('/citas')
    expect(cita).toMatchObject({
      id: '7',
      codigo: 'SOL-0007',
      nombreCliente: 'Ana Pérez',
      servicioId: '1',
      estado: 'Pendiente',
    })
  })

  it('obtiene una cita por id y devuelve null si no existe (404)', async () => {
    api.get.mockResolvedValueOnce({ data: CITA_BACKEND })
    expect((await obtenerCitaPorId('7')).mascota).toBe('Firulais')
    expect(api.get).toHaveBeenCalledWith('/citas/7')

    api.get.mockRejectedValueOnce(errorHttp(404, 'Cita no encontrada'))
    expect(await obtenerCitaPorId('99')).toBeNull()
  })

  it('crea una cita enviando solo lo que pide el backend', async () => {
    api.post.mockResolvedValue({ data: CITA_BACKEND })

    const cita = await crearCita(FORMULARIO)

    expect(api.post).toHaveBeenCalledWith('/citas', {
      servicioId: 1,
      mascota: 'Firulais',
      especie: 'Perro',
      fecha: '2026-12-01',
      hora: '10:00',
    })
    expect(cita.estado).toBe('Pendiente')
  })

  it('muestra el mensaje del backend si la mascota ya tiene una cita a esa hora (409)', async () => {
    api.post.mockRejectedValue(errorHttp(409, 'Tu mascota ya tiene una cita ese día a esa hora'))

    await expect(crearCita(FORMULARIO)).rejects.toThrow('Tu mascota ya tiene una cita ese día a esa hora')
  })

  it('confirma y cancela enviando el estado en mayúsculas', async () => {
    api.patch.mockResolvedValue({ data: { ...CITA_BACKEND, estado: 'CONFIRMADA' } })

    const confirmada = await confirmarCita('7')
    expect(api.patch).toHaveBeenCalledWith('/citas/7/estado', { estado: 'CONFIRMADA' })
    expect(confirmada.estado).toBe('Confirmada')

    await cancelarCita('7')
    expect(api.patch).toHaveBeenCalledWith('/citas/7/estado', { estado: 'CANCELADA' })
  })

  it('no confirma en un horario ocupado: muestra el 409 del backend', async () => {
    api.patch.mockRejectedValue(errorHttp(409, 'El horario ya está ocupado por otra cita confirmada'))

    await expect(cambiarEstadoCita('7', 'Confirmada')).rejects.toThrow(
      'El horario ya está ocupado por otra cita confirmada',
    )
  })

  it('elimina una cita', async () => {
    api.delete.mockResolvedValue({})

    await eliminarCita('7')

    expect(api.delete).toHaveBeenCalledWith('/citas/7')
  })
})
