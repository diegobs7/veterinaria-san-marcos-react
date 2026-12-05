import { describe, it, expect, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { usePeriodoReporte } from './usePeriodoReporte'

const evento = (valor) => ({ target: { value: valor } })
const enviar = () => ({ preventDefault: vi.fn() })

describe('usePeriodoReporte', () => {
  it('parte con el año actual, en el formulario y como período aplicado', () => {
    const { result } = renderHook(() => usePeriodoReporte())

    const anio = new Date().getFullYear()
    expect(result.current.valores).toEqual({ desde: `${anio}-01-01`, hasta: `${anio}-12-31` })
    expect(result.current.periodo).toEqual(result.current.valores)
  })

  it('escribir en el formulario no cambia el período aplicado', () => {
    const { result } = renderHook(() => usePeriodoReporte())
    const inicial = result.current.periodo

    act(() => result.current.onCambio('desde')(evento('2026-11-01')))

    expect(result.current.valores.desde).toBe('2026-11-01')
    expect(result.current.periodo).toEqual(inicial)
  })

  it('al aplicar un período válido lo guarda y limpia el error', () => {
    const { result } = renderHook(() => usePeriodoReporte())

    act(() => result.current.onCambio('desde')(evento('2026-11-01')))
    act(() => result.current.manejarSubmit(enviar()))

    expect(result.current.periodo.desde).toBe('2026-11-01')
    expect(result.current.errorPeriodo).toBe('')
  })

  it('un período inválido muestra el error y no cambia el período aplicado', () => {
    const { result } = renderHook(() => usePeriodoReporte())
    const inicial = result.current.periodo

    act(() => result.current.onCambio('desde')(evento('2099-01-01')))
    act(() => result.current.onCambio('hasta')(evento('2026-01-01')))
    act(() => result.current.manejarSubmit(enviar()))

    expect(result.current.errorPeriodo).toMatch(/no puede ser posterior/)
    expect(result.current.periodo).toEqual(inicial)
  })
})