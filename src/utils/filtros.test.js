import { describe, it, expect } from 'vitest'
import { TODAS, aplicarFiltro, buscarPorTexto, capitalizar } from './filtros'

describe('capitalizar', () => {
  it('pone la primera letra en mayúscula', () => {
    expect(capitalizar('gato')).toBe('Gato')
  })
})

describe('aplicarFiltro', () => {
  const mascotas = [
    { id: 1, especie: 'perro' },
    { id: 2, especie: 'gato' },
    { id: 3, especie: 'perro' },
    { id: 4, especie: 'conejo' },
  ]
  const porEspecie = (m) => m.especie

  it('arma las opciones con lo que hay en la lista y cuántos elementos tiene cada una', () => {
    const { opciones } = aplicarFiltro(mascotas, porEspecie, TODAS, capitalizar)
    expect(opciones).toEqual([
      { valor: 'conejo', texto: 'Conejo', cantidad: 1 },
      { valor: 'gato', texto: 'Gato', cantidad: 1 },
      { valor: 'perro', texto: 'Perro', cantidad: 2 },
    ])
  })

  it('con "todas" devuelve toda la lista', () => {
    expect(aplicarFiltro(mascotas, porEspecie, TODAS).filtrados).toHaveLength(4)
  })

  it('con una opción devuelve solo los elementos que la tienen', () => {
    const { filtrados, activo } = aplicarFiltro(mascotas, porEspecie, 'perro')
    expect(activo).toBe('perro')
    expect(filtrados.map((m) => m.id)).toEqual([1, 3])
  })

  it('si la opción elegida ya no existe vuelve a "todas"', () => {
    const { filtrados, activo } = aplicarFiltro(mascotas, porEspecie, 'hamster')
    expect(activo).toBe(TODAS)
    expect(filtrados).toHaveLength(4)
  })

  it('ignora los elementos sin valor al armar las opciones', () => {
    const { opciones } = aplicarFiltro([{ especie: '' }, { especie: 'gato' }], porEspecie, TODAS)
    expect(opciones.map((o) => o.valor)).toEqual(['gato'])
  })

  it('con una lista vacía no hay opciones', () => {
    expect(aplicarFiltro([], porEspecie, TODAS)).toEqual({ opciones: [], activo: TODAS, filtrados: [] })
  })
})

describe('buscarPorTexto', () => {
  const usuarios = [
    { id: 1, nombre: 'María José Pérez', correo: 'maria@duocuc.cl' },
    { id: 2, nombre: 'Sebastian Pardo', correo: 'sebastian@duocuc.cl' },
    { id: 3, nombre: 'Ana', correo: null },
  ]
  const porNombre = (u) => [u.nombre]

  it('sin texto devuelve toda la lista', () => {
    expect(buscarPorTexto(usuarios, porNombre, '')).toHaveLength(3)
    expect(buscarPorTexto(usuarios, porNombre, '   ')).toHaveLength(3)
    expect(buscarPorTexto(usuarios, porNombre, undefined)).toHaveLength(3)
  })

  it('encuentra por una parte del texto', () => {
    expect(buscarPorTexto(usuarios, porNombre, 'par').map((u) => u.id)).toEqual([2])
  })

  it('no distingue mayúsculas ni tildes', () => {
    expect(buscarPorTexto(usuarios, porNombre, 'MARIA JOSE').map((u) => u.id)).toEqual([1])
    expect(buscarPorTexto(usuarios, porNombre, 'pérez').map((u) => u.id)).toEqual([1])
  })

  it('busca en todos los textos que se indiquen', () => {
    const porNombreOCorreo = (u) => [u.nombre, u.correo]
    expect(buscarPorTexto(usuarios, porNombreOCorreo, 'sebastian@').map((u) => u.id)).toEqual([2])
  })

  it('un texto vacío o nulo no rompe la búsqueda', () => {
    expect(buscarPorTexto(usuarios, (u) => [u.correo], 'ana')).toEqual([])
  })

  it('si nadie coincide devuelve una lista vacía', () => {
    expect(buscarPorTexto(usuarios, porNombre, 'zzz')).toEqual([])
  })
})
