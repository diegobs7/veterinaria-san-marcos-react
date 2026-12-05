import { useState, useEffect } from 'react';

// Pide un reporte ('obtener' recibe desde y hasta) cada vez que cambia el período.
// El resultado se guarda junto con el período que lo pidió: si todavía no coincide con el período
// actual, el reporte está cargando. Así no se llama a setState de forma síncrona dentro del efecto.
export function useReportePorPeriodo(obtener, { desde, hasta }) {
    const clave = `${desde}|${hasta}`;
    const [resultado, setResultado] = useState({ clave: null, datos: null, error: '' });

    useEffect(() => {
        let vigente = true; // evita que una respuesta antigua pise a una más nueva
        obtener(desde, hasta)
            .then((datos) => vigente && setResultado({ clave, datos, error: '' }))
            .catch((error) => vigente && setResultado({ clave, datos: null, error: error.message }));
        return () => {
            vigente = false;
        };
    }, [obtener, desde, hasta, clave]);

    const cargando = resultado.clave !== clave;

    // Mientras carga se conservan los datos anteriores, pero no el error anterior
    return { datos: resultado.datos, cargando, error: cargando ? '' : resultado.error };
}