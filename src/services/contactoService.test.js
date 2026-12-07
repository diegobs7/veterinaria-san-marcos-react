import { describe, it, expect, vi, beforeEach } from 'vitest'

// Se simula la API: estas pruebas no necesitan el backend encendido
vi.mock('./api', () => ({
  api: { get: vi.fn(), post: vi.fn() },
}))

import { api } from './api'
import { registrarMensajeContacto, listarMensajesContacto } from './contactoService'

const mensaje = {
  nombre: 'Ana Pérez',
  correo: 'ana@gmail.com',
  mensaje: '¿Atienden conejos los domingos?',
}

describe('contactoService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('envía el mensaje a /contacto y devuelve el que guardó el backend', async () => {
    const guardado = { id: 1, ...mensaje, fecha: '2026-12-06T22:35:36' }
    api.post.mockResolvedValue({ data: guardado })

    const resultado = await registrarMensajeContacto(mensaje)

    expect(api.post).toHaveBeenCalledWith('/contacto', mensaje)
    expect(resultado).toEqual(guardado)
  })

  it('muestra el mensaje del backend cuando los datos son inválidos (400)', async () => {
    api.post.mockRejectedValue({
      response: { status: 400, data: { message: 'correo: Ingresa un correo válido' } },
    })

    await expect(registrarMensajeContacto(mensaje)).rejects.toThrow('correo: Ingresa un correo válido')
  })

  it('pide la lista de mensajes a /contacto', async () => {
    api.get.mockResolvedValue({ data: [{ id: 2 }, { id: 1 }] })

    const lista = await listarMensajesContacto()

    expect(api.get).toHaveBeenCalledWith('/contacto')
    expect(lista).toHaveLength(2)
  })

  it('avisa que no se pudo contactar la API cuando no hay respuesta', async () => {
    api.post.mockRejectedValue({ code: 'ERR_NETWORK' })

    await expect(registrarMensajeContacto(mensaje)).rejects.toThrow('No fue posible contactar la API')
  })
})
