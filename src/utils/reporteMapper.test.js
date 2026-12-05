import { describe, it, expect } from 'vitest'
import { aReporteAtenciones, aPacientesNuevos } from './reporteMapper'

const RESPUESTA = {
    desde: '2026-11-01',
    hasta: '2026-12-31',
    total: 3,
    porEstado: [
        { estado: 'PENDIENTE', total: 1 },
        { estado: 'CONFIRMADA', total: 1 },
        { estado: 'CANCELADA', total: 1 },
        { estado: 'COMPLETADA', total: 0 },
    ],
    porServicio: [{ servicioId: 5, servicio: 'Segunda opinión médica', total: 3 }],
    }

    describe('reporteMapper', () => {
    it('traduce la lista por estado a un valor por cada tarjeta', () => {
        const reporte = aReporteAtenciones(RESPUESTA)

        expect(reporte.total).toBe(3)
        expect(reporte.porEstado).toEqual({ pendientes: 1, confirmadas: 1, canceladas: 1, completadas: 0 })
        expect(reporte.desde).toBe('2026-11-01')
        expect(reporte.hasta).toBe('2026-12-31')
    })

    it('deja el id del servicio como texto', () => {
        const reporte = aReporteAtenciones(RESPUESTA)

        expect(reporte.porServicio).toEqual([
        { servicioId: '5', servicio: 'Segunda opinión médica', total: 3 },
        ])
    })

    it('ignora un estado que no conoce y deja los demás en 0', () => {
        const reporte = aReporteAtenciones({
        ...RESPUESTA,
        total: 0,
        porEstado: [{ estado: 'OTRO', total: 9 }],
        porServicio: [],
        })

        expect(reporte.porEstado).toEqual({ pendientes: 0, confirmadas: 0, canceladas: 0, completadas: 0 })
        expect(reporte.porServicio).toEqual([])
    })
})


describe('aPacientesNuevos', () => {
    it('conserva el total y el desglose por especie', () => {
        const resultado = aPacientesNuevos({
        desde: '2026-12-01',
        hasta: '2026-12-31',
        total: 3,
        porEspecie: [
            { especie: 'perro', total: 2 },
            { especie: 'gato', total: 1 },
        ],
        })

        expect(resultado).toEqual({
        desde: '2026-12-01',
        hasta: '2026-12-31',
        total: 3,
        porEspecie: [
            { especie: 'perro', total: 2 },
            { especie: 'gato', total: 1 },
        ],
        })
    })

    it('devuelve una lista vacía cuando no hay mascotas nuevas', () => {
        const resultado = aPacientesNuevos({ desde: '2027-01-01', hasta: '2027-01-31', total: 0, porEspecie: [] })

        expect(resultado.total).toBe(0)
        expect(resultado.porEspecie).toEqual([])
    })
})
