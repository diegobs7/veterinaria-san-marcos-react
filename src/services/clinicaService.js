import { api } from './api';
import { crearErrorDeApi } from './apiErrores';

function aConsultaFrontend(c) {
  return {
    id: String(c.id),
    mascotaId: String(c.mascotaId),
    fecha: c.fecha ?? '',
    motivo: c.motivo ?? '',
    diagnostico: c.diagnostico ?? '',
    tratamiento: c.tratamiento ?? '',
    medicamentos: c.medicamentos ?? '',
    proximoControl: c.proximoControl ?? '',
    registradaPor: c.registradaPor ?? '',
  };
}

function aVacunaFrontend(v) {
  return {
    id: String(v.id),
    mascotaId: String(v.mascotaId),
    nombre: v.nombre ?? '',
    fechaAplicacion: v.fechaAplicacion ?? '',
    fechaVencimiento: v.fechaVencimiento ?? '',
    observacion: v.observacion ?? '',
    registradaPor: v.registradaPor ?? '',
  };
}

function aAvisoFrontend(a) {
  return {
    id: String(a.id),
    mascotaId: String(a.mascotaId),
    mascotaNombre: a.mascotaNombre ?? '',
    duenoNombre: a.duenoNombre ?? '',
    nombre: a.nombre ?? '',
    fechaVencimiento: a.fechaVencimiento ?? '',
    diasRestantes: a.diasRestantes,
  };
}

const textoONull = (valor) => {
  const limpio = String(valor ?? '').trim();
  return limpio || null;
};

export async function listarConsultas(mascotaId) {
  try {
    const respuesta = await api.get(`/mascotas/${mascotaId}/consultas`);
    return respuesta.data.map(aConsultaFrontend);
  } catch (error) {
    throw crearErrorDeApi(error);
  }
}

export async function registrarConsulta(mascotaId, datos) {
  try {
    const respuesta = await api.post(`/mascotas/${mascotaId}/consultas`, {
      fecha: datos.fecha,
      motivo: String(datos.motivo ?? '').trim(),
      diagnostico: textoONull(datos.diagnostico),
      tratamiento: textoONull(datos.tratamiento),
      medicamentos: textoONull(datos.medicamentos),
      proximoControl: datos.proximoControl || null,
    });
    return aConsultaFrontend(respuesta.data);
  } catch (error) {
    throw crearErrorDeApi(error);
  }
}

export async function eliminarConsulta(mascotaId, consultaId) {
  try {
    await api.delete(`/mascotas/${mascotaId}/consultas/${consultaId}`);
  } catch (error) {
    throw crearErrorDeApi(error);
  }
}

export async function listarVacunas(mascotaId) {
  try {
    const respuesta = await api.get(`/mascotas/${mascotaId}/vacunas`);
    return respuesta.data.map(aVacunaFrontend);
  } catch (error) {
    throw crearErrorDeApi(error);
  }
}

export async function registrarVacuna(mascotaId, datos) {
  try {
    const respuesta = await api.post(`/mascotas/${mascotaId}/vacunas`, {
      nombre: String(datos.nombre ?? '').trim(),
      fechaAplicacion: datos.fechaAplicacion,
      fechaVencimiento: datos.fechaVencimiento,
      observacion: textoONull(datos.observacion),
    });
    return aVacunaFrontend(respuesta.data);
  } catch (error) {
    throw crearErrorDeApi(error);
  }
}

export async function eliminarVacuna(mascotaId, vacunaId) {
  try {
    await api.delete(`/mascotas/${mascotaId}/vacunas/${vacunaId}`);
  } catch (error) {
    throw crearErrorDeApi(error);
  }
}

export async function listarVacunasPorVencer(dias = 30) {
  try {
    const respuesta = await api.get('/mascotas/vacunas-por-vencer', { params: { dias } });
    return respuesta.data.map(aAvisoFrontend);
  } catch (error) {
    throw crearErrorDeApi(error);
  }
}
