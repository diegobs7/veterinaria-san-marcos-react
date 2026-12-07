import { describe, it, expect } from 'vitest'
import { aReporteAtenciones, aPacientesNuevos, aCriticos } from './reporteMapper'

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

describe('aCriticos', () => {
    const RESPUESTA_CRITICOS = {
        desde: '2026-12-07',
        hasta: '2026-12-13',
        bloquesTotales: 100,
        bloquesOcupados: 75,
        bloquesLibres: 25,
        umbralLibresPct: 30,
        disponibilidadReducida: true,
        porDia: [{ fecha: '2026-12-07', libres: 3 }],
        servicios: [{ servicioId: 3, servicio: 'Consulta urgencia', citasActivas: 4 }],
    }

    it('conserva los bloques, el umbral, el aviso y el desglose por día', () => {
        const resultado = aCriticos(RESPUESTA_CRITICOS)

        expect(resultado.bloquesTotales).toBe(100)
        expect(resultado.bloquesOcupados).toBe(75)
        expect(resultado.bloquesLibres).toBe(25)
        expect(resultado.umbralLibresPct).toBe(30)
        expect(resultado.disponibilidadReducida).toBe(true)
        expect(resultado.porDia).toEqual([{ fecha: '2026-12-07', libres: 3 }])
    })

    it('calcula el porcentaje de bloques libres', () => {
        expect(aCriticos(RESPUESTA_CRITICOS).porcentajeLibres).toBe(25)
    })

    it('deja el id del servicio como texto', () => {
        expect(aCriticos(RESPUESTA_CRITICOS).servicios).toEqual([
            { servicioId: '3', servicio: 'Consulta urgencia', citasActivas: 4 },
        ])
    })

    it('con cero bloques el porcentaje libre es 0 y no se divide por cero', () => {
        const resultado = aCriticos({ ...RESPUESTA_CRITICOS, bloquesTotales: 0, bloquesOcupados: 0, bloquesLibres: 0 })

        expect(resultado.porcentajeLibres).toBe(0)
    })
})