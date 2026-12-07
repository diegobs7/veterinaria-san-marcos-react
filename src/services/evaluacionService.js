import { api } from './api';
import { crearErrorDeApi } from './apiErrores';

// POST /evaluaciones (público, no necesita sesión). 400 si la calificación no está entre 1 y 5
export async function registrarEvaluacion(datos) {
    try {
        const respuesta = await api.post('/evaluaciones', datos);
        return respuesta.data;
    } catch (error) {
        throw crearErrorDeApi(error);
    }
}

// GET /evaluaciones (solo administrador): de la evaluación más reciente a la más antigua
export async function listarEvaluaciones() {
    try {
        const respuesta = await api.get('/evaluaciones');
        return respuesta.data;
    } catch (error) {
        throw crearErrorDeApi(error);
    }
}
