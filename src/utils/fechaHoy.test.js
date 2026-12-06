import { describe, it, expect, vi, afterEach } from 'vitest'
import { fechaDeHoy } from './fechaHoy'

describe('fechaDeHoy', () => {
  afterEach(() => vi.useRealTimers())

  it('devuelve la fecha de hoy como AAAA-MM-DD', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 11, 6, 15, 30))
    expect(fechaDeHoy()).toBe('2026-12-06')
  })
})
