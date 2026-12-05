import { describe, it, expect, vi } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { useReportePorPeriodo } from './useReportePorPeriodo'

const PERIODO = { desde: '2026-12-01', hasta: '2026-12-31' }

describe('useReportePorPeriodo', () => {
  it('pide el reporte del período y entrega los datos', async () => {
    const obtener = vi.fn().mockResolvedValue({ total: 3 })

    const { result } = renderHook(() => useReportePorPeriodo(obtener, PERIODO))

    expect(result.current.cargando).toBe(true)
    await waitFor(() => expect(result.current.cargando).toBe(false))

    expect(obtener).toHaveBeenCalledWith('2026-12-01', '2026-12-31')
    expect(result.current.datos).toEqual({ total: 3 })
    expect(result.current.error).toBe('')
  })

  it('entrega el mensaje de error cuando el servidor falla', async () => {
    const obtener = vi.fn().mockRejectedValue(new Error('No se pudo cargar el reporte.'))

    const { result } = renderHook(() => useReportePorPeriodo(obtener, PERIODO))
    await waitFor(() => expect(result.current.cargando).toBe(false))

    expect(result.current.error).toBe('No se pudo cargar el reporte.')
    expect(result.current.datos).toBeNull()
  })

  it('vuelve a pedir el reporte cuando cambia el período', async () => {
    const obtener = vi.fn().mockResolvedValue({ total: 1 })

    const { result, rerender } = renderHook(({ periodo }) => useReportePorPeriodo(obtener, periodo), {
      initialProps: { periodo: PERIODO },
    })
    await waitFor(() => expect(result.current.cargando).toBe(false))

    rerender({ periodo: { desde: '2027-01-01', hasta: '2027-01-31' } })
    expect(result.current.cargando).toBe(true)
    await waitFor(() => expect(result.current.cargando).toBe(false))

    expect(obtener).toHaveBeenLastCalledWith('2027-01-01', '2027-01-31')
    expect(obtener).toHaveBeenCalledTimes(2)
  })

  it('mientras carga conserva los datos anteriores', async () => {
    const obtener = vi.fn().mockResolvedValueOnce({ total: 1 }).mockReturnValueOnce(new Promise(() => {}))

    const { result, rerender } = renderHook(({ periodo }) => useReportePorPeriodo(obtener, periodo), {
      initialProps: { periodo: PERIODO },
    })
    await waitFor(() => expect(result.current.datos).toEqual({ total: 1 }))

    rerender({ periodo: { desde: '2027-01-01', hasta: '2027-01-31' } })

    expect(result.current.cargando).toBe(true)
    expect(result.current.datos).toEqual({ total: 1 })
  })

  it('ignora una respuesta antigua que llega después de cambiar el período', async () => {
    let resolverPrimera
    const primera = new Promise((resolve) => { resolverPrimera = resolve })
    const obtener = vi.fn().mockReturnValueOnce(primera).mockResolvedValueOnce({ total: 2 })

    const { result, rerender } = renderHook(({ periodo }) => useReportePorPeriodo(obtener, periodo), {
      initialProps: { periodo: PERIODO },
    })
    rerender({ periodo: { desde: '2027-01-01', hasta: '2027-01-31' } })
    await waitFor(() => expect(result.current.datos).toEqual({ total: 2 }))

    resolverPrimera({ total: 99 })
    await new Promise((resolve) => setTimeout(resolve, 0))

    expect(result.current.datos).toEqual({ total: 2 })
  })
})