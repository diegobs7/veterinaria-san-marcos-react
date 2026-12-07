import { useState, useEffect } from 'react';

export function useReporteActual(obtener) {
    const [resultado, setResultado] = useState({ listo: false, datos: null, error: '' });

    useEffect(() => {
        let vigente = true;
        obtener()
            .then((datos) => vigente && setResultado({ listo: true, datos, error: '' }))
            .catch((error) => vigente && setResultado({ listo: true, datos: null, error: error.message }));
        return () => {
            vigente = false;
        };
    }, [obtener]);

    return { datos: resultado.datos, cargando: !resultado.listo, error: resultado.error };
}
