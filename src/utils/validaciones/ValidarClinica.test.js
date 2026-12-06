import { describe, it, expect } from 'vitest'
import { hoyISO, validarConsulta, validarVacuna } from './ValidarClinica'

const HOY = '2026-12-06'

const CONSULTA_OK = {
  fecha: '2026-12-05', motivo: 'Control', diagnostico: '', tratamiento: '',
  medicamentos: '', proximoControl: '',
}

const VACUNA_OK = {
  nombre: 'Antirrábica', fechaAplicacion: '2026-12-01',
  fechaVencimiento: '2027-12-01', observacion: '',
}

describe('hoyISO', () => {
  it('da la fecha local con ceros a la izquierda', () => {
    expect(hoyISO(new Date(2026, 0, 5))).toBe('2026-01-05')
  })
})

describe('validarConsulta', () => {
  it('acepta una consulta completa y una con solo lo obligatorio', () => {
    expect(validarConsulta(CONSULTA_OK, HOY)).toEqual({})
    expect(validarConsulta({ ...CONSULTA_OK, proximoControl: '2027-06-01' }, HOY)).toEqual({})
  })

  it('exige fecha y motivo', () => {
    const errores = validarConsulta({ ...CONSULTA_OK, fecha: '', motivo: '   ' }, HOY)
    expect(errores.fecha).toMatch(/fecha de la consulta/)
    expect(errores.motivo).toMatch(/motivo/)
  })

  it('rechaza una fecha futura pero acepta la de hoy', () => {
    expect(validarConsulta({ ...CONSULTA_OK, fecha: '2026-12-07' }, HOY).fecha).toMatch(/futura/)
    expect(validarConsulta({ ...CONSULTA_OK, fecha: HOY }, HOY).fecha).toBeUndefined()
  })

  it('rechaza un próximo control que no sea posterior a la consulta', () => {
    expect(validarConsulta({ ...CONSULTA_OK, proximoControl: '2026-12-05' }, HOY).proximoControl).toMatch(/posterior/)
    expect(validarConsulta({ ...CONSULTA_OK, proximoControl: '2026-12-01' }, HOY).proximoControl).toMatch(/posterior/)
  })

  it('respeta los largos máximos del backend', () => {
    const errores = validarConsulta({
      ...CONSULTA_OK, motivo: 'a'.repeat(256), diagnostico: 'a'.repeat(501),
      tratamiento: 'a'.repeat(501), medicamentos: 'a'.repeat(256),
    }, HOY)
    expect(Object.keys(errores).sort()).toEqual(['diagnostico', 'medicamentos', 'motivo', 'tratamiento'])
  })
})

describe('validarVacuna', () => {
  it('acepta una vacuna válida', () => {
    expect(validarVacuna(VACUNA_OK, HOY)).toEqual({})
  })

  it('exige nombre y las dos fechas', () => {
    const errores = validarVacuna({ ...VACUNA_OK, nombre: ' ', fechaAplicacion: '', fechaVencimiento: '' }, HOY)
    expect(Object.keys(errores).sort()).toEqual(['fechaAplicacion', 'fechaVencimiento', 'nombre'])
  })

  it('rechaza una aplicación futura', () => {
    expect(validarVacuna({ ...VACUNA_OK, fechaAplicacion: '2026-12-07' }, HOY).fechaAplicacion).toMatch(/futura/)
  })

  it('rechaza un vencimiento igual o anterior a la aplicación', () => {
    expect(validarVacuna({ ...VACUNA_OK, fechaVencimiento: '2026-12-01' }, HOY).fechaVencimiento).toMatch(/posterior/)
    expect(validarVacuna({ ...VACUNA_OK, fechaVencimiento: '2026-11-01' }, HOY).fechaVencimiento).toMatch(/posterior/)
  })

  it('respeta los largos máximos del backend', () => {
    const errores = validarVacuna({ ...VACUNA_OK, nombre: 'a'.repeat(81), observacion: 'a'.repeat(256) }, HOY)
    expect(Object.keys(errores).sort()).toEqual(['nombre', 'observacion'])
  })
})
