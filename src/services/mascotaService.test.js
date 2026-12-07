import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('./api', () => ({
  api: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}))

import { api } from './api'
import { listarMascotas, obtenerMascota, registrarMascota, registrarMascotaDeDueno } from './mascotaService'

const LUNA = {
  id: 7, duenoId: 3, nombre: 'Luna', especie: 'Gato', raza: null,
  sexo: 'Hembra', fechaNacimiento: null, esterilizada: false, comentario: null,
}

const FORMULARIO = {
  nombre: ' Luna ', especie: 'gato', raza: '', sexo: 'hembra',
  fechaNacimiento: '', esterilizada: 'no', comentario: '',
}

function errorHttp(status, message) {
  return { response: { status, data: { message } } }
}

describe('mascotaService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('listarMascotas', () => {
    it('pide GET /mascotas y traduce cada mascota a lo que usa la página', async () => {
      api.get.mockResolvedValue({ data: [LUNA] })

      const lista = await listarMascotas()

      expect(api.get).toHaveBeenCalledWith('/mascotas')
      expect(lista).toEqual([{
        id: '7', duenoId: '3', nombre: 'Luna', especie: 'gato', raza: '',
        sexo: 'hembra', fechaNacimiento: '', esterilizada: 'no', comentario: '',
        duenoNombre: '', duenoCorreo: '', duenoTelefono: '',
      }])
    })

    it('incluye los datos de contacto del dueño que envía el backend', async () => {
      api.get.mockResolvedValue({
        data: [{ ...LUNA, duenoNombre: 'Ana Pérez', duenoCorreo: 'ana@gmail.com', duenoTelefono: '+56911112222' }],
      })

      const [luna] = await listarMascotas()

      expect(luna).toMatchObject({
        duenoNombre: 'Ana Pérez', duenoCorreo: 'ana@gmail.com', duenoTelefono: '+56911112222',
      })
    })

    it('si no hay mascotas devuelve una lista vacía', async () => {
      api.get.mockResolvedValue({ data: [] })
      expect(await listarMascotas()).toEqual([])
    })

    it('si la API falla, lanza un Error con el mensaje del backend', async () => {
      api.get.mockRejectedValue(errorHttp(403, 'Rol insuficiente'))
      await expect(listarMascotas()).rejects.toThrow('Rol insuficiente')
    })
  })

  describe('registrarMascota', () => {
    it('hace POST /mascotas con el cuerpo que espera el backend y sin dueño', async () => {
      api.post.mockResolvedValue({ data: LUNA })

      const creada = await registrarMascota(FORMULARIO)

      expect(api.post).toHaveBeenCalledWith(
        '/mascotas',
        {
          nombre: 'Luna', especie: 'Gato', raza: null, sexo: 'Hembra',
          fechaNacimiento: null, esterilizada: false, comentario: null,
        },
        undefined,
      )
      expect(api.post.mock.calls[0][1]).not.toHaveProperty('duenoId')
      expect(creada.id).toBe('7')
    })

    it('traduce esterilizada "si" a true y conserva fecha y comentario', async () => {
      api.post.mockResolvedValue({ data: LUNA })

      await registrarMascota({
        ...FORMULARIO, esterilizada: 'si', fechaNacimiento: '2022-05-10', comentario: ' Tímida ', raza: ' Siamés ',
      })

      expect(api.post.mock.calls[0][1]).toMatchObject({
        esterilizada: true, fechaNacimiento: '2022-05-10', comentario: 'Tímida', raza: 'Siamés',
      })
    })

    it('con token (registro, aún sin sesión) lo envía en la cabecera Authorization', async () => {
      api.post.mockResolvedValue({ data: LUNA })

      await registrarMascota(FORMULARIO, 'abc.def.ghi')

      expect(api.post.mock.calls[0][2]).toEqual({ headers: { Authorization: 'Bearer abc.def.ghi' } })
    })

    it('409 cuando ya tiene una mascota con ese nombre: muestra el mensaje del backend', async () => {
      api.post.mockRejectedValue(errorHttp(409, 'Ya registraste una mascota con ese nombre'))
      await expect(registrarMascota(FORMULARIO)).rejects.toThrow('Ya registraste una mascota con ese nombre')
    })

    it('400 por un dato inválido: muestra el mensaje del backend', async () => {
      api.post.mockRejectedValue(errorHttp(400, 'La fecha de nacimiento debe ser anterior a hoy'))
      await expect(registrarMascota(FORMULARIO)).rejects.toThrow('La fecha de nacimiento debe ser anterior a hoy')
    })
  })

  describe('registrarMascotaDeDueno', () => {
    it('hace POST /mascotas/dueno/{id} con el cuerpo del backend y sin token propio', async () => {
      api.post.mockResolvedValue({ data: LUNA })

      const creada = await registrarMascotaDeDueno('23', FORMULARIO)

      expect(api.post).toHaveBeenCalledWith('/mascotas/dueno/23', {
        nombre: 'Luna', especie: 'Gato', raza: null, sexo: 'Hembra',
        fechaNacimiento: null, esterilizada: false, comentario: null,
      })
      expect(creada).toMatchObject({ id: '7', duenoId: '3', nombre: 'Luna' })
    })

    it('409 si ese dueño ya tiene una mascota con ese nombre: muestra el mensaje del backend', async () => {
      api.post.mockRejectedValue(errorHttp(409, 'Este dueño ya tiene una mascota con ese nombre'))
      await expect(registrarMascotaDeDueno('23', FORMULARIO)).rejects.toThrow('Este dueño ya tiene una mascota con ese nombre')
    })

    it('404 si el dueño no existe: muestra el mensaje del backend', async () => {
      api.post.mockRejectedValue(errorHttp(404, 'Dueño no encontrado'))
      await expect(registrarMascotaDeDueno('99', FORMULARIO)).rejects.toThrow('Dueño no encontrado')
    })
  })

  describe('obtenerMascota', () => {
    it('pide GET /mascotas/{id} y traduce la mascota', async () => {
      api.get.mockResolvedValue({ data: LUNA })

      const mascota = await obtenerMascota('7')

      expect(api.get).toHaveBeenCalledWith('/mascotas/7')
      expect(mascota).toMatchObject({ id: '7', nombre: 'Luna', especie: 'gato' })
    })

    it('devuelve null si la mascota no existe', async () => {
      api.get.mockRejectedValue(errorHttp(404, 'Mascota no encontrada'))

      expect(await obtenerMascota('99')).toBeNull()
    })

    it('muestra el 403 si la mascota es de otro dueño', async () => {
      api.get.mockRejectedValue(errorHttp(403, 'No tienes permiso para ver esta mascota'))

      await expect(obtenerMascota('7')).rejects.toThrow('No tienes permiso para ver esta mascota')
    })
  })
})
