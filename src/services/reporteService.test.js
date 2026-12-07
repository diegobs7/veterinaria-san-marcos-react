import { describe, it, expect, vi, beforeEach } from 'vitest'

// Se simula la API: estas pruebas no necesitan el backend encendido
vi.mock('./api', () => ({
    api: { get: vi.fn() },
}))

import { api } from './api'
import { obtenerReporteAtenciones, obtenerPacientesNuevos, obtenerCriticos } from './reporteService'

const RESPUESTA = {
    desde: '2026-11-01',
    hasta: '2026-12-31',
    total: 2,
    porEstado: [
        { estado: 'PENDIENTE', total: 1 },
        { estado: 'CONFIRMADA', total: 1 },
        { estado: 'CANCELADA', total: 0 },
        { estado: 'COMPLETADA', total: 0 },
    ],
    porServicio: [{ servicioId: 5, servicio: 'Segunda opinión médica', total: 2 }],
    }

    describe('reporteService', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('pide el reporte con las fechas como parámetros y lo traduce', async () => {
        api.get.mockResolvedValue({ data: RESPUESTA })

        const reporte = await obtenerReporteAtenciones('2026-11-01', '2026-12-31')

        expect(api.get).toHaveBeenCalledWith('/reportes/atenciones', {
        params: { desde: '2026-11-01', hasta: '2026-12-31' },
        })
        expect(reporte.total).toBe(2)
        expect(reporte.porEstado.pendientes).toBe(1)
        expect(reporte.porServicio[0].servicioId).toBe('5')
    })

    it('muestra el mensaje del backend cuando el período es inválido (400)', async () => {
        api.get.mockRejectedValue({
        response: { status: 400, data: { message: "La fecha 'desde' no puede ser posterior a 'hasta'" } },
        })

        await expect(obtenerReporteAtenciones('2026-12-31', '2026-11-01')).rejects.toThrow(
        "La fecha 'desde' no puede ser posterior a 'hasta'",
        )
    })

    it('avisa que no se pudo contactar la API cuando no hay respuesta', async () => {
        api.get.mockRejectedValue({ code: 'ERR_NETWORK' })

        await expect(obtenerReporteAtenciones('2026-11-01', '2026-12-31')).rejects.toThrow(
        'No fue posible contactar la API',
        )
    })
})


describe('obtenerPacientesNuevos', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('pide los pacientes nuevos con las fechas como parámetros', async () => {
        api.get.mockResolvedValue({
        data: { desde: '2026-12-01', hasta: '2026-12-31', total: 1, porEspecie: [{ especie: 'perro', total: 1 }] },
        })

        const resultado = await obtenerPacientesNuevos('2026-12-01', '2026-12-31')

        expect(api.get).toHaveBeenCalledWith('/reportes/pacientes-nuevos', {
        params: { desde: '2026-12-01', hasta: '2026-12-31' },
        })
        expect(resultado.total).toBe(1)
        expect(resultado.porEspecie[0].especie).toBe('perro')
    })

    it('muestra el mensaje del backend cuando el período es inválido (400)', async () => {
        api.get.mockRejectedValue({
        response: { status: 400, data: { message: "La fecha 'desde' no puede ser posterior a 'hasta'" } },
        })

        await expect(obtenerPacientesNuevos('2026-12-31', '2026-12-01')).rejects.toThrow(
        "La fecha 'desde' no puede ser posterior a 'hasta'",
        )
    })
})

describe('obtenerCriticos', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('pide los ítems críticos sin parámetros y los traduce', async () => {
        api.get.mockResolvedValue({
            data: {
                desde: '2026-12-07',
                hasta: '2026-12-13',
                bloquesTotales: 105,
                bloquesOcupados: 5,
                bloquesLibres: 100,
                umbralLibresPct: 30,
                disponibilidadReducida: false,
                porDia: [{ fecha: '2026-12-07', libres: 15 }],
                servicios: [{ servicioId: 2, servicio: 'Consulta urgencia', citasActivas: 1 }],
            },
        })

        const resultado = await obtenerCriticos()

        expect(api.get).toHaveBeenCalledWith('/reportes/criticos')
        expect(resultado.disponibilidadReducida).toBe(false)
        expect(resultado.servicios[0].servicioId).toBe('2')
    })

    it('avisa que no se pudo contactar la API cuando no hay respuesta', async () => {
        api.get.mockRejectedValue({ code: 'ERR_NETWORK' })

        await expect(obtenerCriticos()).rejects.toThrow('No fue posible contactar la API')
    })
})