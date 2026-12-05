const ESTADOS_PAGINA = {
  PENDIENTE: 'Pendiente',
  CONFIRMADA: 'Confirmada',
  CANCELADA: 'Cancelada',
  COMPLETADA: 'Completada',
};

export function aCitaFrontend(respuesta) {
  return {
    id: String(respuesta.id),
    codigo: respuesta.codigo,
    usuarioId: String(respuesta.usuarioId),
    nombreCliente: respuesta.cliente,
    correo: respuesta.correo,
    servicioId: String(respuesta.servicioId),
    servicio: respuesta.servicio,
    mascotaId: respuesta.mascotaId != null ? String(respuesta.mascotaId) : '',
    mascota: respuesta.mascota,
    especie: respuesta.especie,
    fecha: respuesta.fecha,
    hora: respuesta.hora,
    estado: ESTADOS_PAGINA[respuesta.estado] ?? respuesta.estado,
    creadaEn: respuesta.creadaEn,
  };
}

// El comprobante llega con el estado en mayúsculas (PENDIENTE); la página lo muestra como "Pendiente".
// precio ya viene con el descuento aplicado; descuento es null si el servicio no estaba en oferta
export function aComprobanteFrontend(respuesta) {
  return {
    ...respuesta,
    estado: ESTADOS_PAGINA[respuesta.estado] ?? respuesta.estado,
  };
}

export function aCitaBackend(cita) {
  const rawMascotaId = cita.mascotaId ?? cita.mascota?.id;
  return {
    servicioId: Number(cita.servicioId),
    mascotaId: Number(rawMascotaId),
    fecha: cita.fecha,
    hora: cita.hora,
  };
}

export function aReagendarBackend({ fecha, hora }) {
  return {
    fecha,
    hora,
  };
}

export function aEstadoBackend(estado) {
  return String(estado).toUpperCase();
}
