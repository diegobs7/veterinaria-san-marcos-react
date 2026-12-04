import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { useTotalUsuarios } from './useTotalUsuarios'
import { listarUsuarios } from '../services/usuarioService'

vi.mock('../services/usuarioService')

describe('useTotalUsuarios', () => {
    beforeEach(() => vi.resetAllMocks())

    it('muestra un texto mientras carga y luego el total', async () => {
        listarUsuarios.mockResolvedValue([{ id: 1 }, { id: 2 }, { id: 3 }])

        const { result } = renderHook(() => useTotalUsuarios())

        expect(result.current).toBe('Cargando...')
        await waitFor(() => expect(result.current).toBe('3'))
    })

    it('avisa que no está disponible si el servidor falla', async () => {
        listarUsuarios.mockRejectedValue(new Error('fallo'))

        const { result } = renderHook(() => useTotalUsuarios())

        await waitFor(() => expect(result.current).toBe('No disponible'))
    })
})