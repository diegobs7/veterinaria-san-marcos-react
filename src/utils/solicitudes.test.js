import { describe, it, expect } from 'vitest'
import { formatearNumeroSolicitud, validarSolicitudCita } from './solicitudes'

describe('formatearNumeroSolicitud', () => {
  it('usa el código cuando existe', () => {
    expect(formatearNumeroSolicitud({ id: 4, codigo: 'SOL-0004' })).toBe('SOL-0004')
  })

  it('usa el id cuando no hay código', () => {
    expect(formatearNumeroSolicitud({ id: 4 })).toBe(4)
    expect(formatearNumeroSolicitud({ id: 4, codigo: null })).toBe(4)
  })
})

describe('validarSolicitudCita', () => {
  const ahora = new Date('2026-12-06T10:00:00')
  const servicios = [{ id: '1' }, { id: '2' }]
  const solicitud = { servicioId: '1', mascotaId: 3, fecha: '2026-12-07', hora: '10:00' }
  const citaExistente = { mascotaId: 3, fecha: '2026-12-07', hora: '10:00', estado: 'Pendiente' }

  const validar = (datos, citas = []) => validarSolicitudCita(datos, { servicios, citas, ahora })

  it('acepta una solicitud correcta', () => {
    expect(validar(solicitud)).toBe('')
  })

  it('avisa cuando no hay solicitud en curso', () => {
    expect(validar(null)).toBe('No hay una solicitud en curso.')
  })

  it('rechaza un servicio que ya no está en el catálogo', () => {
    expect(validar({ ...solicitud, servicioId: '99' })).toBe(
      'El servicio elegido ya no está disponible en el catálogo.',
    )
  })

  it('rechaza una fecha que ya pasó', () => {
    expect(validar({ ...solicitud, fecha: '2026-12-05' })).toBe(
      'La fecha y la hora elegidas ya pasaron. Elige otro horario.',
    )
  })

  it('rechaza una hora de hoy que ya pasó y acepta una que viene', () => {
    expect(validar({ ...solicitud, fecha: '2026-12-06', hora: '09:30' })).toBe(
      'La fecha y la hora elegidas ya pasaron. Elige otro horario.',
    )
    expect(validar({ ...solicitud, fecha: '2026-12-06', hora: '10:30' })).toBe('')
  })

  it('rechaza la misma mascota el mismo día a la misma hora', () => {
    expect(validar(solicitud, [citaExistente])).toBe('Tu mascota ya tiene una cita ese día a esa hora.')
  })

  it('no cuenta como repetida una cita cancelada', () => {
    expect(validar(solicitud, [{ ...citaExistente, estado: 'Cancelada' }])).toBe('')
  })

  it('acepta otra mascota a la misma hora', () => {
    expect(validar(solicitud, [{ ...citaExistente, mascotaId: 8 }])).toBe('')
  })
})
