import { describe, it, expect } from 'vitest'
import { itemsCriticos } from './itemsCriticos'

const servicios = [
    { id: '1', titulo: 'Consulta', duracion: '30 min' },
    { id: '2', titulo: 'Cirugía', duracion: '2 h' },
    { id: '3', titulo: 'Baño', duracion: '45 min' },
    { id: '4', titulo: 'Vacuna', duracion: '15 min' },
]

const porServicio = [
    { servicioId: '1', servicio: 'Consulta', total: 8 },
    { servicioId: '2', servicio: 'Cirugía', total: 2 },
    { servicioId: '3', servicio: 'Baño', total: 1 },
]

describe('itemsCriticos', () => {
    it('incluye los servicios largos y los que no tuvieron citas', () => {
        const ids = itemsCriticos(servicios, porServicio).map((s) => s.id)

        expect(ids).toEqual(['2', '4'])
    })

    it('agrega la cantidad de citas del período', () => {
        const [cirugia, vacuna] = itemsCriticos(servicios, porServicio)

        expect(cirugia.solicitudes).toBe(2)
        expect(vacuna.solicitudes).toBe(0)
    })

    it('trata 60 min como crítico', () => {
        const lista = [{ id: '5', titulo: 'Control', duracion: '60 min' }]

        expect(itemsCriticos(lista, [{ servicioId: '5', servicio: 'Control', total: 4 }])).toHaveLength(1)
    })

    it('con un período sin citas, todos los servicios son críticos', () => {
        expect(itemsCriticos(servicios, [])).toHaveLength(4)
    })

    it('limita la cantidad de filas', () => {
        expect(itemsCriticos(servicios, [], 2)).toHaveLength(2)
    })
})