import { describe, it, expect } from 'vitest'
import { formatearFecha, textoVencimiento } from './formatoClinico'

describe('formatearFecha', () => {
  it('pasa de ISO a día-mes-año sin tocar la zona horaria', () => {
    expect(formatearFecha('2026-12-05')).toBe('05-12-2026')
  })

  it('devuelve vacío si no hay fecha', () => {
    expect(formatearFecha('')).toBe('')
    expect(formatearFecha(null)).toBe('')
  })
})

describe('textoVencimiento', () => {
  it('distingue hoy, mañana y varios días', () => {
    expect(textoVencimiento(0)).toBe('vence hoy')
    expect(textoVencimiento(1)).toBe('vence mañana')
    expect(textoVencimiento(14)).toBe('vence en 14 días')
  })
})
