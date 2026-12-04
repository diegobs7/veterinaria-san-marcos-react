import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor, act } from '@testing-library/react'
import { useReporteAtenciones } from './useReporteAtenciones'
import { obtenerReporteAtenciones } from '../services/reporteService'

vi.mock('../services/reporteService')

const reporte = {
    desde: '2026-01-01',
    hasta: '2026-12-31',
    total: 3,
    porEstado: { pendientes: 1, confirmadas: 1, canceladas: 0, completadas: 1 },
    porServicio: [],
}

const evento = (valor) => ({ target: { value: valor } })
const enviar = () => ({ preventDefault: vi.fn() })

describe('useReporteAtenciones', () => {
    beforeEach(() => {
        vi.resetAllMocks()
        obtenerReporteAtenciones.mockResolvedValue(reporte)
    })

    it('carga el año actual al abrir', async () => {
        const { result } = renderHook(() => useReporteAtenciones())

        expect(result.current.cargando).toBe(true)
        await waitFor(() => expect(result.current.cargando).toBe(false))

        const anio = new Date().getFullYear()
        expect(obtenerReporteAtenciones).toHaveBeenCalledWith(`${anio}-01-01`, `${anio}-12-31`)
        expect(result.current.reporte).toEqual(reporte)
    })

    it('no consulta si el período es inválido y muestra el error', async () => {
        const { result } = renderHook(() => useReporteAtenciones())
        await waitFor(() => expect(result.current.cargando).toBe(false))
        obtenerReporteAtenciones.mockClear()

        act(() => result.current.onCambio('desde')(evento('2027-01-01')))
        act(() => result.current.onCambio('hasta')(evento('2026-01-01')))
        act(() => result.current.manejarSubmit(enviar()))

        expect(result.current.errorPeriodo).toMatch(/no puede ser posterior/)
        expect(obtenerReporteAtenciones).not.toHaveBeenCalled()
    })

    it('consulta el nuevo período al aplicar y limpia el error', async () => {
        const { result } = renderHook(() => useReporteAtenciones())
        await waitFor(() => expect(result.current.cargando).toBe(false))

        act(() => result.current.onCambio('desde')(evento('2026-11-01')))
        act(() => result.current.manejarSubmit(enviar()))
        await waitFor(() => expect(result.current.cargando).toBe(false))

        expect(obtenerReporteAtenciones).toHaveBeenLastCalledWith('2026-11-01', `${new Date().getFullYear()}-12-31`)
        expect(result.current.errorPeriodo).toBe('')
    })

    it('guarda el error de carga cuando el servidor falla', async () => {
        obtenerReporteAtenciones.mockRejectedValue(new Error('No se pudo cargar el reporte.'))

        const { result } = renderHook(() => useReporteAtenciones())
        await waitFor(() => expect(result.current.cargando).toBe(false))

        expect(result.current.errorCarga).toBe('No se pudo cargar el reporte.')
        expect(result.current.reporte).toBeNull()
    })
})