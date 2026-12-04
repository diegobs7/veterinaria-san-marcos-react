import { useState, useEffect, useCallback } from 'react';
import { obtenerReporteAtenciones } from '../services/reporteService';
import { periodoDelAnioActual, validarPeriodo } from '../utils/periodoReporte';

// Carga el reporte de atenciones del período elegido.
// Distingue el error del período (lo corrige el usuario) del error de carga (falla del servidor).
export function useReporteAtenciones() {
    const [valores, setValores] = useState(periodoDelAnioActual);
    const [reporte, setReporte] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [errorPeriodo, setErrorPeriodo] = useState('');
    const [errorCarga, setErrorCarga] = useState('');

    // Sin setState síncrono: los estados cambian cuando responde el servidor
    const cargar = useCallback(({ desde, hasta }) => (
        obtenerReporteAtenciones(desde, hasta)
            .then(setReporte)
            .catch((error) => setErrorCarga(error.message))
            .finally(() => setCargando(false))
    ), []);

    useEffect(() => {
        cargar(periodoDelAnioActual());
    }, [cargar]);

    const onCambio = (campo) => (evento) => {
        setValores((anteriores) => ({ ...anteriores, [campo]: evento.target.value }));
    };

    const manejarSubmit = (evento) => {
        evento.preventDefault();
        const mensaje = validarPeriodo(valores);
        setErrorPeriodo(mensaje);
        if (mensaje) return;
        setCargando(true);
        setErrorCarga('');
        cargar(valores);
    };

    return { valores, onCambio, manejarSubmit, reporte, cargando, errorPeriodo, errorCarga };
}