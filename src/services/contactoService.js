import { api } from './api';
import { crearErrorDeApi } from './apiErrores';

// POST /contacto (público, no necesita sesión). 400 si el nombre, el correo o el mensaje son inválidos
export async function registrarMensajeContacto(datos) {
    try {
        const respuesta = await api.post('/contacto', datos);
        return respuesta.data;
    } catch (error) {
        throw crearErrorDeApi(error);
    }
}

// GET /contacto (solo administrador): del mensaje más reciente al más antiguo
export async function listarMensajesContacto() {
    try {
        const respuesta = await api.get('/contacto');
        return respuesta.data;
    } catch (error) {
        throw crearErrorDeApi(error);
    }
}
