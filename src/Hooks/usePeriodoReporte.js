import { useState } from 'react';
import { periodoDelAnioActual, validarPeriodo } from '../utils/periodoReporte';

// Maneja el formulario de fechas y recuerda el último período aplicado.
// Los reportes se piden con 'periodo', no con lo que se está escribiendo en el formulario.
export function usePeriodoReporte() {
    const [valores, setValores] = useState(periodoDelAnioActual);
    const [periodo, setPeriodo] = useState(periodoDelAnioActual);
    const [errorPeriodo, setErrorPeriodo] = useState('');

    const onCambio = (campo) => (evento) => {
        setValores((anteriores) => ({ ...anteriores, [campo]: evento.target.value }));
    };

    const manejarSubmit = (evento) => {
        evento.preventDefault();
        const mensaje = validarPeriodo(valores);
        setErrorPeriodo(mensaje);
        if (!mensaje) setPeriodo(valores);
    };

    return { valores, periodo, onCambio, manejarSubmit, errorPeriodo };
}