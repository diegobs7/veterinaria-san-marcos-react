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

// Pacientes nuevos: el total y cuántas mascotas nuevas hay de cada especie
export function aPacientesNuevos(respuesta) {
    return {
        desde: respuesta.desde,
        hasta: respuesta.hasta,
        total: respuesta.total,
        porEspecie: respuesta.porEspecie.map((e) => ({ especie: e.especie, total: e.total })),
    };
}

// Ítems críticos: cuánta agenda queda libre en los próximos días y qué servicios la están usando
export function aCriticos(respuesta) {
    const porcentajeLibres = respuesta.bloquesTotales === 0
        ? 0
        : Math.round((respuesta.bloquesLibres * 100) / respuesta.bloquesTotales);

    return {
        desde: respuesta.desde,
        hasta: respuesta.hasta,
        bloquesTotales: respuesta.bloquesTotales,
        bloquesOcupados: respuesta.bloquesOcupados,
        bloquesLibres: respuesta.bloquesLibres,
        porcentajeLibres,
        umbralLibresPct: respuesta.umbralLibresPct,
        disponibilidadReducida: respuesta.disponibilidadReducida,
        porDia: respuesta.porDia.map((d) => ({ fecha: d.fecha, libres: d.libres })),
        servicios: respuesta.servicios.map((s) => ({
            servicioId: String(s.servicioId), // texto, igual que el id de los servicios del catálogo
            servicio: s.servicio,
            citasActivas: s.citasActivas,
        })),
    };
}