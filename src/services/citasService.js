import { api } from './api';
import { crearErrorDeApi } from './apiErrores';
import {
  aCitaBackend,
  aCitaFrontend,
  aComprobanteFrontend,
  aEstadoBackend,
  aReagendarBackend,
} from '../utils/citaMapper';

// GET /citas: dueño ve las suyas; personal ve todas; admin puede filtrar por usuarioId
export async function listarCitas({ usuarioId } = {}) {
  try {
    const params = usuarioId != null && usuarioId !== '' ? { usuarioId } : undefined;
    const respuesta = await api.get('/citas', params ? { params } : undefined);
    return respuesta.data.map(aCitaFrontend);
  } catch (error) {
    throw crearErrorDeApi(error);
  }
}

// GET /citas/disponibilidad?fecha=YYYY-MM-DD
export async function obtenerDisponibilidad(fecha) {
  try {
    const respuesta = await api.get('/citas/disponibilidad', { params: { fecha } });
    return respuesta.data;
  } catch (error) {
    throw crearErrorDeApi(error);
  }
}

// GET /citas/{id}. null si no existe
export async function obtenerCitaPorId(id) {
  if (!id) return null;
  try {
    const respuesta = await api.get(`/citas/${id}`);
    return aCitaFrontend(respuesta.data);
  } catch (error) {
    if (error.response?.status === 404) return null;
    throw crearErrorDeApi(error);
  }
}

// GET /citas/{id}/comprobante. null si no existe
export async function obtenerComprobanteCita(id) {
  if (!id) return null;
  try {
    const respuesta = await api.get(`/citas/${id}/comprobante`);
    return aComprobanteFrontend(respuesta.data);
  } catch (error) {
    if (error.response?.status === 404) return null;
    throw crearErrorDeApi(error);
  }
}

// POST /citas (dueño). Queda en estado Pendiente
export async function crearCita(cita) {
  try {
    const respuesta = await api.post('/citas', aCitaBackend(cita));
    return aCitaFrontend(respuesta.data);
  } catch (error) {
    throw crearErrorDeApi(error);
  }
}

// PATCH /citas/{id}/estado. 409 si el horario ya está ocupado por otra cita confirmada
// o si el cambio de estado no está permitido (por ejemplo, cancelar una cita completada)
export async function cambiarEstadoCita(id, estado) {
  try {
    const respuesta = await api.patch(`/citas/${id}/estado`, { estado: aEstadoBackend(estado) });
    return aCitaFrontend(respuesta.data);
  } catch (error) {
    throw crearErrorDeApi(error);
  }
}

// PATCH /citas/{id}/reagendar (solo personal). Vuelve a estado Pendiente
export async function reagendarCita(id, datos) {
  try {
    const respuesta = await api.patch(`/citas/${id}/reagendar`, aReagendarBackend(datos));
    return aCitaFrontend(respuesta.data);
  } catch (error) {
    throw crearErrorDeApi(error);
  }
}

export const confirmarCita = (id) => cambiarEstadoCita(id, 'Confirmada');

export const cancelarCita = (id) => cambiarEstadoCita(id, 'Cancelada');

// DELETE /citas/{id} (solo administrador)
export async function eliminarCita(id) {
  try {
    await api.delete(`/citas/${id}`);
  } catch (error) {
    throw crearErrorDeApi(error);
  }
}
