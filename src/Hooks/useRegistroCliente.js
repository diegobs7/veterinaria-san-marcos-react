import { useState } from 'react';
import { registrar } from '../services/authService';
import { registrarMascotaDeDueno } from '../services/mascotaService';
import { obtenerMensajeError } from '../services/apiErrores';
import { registroRequestDto } from '../dto/auth.dto';
import { validarRegistro, validarMascota } from '../utils/validaciones/ValidarLogin_Registro';

const DUENO_VACIO = {
    nombreCompleto: '',
    rut: '',
    telefono: '',
    correo: '',
    direccion: '',
    contra: '',
};

const MASCOTA_VACIA = {
    nombreMascota: '',
    especie: '',
    raza: '',
    sexo: '',
    fechaNacimiento: '',
    comentario: '',
    esterilizada: 'no',
};

// Registro de un cliente nuevo hecho por el personal: primero crea al dueño y luego sus mascotas
export function useRegistroCliente() {
    const [valoresDueno, setValoresDueno] = useState(DUENO_VACIO);
    const [erroresDueno, setErroresDueno] = useState({});
    const [dueno, setDueno] = useState(null);

    const [valoresMascota, setValoresMascota] = useState(MASCOTA_VACIA);
    const [erroresMascota, setErroresMascota] = useState({});
    const [mascotas, setMascotas] = useState([]);

    const [mensaje, setMensaje] = useState(null);
    const [enviando, setEnviando] = useState(false);

    const cambiarDueno = (campo) => (e) => {
        setValoresDueno({ ...valoresDueno, [campo]: e.target.value });
        setErroresDueno({ ...erroresDueno, [campo]: '' });
    };

    const cambiarMascota = (campo) => (e) => {
        setValoresMascota({ ...valoresMascota, [campo]: e.target.value });
        setErroresMascota({ ...erroresMascota, [campo]: '' });
    };

    const enviarDueno = async (e) => {
        e.preventDefault();

        const nuevosErrores = validarRegistro(valoresDueno);
        setErroresDueno(nuevosErrores);
        if (Object.keys(nuevosErrores).length > 0) {
            setMensaje(null);
            return;
        }

        setEnviando(true);
        setMensaje(null);
        try {
            const creado = await registrar(registroRequestDto(valoresDueno));
            setDueno({ id: creado.id, nombre: creado.nombre, correo: creado.email });
            setMensaje({ texto: 'Cliente registrado. Ahora puedes agregar a su mascota.', esError: false });
        } catch (error) {
            const texto = obtenerMensajeError(error);
            if (error.response?.status === 409) {
                const campo = texto.includes('RUT') ? 'rut' : 'correo';
                setErroresDueno({ ...nuevosErrores, [campo]: texto });
            }
            setMensaje({ texto, esError: true });
        } finally {
            setEnviando(false);
        }
    };

    const enviarMascota = async (e) => {
        e.preventDefault();

        const nuevosErrores = validarMascota(valoresMascota);
        setErroresMascota(nuevosErrores);
        if (Object.keys(nuevosErrores).length > 0) {
            setMensaje(null);
            return;
        }

        setEnviando(true);
        setMensaje(null);
        try {
            const creada = await registrarMascotaDeDueno(dueno.id, {
                nombre: valoresMascota.nombreMascota,
                especie: valoresMascota.especie,
                raza: valoresMascota.raza,
                sexo: valoresMascota.sexo,
                fechaNacimiento: valoresMascota.fechaNacimiento,
                comentario: valoresMascota.comentario,
                esterilizada: valoresMascota.esterilizada,
            });
            setMascotas([...mascotas, creada]);
            setValoresMascota(MASCOTA_VACIA);
            setMensaje({ texto: `Mascota ${creada.nombre} registrada.`, esError: false });
        } catch (error) {
            setMensaje({ texto: error.message, esError: true });
        } finally {
            setEnviando(false);
        }
    };

    // Deja la pantalla lista para el siguiente cliente
    const nuevoCliente = () => {
        setValoresDueno(DUENO_VACIO);
        setErroresDueno({});
        setDueno(null);
        setValoresMascota(MASCOTA_VACIA);
        setErroresMascota({});
        setMascotas([]);
        setMensaje(null);
    };

    return {
        dueno,
        valoresDueno,
        erroresDueno,
        cambiarDueno,
        enviarDueno,
        valoresMascota,
        erroresMascota,
        cambiarMascota,
        enviarMascota,
        mascotas,
        mensaje,
        enviando,
        nuevoCliente,
    };
}
