import { describe, it, expect } from 'vitest'
import { demandaPorServicio } from './demandaServicios'

const servicios = [
    { id: '1', categoria: 'Consultas' },
    { id: '2', categoria: 'Vacunación' },
]

const porServicio = [
    { servicioId: '2', servicio: 'Vacuna triple', total: 5 },
    { servicioId: '1', servicio: 'Consulta general', total: 3 },
    { servicioId: '9', servicio: 'Servicio retirado', total: 1 },
]

describe('demandaPorServicio', () => {
    it('agrega la categoría del catálogo y conserva el orden', () => {
    const filas = demandaPorServicio(porServicio, servicios)

    expect(filas.map((f) => f.categoria)).toEqual(['Vacunación', 'Consultas', 'Sin categoría'])
    expect(filas[0]).toMatchObject({ servicio: 'Vacuna triple', total: 5 })
    })

    it('limita la cantidad de filas', () => {
        expect(demandaPorServicio(porServicio, servicios, 2)).toHaveLength(2)
    })

    it('devuelve una lista vacía si no hubo citas', () => {
        expect(demandaPorServicio([], servicios)).toEqual([])
    })
})