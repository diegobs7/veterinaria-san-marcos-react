import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('./api', () => ({
  api: { get: vi.fn(), post: vi.fn(), patch: vi.fn(), delete: vi.fn() },
}))

import { api } from './api'
import {
  listarCitas,
  obtenerDisponibilidad,
  obtenerCitaPorId,
  obtenerComprobanteCita,
  crearCita,
  cambiarEstadoCita,
  reagendarCita,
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
  mascotaId: 11,
  mascota: 'Firulais',
  especie: 'Perro',
  fecha: '2026-12-10',
  hora: '10:00',
  estado: 'PENDIENTE',
  creadaEn: '2026-12-04T10:00:00',
}

const FORMULARIO = {
  servicioId: '1',
  mascotaId: 11,
  mascota: 'Firulais',
  especie: 'Perro',
  fecha: '2026-12-10',
  hora: '10:00',
}

function errorHttp(status, message) {
  return { response: { status, data: { message } } }
}

describe('citasService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('lista las citas y soporta filtro opcional por usuarioId', async () => {
    api.get.mockResolvedValue({ data: [CITA_BACKEND] })

    const [cita] = await listarCitas()
    expect(api.get).toHaveBeenCalledWith('/citas', undefined)
    expect(cita).toMatchObject({
      id: '7',
      codigo: 'SOL-0007',
      nombreCliente: 'Ana Pérez',
      servicioId: '1',
      mascotaId: '11',
      estado: 'Pendiente',
    })

    await listarCitas({ usuarioId: 5 })
    expect(api.get).toHaveBeenCalledWith('/citas', { params: { usuarioId: 5 } })
  })

  it('consulta disponibilidad por fecha', async () => {
    const disp = {
      fecha: '2026-12-10',
      bloques: ['09:00', '10:00'],
      ocupados: ['10:00'],
      disponibles: ['09:00'],
    }
    api.get.mockResolvedValue({ data: disp })

    const res = await obtenerDisponibilidad('2026-12-10')
    expect(api.get).toHaveBeenCalledWith('/citas/disponibilidad', { params: { fecha: '2026-12-10' } })
    expect(res.disponibles).toEqual(['09:00'])
  })

  it('obtiene una cita por id, su comprobante y devuelve null ante 404', async () => {
    api.get.mockResolvedValueOnce({ data: CITA_BACKEND })
    expect((await obtenerCitaPorId('7')).mascota).toBe('Firulais')

    api.get.mockResolvedValueOnce({ data: { codigo: 'SOL-0007', dueno: 'Ana Pérez' } })
    expect((await obtenerComprobanteCita('7')).codigo).toBe('SOL-0007')

    api.get.mockRejectedValueOnce(errorHttp(404, 'Cita no encontrada'))
    expect(await obtenerCitaPorId('99')).toBeNull()
  })

  it('crea una cita enviando mascotaId numérico', async () => {
    api.post.mockResolvedValue({ data: CITA_BACKEND })

    const cita = await crearCita(FORMULARIO)

    expect(api.post).toHaveBeenCalledWith('/citas', {
      servicioId: 1,
      mascotaId: 11,
      fecha: '2026-12-10',
      hora: '10:00',
    })
    expect(cita.estado).toBe('Pendiente')
  })

  it('muestra el mensaje del backend si la mascota ya tiene una cita a esa hora (409)', async () => {
    api.post.mockRejectedValue(errorHttp(409, 'Tu mascota ya tiene una cita ese día a esa hora'))

    await expect(crearCita(FORMULARIO)).rejects.toThrow('Tu mascota ya tiene una cita ese día a esa hora')
  })

  it('reagenda una cita enviando fecha y hora a PATCH /citas/{id}/reagendar', async () => {
    api.patch.mockResolvedValue({ data: { ...CITA_BACKEND, fecha: '2026-12-12', hora: '11:30' } })

    const reagendada = await reagendarCita('7', { fecha: '2026-12-12', hora: '11:30' })

    expect(api.patch).toHaveBeenCalledWith('/citas/7/reagendar', {
      fecha: '2026-12-12',
      hora: '11:30',
    })
    expect(reagendada.fecha).toBe('2026-12-12')
    expect(reagendada.hora).toBe('11:30')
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