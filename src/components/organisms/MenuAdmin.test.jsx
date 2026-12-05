import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import MenuAdmin from './MenuAdmin'
import { iniciarSesion } from '../../utils/sesionAdmin'

function dibujarComo(rol) {
  iniciarSesion(
    { accessToken: 'tok', expiresIn: 3600 },
    { id: 1, nombre: 'Persona', email: 'persona@duocuc.cl', rol, aplicacion: 'VETERINARIA' },
  )
  render(
    <MemoryRouter>
      <MenuAdmin onCerrarSesion={() => {}} />
    </MemoryRouter>,
  )
}

describe('MenuAdmin', () => {
  beforeEach(() => sessionStorage.clear())

  it('el administrador ve todos los módulos', () => {
    dibujarComo('ADMINISTRADOR')

    for (const nombre of ['Inicio', 'Solicitudes', 'Servicios', 'Usuarios', 'Reportes', 'Categorías']) {
      expect(screen.getByRole('link', { name: nombre })).toBeInTheDocument()
    }
  })

  it('la recepcionista solo ve las solicitudes y el regreso a la tienda', () => {
    dibujarComo('RECEPCIONISTA')

    expect(screen.getByRole('link', { name: 'Solicitudes' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Volver a la tienda' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Usuarios' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Servicios' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Reportes' })).not.toBeInTheDocument()
  })
})
