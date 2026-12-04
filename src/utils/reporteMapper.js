const CLAVES_ESTADO = {
    PENDIENTE: 'pendientes',
    CONFIRMADA: 'confirmadas',
    CANCELADA: 'canceladas',
    COMPLETADA: 'completadas',
};

// El backend manda una lista por estado; la pantalla necesita un valor por cada tarjeta
export function aReporteAtenciones(respuesta) {
    const porEstado = { pendientes: 0, confirmadas: 0, canceladas: 0, completadas: 0 };
    respuesta.porEstado.forEach(({ estado, total }) => {
        const clave = CLAVES_ESTADO[estado];
        if (clave) porEstado[clave] = total;
    });

    return {
        desde: respuesta.desde,
        hasta: respuesta.hasta,
        total: respuesta.total,
        porEstado,
        porServicio: respuesta.porServicio.map((s) => ({
        servicioId: String(s.servicioId), // texto, igual que el id de los servicios del catálogo
        servicio: s.servicio,
        total: s.total,
        })),
    };
}