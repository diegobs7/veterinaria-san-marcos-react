import { api } from './api';
import { crearErrorDeApi } from './apiErrores';
import { aReporteAtenciones, aPacientesNuevos, aCriticos } from '../utils/reporteMapper';
// GET /reportes/atenciones (solo administrador). Las fechas van como AAAA-MM-DD.
// 400 si falta una fecha o si "desde" es posterior a "hasta"
export async function obtenerReporteAtenciones(desde, hasta) {
    try {
        const respuesta = await api.get('/reportes/atenciones', { params: { desde, hasta } });
        return aReporteAtenciones(respuesta.data);
    } catch (error) {
        throw crearErrorDeApi(error);
    }
}

// GET /reportes/pacientes-nuevos (solo administrador): mascotas registradas en el período, por especie
export async function obtenerPacientesNuevos(desde, hasta) {
    try {
        const respuesta = await api.get('/reportes/pacientes-nuevos', { params: { desde, hasta } });
        return aPacientesNuevos(respuesta.data);
    } catch (error) {
        throw crearErrorDeApi(error);
    }
}


// GET /reportes/criticos (solo administrador): agenda libre de los próximos días y servicios con más citas activas.
// No lleva fechas: el backend mira desde hoy
export async function obtenerCriticos() {
    try {
        const respuesta = await api.get('/reportes/criticos');
        return aCriticos(respuesta.data);
    } catch (error) {
        throw crearErrorDeApi(error);
    }
}