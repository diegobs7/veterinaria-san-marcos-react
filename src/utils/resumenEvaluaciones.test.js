import { describe, it, expect } from 'vitest'
import { promedioCalificacion, estrellasDe } from './resumenEvaluaciones'

describe('promedioCalificacion', () => {
  it('devuelve 0 cuando no hay evaluaciones', () => {
    expect(promedioCalificacion([])).toBe(0)
  })

  it('promedia las calificaciones con un decimal', () => {
    expect(promedioCalificacion([{ calificacion: 5 }, { calificacion: 4 }, { calificacion: 4 }])).toBe(4.3)
  })

  it('no agrega decimales cuando el promedio es exacto', () => {
    expect(promedioCalificacion([{ calificacion: 5 }, { calificacion: 3 }])).toBe(4)
  })
})

describe('estrellasDe', () => {
  it('separa las estrellas llenas de las vacías hasta completar 5', () => {
    expect(estrellasDe(3)).toEqual({ llenas: '★★★', vacias: '★★' })
  })

  it('con 5 no quedan vacías y con 0 no hay llenas', () => {
    expect(estrellasDe(5)).toEqual({ llenas: '★★★★★', vacias: '' })
    expect(estrellasDe(0)).toEqual({ llenas: '', vacias: '★★★★★' })
  })
})
