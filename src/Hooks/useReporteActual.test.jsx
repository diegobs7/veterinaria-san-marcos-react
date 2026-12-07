import { describe, it, expect, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useReporteActual } from './useReporteActual';

describe('useReporteActual', () => {
    it('entrega los datos una sola vez y deja de cargar', async () => {
        const obtener = vi.fn().mockResolvedValue({ total: 3 });
        const { result } = renderHook(() => useReporteActual(obtener));

        expect(result.current.cargando).toBe(true);
        await waitFor(() => expect(result.current.cargando).toBe(false));

        expect(result.current.datos).toEqual({ total: 3 });
        expect(result.current.error).toBe('');
        expect(obtener).toHaveBeenCalledTimes(1);
    });

    it('entrega el mensaje de error cuando falla', async () => {
        const obtener = vi.fn().mockRejectedValue(new Error('Sin conexión'));
        const { result } = renderHook(() => useReporteActual(obtener));

        await waitFor(() => expect(result.current.cargando).toBe(false));

        expect(result.current.datos).toBeNull();
        expect(result.current.error).toBe('Sin conexión');
    });
});
