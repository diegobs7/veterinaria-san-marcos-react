import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';

import TemplatePerfil from '../components/templates/TemplatePerfil';
import { useTituloPagina } from '../Hooks/useTituloPagina';
import { useVacunasPorVencer } from '../Hooks/useVacunasPorVencer';
import { obtenerSesion } from '../utils/sesionAdmin';
import { buscarUsuarioPorId, editarUsuario } from '../services/usuarioService';
import {
    listarMascotas,
    registrarMascota
} from '../services/mascotaService';
import validarPerfil, { validarFoto } from '../utils/validaciones/ValidarPerfil';
import { validarMascota } from '../utils/validaciones/ValidarLogin_Registro';

const VALORES_INICIALES_MASCOTA = {
    nombreMascota: '',
    especie: '',
    raza: '',
    sexo: '',
    fechaNacimiento: '',
    comentario: '',
    esterilizada: 'no',
};

function Perfil() {
    useTituloPagina('Mi perfil');

    const sesion = obtenerSesion();
    const idSesion = sesion?.id;
    const avisosVacunas = useVacunasPorVencer(30);

    const [usuario, setUsuario] = useState(
        sesion ? { id: sesion.id, correo: sesion.correo, nombre: sesion.nombre } : null
    );
    const [cargado, setCargado] = useState(false);
    const [guardando, setGuardando] = useState(false);

    const [valores, setValores] = useState({
        nombre: sesion?.nombre ?? '',
        telefono: '',
        direccion: '',
        foto: '',
    });
    const [errores, setErrores] = useState({});
    const [mensajePerfil, setMensajePerfil] = useState('');

    useEffect(() => {
        if (!idSesion) return;
        buscarUsuarioPorId(idSesion)
            .then((encontrado) => {
                if (!encontrado) return;
                setUsuario(encontrado);
                setValores((actuales) => ({
                    ...actuales,
                    nombre: encontrado.nombre,
                    telefono: encontrado.telefono,
                    direccion: encontrado.direccion,
                }));
                setCargado(true);
            })
            .catch(() => setMensajePerfil('No se pudieron cargar tus datos. Intenta de nuevo en un momento.'));
    }, [idSesion]);

    const [mascotas, setMascotas] = useState([]);

    useEffect(() => {
        if (!idSesion) {
            setMascotas([]);
            return;
        }
        let activo = true;
        listarMascotas()
            .then((lista) => {
                if (activo) setMascotas(lista);
            })
            .catch(() => {
                if (activo) setMascotas([]);
            });
        return () => { activo = false; };
    }, [idSesion]);

    const [mostrarFormularioMascota, setMostrarFormularioMascota] = useState(false);
    const [valoresMascota, setValoresMascota] = useState(VALORES_INICIALES_MASCOTA);
    const [erroresMascota, setErroresMascota] = useState({});
    const [mensajeMascota, setMensajeMascota] = useState('');
    const [mensajeMascotaEsError, setMensajeMascotaEsError] = useState(false);

    if (!usuario) {
        return <Navigate to="/login" replace />;
    }

    const manejarCambio = (campo) => (e) => {
        setValores({ ...valores, [campo]: e.target.value });
        setErrores({ ...errores, [campo]: '' });
        setMensajePerfil('');
    };

    const manejarFoto = (e) => {
        const archivo = e.target.files[0];
        if (!archivo) {
            return;
        }

        const mensaje = validarFoto(archivo);
        if (mensaje) {
            setErrores({ ...errores, foto: mensaje });
            return;
        }

        const lector = new FileReader();
        lector.onload = () => {
            setValores((actuales) => ({ ...actuales, foto: lector.result }));
            setErrores((actuales) => ({ ...actuales, foto: '' }));
            setMensajePerfil('');
        };
        lector.readAsDataURL(archivo);
    };

    const manejarSubmit = async (e) => {
        e.preventDefault();
        if (guardando) return;

        if (!cargado) {
            setMensajePerfil('Aún no se cargan tus datos. Espera un momento e intenta de nuevo.');
            return;
        }

        const nuevosErrores = validarPerfil(valores);
        if (errores.foto) {
            nuevosErrores.foto = errores.foto;
        }

        setErrores(nuevosErrores);

        if (Object.keys(nuevosErrores).length > 0) {
            setMensajePerfil('');
            return;
        }

        setGuardando(true);
        try {
            const actualizado = await editarUsuario(usuario.id, {
                ...usuario,
                nombre: valores.nombre.trim(),
                telefono: valores.telefono.trim(),
                direccion: valores.direccion.trim(),
            }, usuario.tipo);
            setUsuario(actualizado);
            setMascotas(await listarMascotas());
            setMensajePerfil('Tus datos se guardaron correctamente.');
        } catch (error) {
            setMensajePerfil(error.message);
        } finally {
            setGuardando(false);
        }
    };

    const alternarFormularioMascota = () => {
        setMostrarFormularioMascota((actual) => !actual);
        setValoresMascota(VALORES_INICIALES_MASCOTA);
        setErroresMascota({});
        setMensajeMascota('');
    };

    const manejarCambioMascota = (campo) => (e) => {
        setValoresMascota({ ...valoresMascota, [campo]: e.target.value });
        setErroresMascota({ ...erroresMascota, [campo]: '' });
        setMensajeMascota('');
    };

    const manejarSubmitMascota = async (e) => {
        e.preventDefault();

        const nuevosErrores = validarMascota(valoresMascota);
        setErroresMascota(nuevosErrores);

        if (Object.keys(nuevosErrores).length === 0) {
            try {
                await registrarMascota({
                    nombre: valoresMascota.nombreMascota.trim(),
                    especie: valoresMascota.especie,
                    raza: valoresMascota.raza.trim(),
                    sexo: valoresMascota.sexo,
                    fechaNacimiento: valoresMascota.fechaNacimiento,
                    comentario: valoresMascota.comentario.trim(),
                    esterilizada: valoresMascota.esterilizada,
                });

                setMascotas(await listarMascotas());
                setValoresMascota(VALORES_INICIALES_MASCOTA);
                setMostrarFormularioMascota(false);
                setMensajeMascotaEsError(false);
                setMensajeMascota('Mascota registrada correctamente.');
            } catch (error) {
                setMensajeMascotaEsError(true);
                setMensajeMascota(error.message);
            }
        } else {
            setMensajeMascota('');
        }
    };

    return (
        <TemplatePerfil
            usuario={usuario}
            valores={valores}
            errores={errores}
            onCambio={manejarCambio}
            onCambioFoto={manejarFoto}
            mensajePerfil={mensajePerfil}
            manejarSubmit={manejarSubmit}
            mascotas={mascotas}
            avisosVacunas={avisosVacunas}
            mostrarFormularioMascota={mostrarFormularioMascota}
            onAlternarFormularioMascota={alternarFormularioMascota}
            valoresMascota={valoresMascota}
            erroresMascota={erroresMascota}
            onCambioMascota={manejarCambioMascota}
            manejarSubmitMascota={manejarSubmitMascota}
            mensajeMascota={mensajeMascota}
            mensajeMascotaEsError={mensajeMascotaEsError}
        />
    );
}

export default Perfil;