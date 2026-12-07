import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';

vi.mock('../services/authService', () => ({ registrar: vi.fn() }));
vi.mock('../services/mascotaService', () => ({ registrarMascotaDeDueno: vi.fn() }));

import { registrar } from '../services/authService';
import { registrarMascotaDeDueno } from '../services/mascotaService';
import { useRegistroCliente } from './useRegistroCliente';

const DUENO = {
    nombreCompleto: 'Ana Pérez', rut: '11.111.111-1', telefono: '+56911112222',
    correo: 'ana@gmail.com', direccion: 'Calle de prueba 123', contra: 'clave1234',
};

const MASCOTA = {
    nombreMascota: 'Luna', especie: 'gato', raza: 'Siamés', sexo: 'hembra',
    fechaNacimiento: '2022-03-10', comentario: '', esterilizada: 'no',
};

const EVENTO = { preventDefault: () => {} };

function llenar(result, cambiar, valores) {
    Object.entries(valores).forEach(([campo, valor]) => {
        act(() => result.current[cambiar](campo)({ target: { value: valor } }));
    });
}

async function registrarDueno(result) {
    llenar(result, 'cambiarDueno', DUENO);
    await act(async () => { await result.current.enviarDueno(EVENTO); });
}

describe('useRegistroCliente', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        registrar.mockResolvedValue({ id: 23, nombre: 'Ana Pérez', email: 'ana@gmail.com' });
    });

    it('con datos válidos crea al dueño y deja listo el paso de la mascota', async () => {
        const { result } = renderHook(() => useRegistroCliente());

        await registrarDueno(result);

        expect(registrar).toHaveBeenCalledWith(expect.objectContaining({ email: 'ana@gmail.com', rut: '11.111.111-1' }));
        expect(result.current.dueno).toEqual({ id: 23, nombre: 'Ana Pérez', correo: 'ana@gmail.com' });
        expect(result.current.mensaje.esError).toBe(false);
    });

    it('con datos inválidos muestra los errores y no llama al backend', async () => {
        const { result } = renderHook(() => useRegistroCliente());

        await act(async () => { await result.current.enviarDueno(EVENTO); });

        expect(registrar).not.toHaveBeenCalled();
        expect(result.current.erroresDueno.nombreCompleto).toBeTruthy();
        expect(result.current.dueno).toBeNull();
    });

    it('si el RUT ya existe (409) marca el campo RUT y no avanza', async () => {
        registrar.mockRejectedValue({ response: { status: 409, data: { message: 'El RUT ya está registrado' } } });
        const { result } = renderHook(() => useRegistroCliente());

        await registrarDueno(result);

        expect(result.current.erroresDueno.rut).toBe('El RUT ya está registrado');
        expect(result.current.mensaje).toEqual({ texto: 'El RUT ya está registrado', esError: true });
        expect(result.current.dueno).toBeNull();
    });

    it('agrega la mascota al dueño recién creado y limpia el formulario', async () => {
        registrarMascotaDeDueno.mockResolvedValue({ id: '5', nombre: 'Luna', especie: 'gato' });
        const { result } = renderHook(() => useRegistroCliente());
        await registrarDueno(result);

        llenar(result, 'cambiarMascota', MASCOTA);
        await act(async () => { await result.current.enviarMascota(EVENTO); });

        expect(registrarMascotaDeDueno).toHaveBeenCalledWith(23, expect.objectContaining({ nombre: 'Luna', especie: 'gato' }));
        expect(result.current.mascotas).toHaveLength(1);
        expect(result.current.valoresMascota.nombreMascota).toBe('');
        expect(result.current.mensaje).toEqual({ texto: 'Mascota Luna registrada.', esError: false });
    });

    it('una mascota sin datos no se envía y muestra los errores', async () => {
        const { result } = renderHook(() => useRegistroCliente());
        await registrarDueno(result);

        await act(async () => { await result.current.enviarMascota(EVENTO); });

        expect(registrarMascotaDeDueno).not.toHaveBeenCalled();
        expect(result.current.erroresMascota.nombreMascota).toBeTruthy();
    });

    it('nuevoCliente deja la pantalla vacía para el siguiente cliente', async () => {
        const { result } = renderHook(() => useRegistroCliente());
        await registrarDueno(result);

        act(() => result.current.nuevoCliente());

        expect(result.current.dueno).toBeNull();
        expect(result.current.valoresDueno.nombreCompleto).toBe('');
        expect(result.current.mascotas).toEqual([]);
        expect(result.current.mensaje).toBeNull();
    });
});
