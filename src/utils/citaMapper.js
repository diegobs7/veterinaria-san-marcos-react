
const ESTADOS_PAGINA = {
  PENDIENTE: 'Pendiente',
  CONFIRMADA: 'Confirmada',
  CANCELADA: 'Cancelada',
  COMPLETADA: 'Completada',
};


export function aCitaFrontend(respuesta) {
  return {
    id: String(respuesta.id), // texto, para compararlo con useParams()
    codigo: respuesta.codigo,
    usuarioId: String(respuesta.usuarioId),
    nombreCliente: respuesta.cliente,
    correo: respuesta.correo,
    servicioId: String(respuesta.servicioId),
    servicio: respuesta.servicio,
    mascota: respuesta.mascota,
    especie: respuesta.especie,
    fecha: respuesta.fecha,
    hora: respuesta.hora,
    estado: ESTADOS_PAGINA[respuesta.estado] ?? respuesta.estado,
    creadaEn: respuesta.creadaEn,
  };
}

export function aCitaBackend(cita) {
  return {
    servicioId: Number(cita.servicioId),
    mascota: cita.mascota,
    especie: cita.especie,
    fecha: cita.fecha,
    hora: cita.hora,
  };
}

export function aEstadoBackend(estado) {
  return String(estado).toUpperCase();
}
