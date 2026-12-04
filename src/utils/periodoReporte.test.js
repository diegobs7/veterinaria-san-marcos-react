import { describe, it, expect } from 'vitest'
import { periodoDelAnioActual, validarPeriodo } from './periodoReporte'

describe('periodoReporte', () => {
    it('el período por defecto es el año completo de la fecha dada', () => {
        expect(periodoDelAnioActual(new Date(2026, 11, 3))).toEqual({
        desde: '2026-01-01',
        hasta: '2026-12-31',
        })
    })

    it('acepta un período válido y un solo día', () => {
        expect(validarPeriodo({ desde: '2026-11-01', hasta: '2026-12-31' })).toBe('')
        expect(validarPeriodo({ desde: '2026-12-03', hasta: '2026-12-03' })).toBe('')
    })

    it('pide las dos fechas cuando falta alguna', () => {
        expect(validarPeriodo({ desde: '', hasta: '2026-12-31' })).toMatch(/fecha inicial y la fecha final/)
        expect(validarPeriodo({ desde: '2026-11-01', hasta: '' })).toMatch(/fecha inicial y la fecha final/)
    })

    it('rechaza una fecha inicial posterior a la final', () => {
        expect(validarPeriodo({ desde: '2026-12-31', hasta: '2026-11-01' })).toMatch(/no puede ser posterior/)
    })
})