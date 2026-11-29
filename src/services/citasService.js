import { api } from './api';
import { crearErrorDeApi } from './apiErrores';
import { aCitaBackend, aCitaFrontend, aEstadoBackend } from '../utils/citaMapper';

// GET /citas: el backend decide qué devuelve según el token
// (el dueño recibe solo sus citas; el administrador y el recepcionista, todas)
export async function listarCitas() {
  try {
    const respuesta = await api.get('/citas');
    return respuesta.data.map(aCitaFrontend);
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
export async function cambiarEstadoCita(id, estado) {
  try {
    const respuesta = await api.patch(`/citas/${id}/estado`, { estado: aEstadoBackend(estado) });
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
