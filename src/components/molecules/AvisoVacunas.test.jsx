import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AvisoVacunas from './AvisoVacunas'

const AVISOS = [
  {
    id: '9', mascotaId: '7', mascotaNombre: 'Rocky', duenoNombre: 'Ana',
    nombre: 'Antirrábica', fechaVencimiento: '2026-12-20', diasRestantes: 14,
  },
  {
    id: '10', mascotaId: '8', mascotaNombre: 'Luna', duenoNombre: 'Ana',
    nombre: 'Triple felina', fechaVencimiento: '2026-12-07', diasRestantes: 1,
  },
]

function dibujar(props) {
  return render(
    <MemoryRouter>
      <AvisoVacunas {...props} />
    </MemoryRouter>,
  )
}

describe('AvisoVacunas', () => {
  it('no dibuja nada si no hay vacunas por vencer', () => {
    const { container } = dibujar({ avisos: [] })

    expect(container).toBeEmptyDOMElement()
  })

  it('lista cada vacuna con sus días restantes y la fecha en día-mes-año', () => {
    dibujar({ avisos: AVISOS })

    expect(screen.getByText('Vacunas por vencer')).toBeInTheDocument()
    expect(screen.getByText(/Antirrábica vence en 14 días \(20-12-2026\)/)).toBeInTheDocument()
    expect(screen.getByText(/Triple felina vence mañana \(07-12-2026\)/)).toBeInTheDocument()
  })

  it('muestra el dueño solo en la vista del personal', () => {
    const { unmount } = dibujar({ avisos: AVISOS })
    expect(screen.queryByText(/dueño: Ana/)).not.toBeInTheDocument()
    unmount()

    dibujar({ avisos: AVISOS, mostrarDueno: true })
    expect(screen.getAllByText(/dueño: Ana/)).toHaveLength(2)
  })

  it('enlaza al historial de cada mascota cuando se le da la ruta', () => {
    dibujar({ avisos: AVISOS, rutaHistorial: (id) => `/mascotas/${id}/historial` })

    const enlaces = screen.getAllByRole('link', { name: 'Ver historial' })
    expect(enlaces.map((a) => a.getAttribute('href'))).toEqual([
      '/mascotas/7/historial',
      '/mascotas/8/historial',
    ])
  })
})
