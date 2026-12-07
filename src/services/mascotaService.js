import { api } from './api';
import { crearErrorDeApi } from './apiErrores';

function normalizarSexoFrontend(sexo) {
  if (!sexo) return '';
  const limpio = String(sexo).trim().toLowerCase();
  if (limpio === 'macho' || limpio === 'hembra') return limpio;
  return limpio;
}

function normalizarSexoBackend(sexo) {
  if (!sexo) return null;
  const limpio = String(sexo).trim().toLowerCase();
  if (limpio === 'macho') return 'Macho';
  if (limpio === 'hembra') return 'Hembra';
  return String(sexo).trim();
}

function aMascotaFrontend(m) {
  return {
    id: String(m.id),
    duenoId: m.duenoId != null ? String(m.duenoId) : '',
    nombre: m.nombre ?? '',
    especie: String(m.especie ?? '').trim().toLowerCase(),
    raza: m.raza ?? '',
    sexo: normalizarSexoFrontend(m.sexo),
    fechaNacimiento: m.fechaNacimiento ?? '',
    esterilizada: m.esterilizada ? 'si' : 'no',
    comentario: m.comentario ?? '',
    duenoNombre: m.duenoNombre ?? '',
    duenoCorreo: m.duenoCorreo ?? '',
    duenoTelefono: m.duenoTelefono ?? '',
  };
}

function aMascotaBackend(datos) {
  const nombreLimpio = String(datos.nombre ?? datos.nombreMascota ?? '').trim();
  const especieLimpia = String(datos.especie ?? '').trim();
  const razaLimpia = String(datos.raza ?? '').trim();
  const comentarioLimpio = String(datos.comentario ?? '').trim();

  const esterilizadaBool =
    typeof datos.esterilizada === 'boolean'
      ? datos.esterilizada
      : String(datos.esterilizada ?? '').toLowerCase() === 'si';

  return {
    nombre: nombreLimpio,
    especie: especieLimpia ? especieLimpia.charAt(0).toUpperCase() + especieLimpia.slice(1).toLowerCase() : '',
    raza: razaLimpia || null,
    sexo: normalizarSexoBackend(datos.sexo),
    fechaNacimiento: datos.fechaNacimiento || null,
    esterilizada: esterilizadaBool,
    comentario: comentarioLimpio || null,
  };
}

export async function listarMascotas() {
  try {
    const respuesta = await api.get('/mascotas');
    return respuesta.data.map(aMascotaFrontend);
  } catch (error) {
    throw crearErrorDeApi(error);
  }
}

export async function listarMascotasDeUsuario() {
  return listarMascotas();
}

export async function obtenerMascota(id) {
  try {
    const respuesta = await api.get(`/mascotas/${id}`);
    return aMascotaFrontend(respuesta.data);
  } catch (error) {
    if (error.response?.status === 404) return null;
    throw crearErrorDeApi(error);
  }
}

export async function registrarMascota(datos, token) {
  try {
    const config = token ? { headers: { Authorization: 'Bearer ' + token } } : undefined;
    const respuesta = await api.post('/mascotas', aMascotaBackend(datos), config);
    return aMascotaFrontend(respuesta.data);
  } catch (error) {
    throw crearErrorDeApi(error);
  }
}

// El personal (recepcionista o administrador) registra la mascota de un dueño que llega a la veterinaria
export async function registrarMascotaDeDueno(duenoId, datos) {
  try {
    const respuesta = await api.post(`/mascotas/dueno/${duenoId}`, aMascotaBackend(datos));
    return aMascotaFrontend(respuesta.data);
  } catch (error) {
    throw crearErrorDeApi(error);
  }
}

export function actualizarDatosDueno() {
  return undefined;
}