import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Subtitulo from "../atoms/Subtitulo";
import Boton from "../atoms/Boton";
import Enlace from "../atoms/Enlace";
import Parrafo from "../atoms/Parrafo";
import CampoFormulario from "../molecules/CampoFormulario";
import CampoSelector from "../molecules/CampoSelector";
import ModalConfirmacion from "../molecules/ModalConfirmacion";
import ResultadoSolicitud from "../molecules/ResultadoSolicitud";
import ErrorSolicitud from "../molecules/ErrorSolicitud";
import DatoResumen from "../molecules/DatoResumen";
import validarReserva from "../../utils/validaciones/ValidarReserva";
import { validarSolicitudCita } from "../../utils/solicitudes";
import { useServicios } from "../../Hooks/useServicios";
import { HORARIOS } from "../../data/OpcionesReserva";
import { filtrarMascotasCompatibles, crearOpcionesMascotas } from "../../utils/MascotasReserva";
import { obtenerSesion } from "../../utils/sesionAdmin";
import { crearCita } from "../../services/citasService";
import { listarMascotasDeUsuario } from "../../services/mascotaService";
import { verificarSesion } from "../../services/authService";

const VALORES_INICIALES = {
    mascotaId: '',
    fecha: '',
    horario: ''
};

function FormularioReserva(props) {
    const [valores, setValores] = useState(VALORES_INICIALES);
    const [errores, setErrores] = useState({});
    const [solicitudEnviada, setSolicitudEnviada] = useState(null);
    const [errorSolicitud, setErrorSolicitud] = useState("");
    const [modalLoginAbierto, setModalLoginAbierto] = useState(false);
    const [enviando, setEnviando] = useState(false);

    const navigate = useNavigate();
    const { servicios } = useServicios();

    const sesion = obtenerSesion();
    const [perfil, setPerfil] = useState(null);
    const correoCliente = sesion?.correo || '';

    useEffect(() => {
    if (!sesion) return;
    let activo = true;
    verificarSesion()
        .then((datos) => {
            if (activo) setPerfil(datos);
        })
        .catch(() => {});
    return () => { activo = false; };
    }, [sesion?.token]);

    const mascotasCompatibles = sesion
        ? filtrarMascotasCompatibles(listarMascotasDeUsuario(sesion.correo), props.especies)
        : [];

    const manejarCambio = (campo) => (e) => {
        setValores({ ...valores, [campo]: e.target.value });
        setErrores({ ...errores, [campo]: "" });
    };

    const manejarReintentar = () => {
        setSolicitudEnviada(null);
        setValores(VALORES_INICIALES);
        setErrores({});
    };

    const manejarReintentarError = () => {
         setErrorSolicitud("");
     };

    const manejarSubmit = async (e) => {
        e.preventDefault();

        if (!sesion) {
            setModalLoginAbierto(true);
            return;
        }

        const erroresValidacion = validarReserva(valores);
        setErrores(erroresValidacion);
        if (Object.keys(erroresValidacion).length > 0) return;

        const mascota = mascotasCompatibles.find((m) => m.id === valores.mascotaId);

        const nuevaCita = {
            servicioId: props.servicioId,
            mascotaId: mascota.id,
            mascota: mascota.nombre,
            especie: mascota.especie,
            fecha: valores.fecha,
            hora: valores.horario
        };

        // Revisiones rápidas antes de llamar al backend (servicio vigente y fecha futura).
        // Si la mascota ya tiene una cita a esa hora, el backend responde 409
        const problema = validarSolicitudCita(nuevaCita, { servicios, citas: [] });
        if (problema) {
            setErrorSolicitud(problema);
            return;
        }

        setEnviando(true);
        try {
            const cita = await crearCita(nuevaCita);
            // El precio referencial lo conoce la página del servicio, no la cita
            setSolicitudEnviada({ ...cita, precio: props.precio });
            setValores(VALORES_INICIALES);
        } catch (error) {
            setErrorSolicitud(error.message);
        } finally {
            setEnviando(false);
        }
    };

    const irAlLogin = () => {
        setModalLoginAbierto(false);
        navigate('/login');
    };

    const cerrarModal = () => {
        setModalLoginAbierto(false);
    };

    if (errorSolicitud) {
         return (
             <ErrorSolicitud
                 mensaje={errorSolicitud}
                 onReintentar={manejarReintentarError}
             />
         );
    }

    if (solicitudEnviada) {
        return (
            <ResultadoSolicitud
                solicitud={solicitudEnviada}
                onReintentar={manejarReintentar}
            />
        );
    }

    return (
        <>
            <form onSubmit={manejarSubmit} noValidate>
                <Subtitulo nivel="h2" texto="Agendar una cita" clasesExtras="h4 mb-3" />

                {sesion && (
                    <div className="bg-light border rounded-3 p-3 mb-3">
                        <Parrafo clasesExtras="fw-semibold mb-2 small text-uppercase text-muted">
                            Datos del solicitante
                        </Parrafo>
                        <DatoResumen
                            etiqueta="Nombre:"
                            valor={perfil?.nombre || sesion?.nombre || '—'}
                        />
                        <DatoResumen
                            etiqueta="Apellidos:"
                            valor={perfil?.apellidos || sesion?.apellidos || '—'}
                        />
                        <DatoResumen etiqueta="Correo:" valor={correoCliente} />
                    </div>
                )}

                <CampoSelector
                    id="mascota-cita"
                    textoLabel="Mascota"
                    textoDefecto="Selecciona una mascota"
                    opciones={crearOpcionesMascotas(mascotasCompatibles)}
                    value={valores.mascotaId}
                    onChange={manejarCambio("mascotaId")}
                    error={errores.mascotaId}
                    mensajeError={errores.mascotaId}
                />

                {sesion && mascotasCompatibles.length === 0 && (
                    <Parrafo clasesExtras="text-muted small mb-3">
                        No tienes mascotas registradas compatibles con este servicio.{" "}
                        <Enlace to="/perfil" texto="Agrega una desde tu perfil" />
                    </Parrafo>
                )}

                <CampoFormulario
                    id="fecha-cita"
                    textoLabel="Fecha preferida"
                    tipo="date"
                    value={valores.fecha}
                    onChange={manejarCambio("fecha")}
                    error={errores.fecha}
                    mensajeError={errores.fecha}
                />

                <CampoSelector
                    id="hora-cita"
                    textoLabel="Hora preferida"
                    textoDefecto="Selecciona una hora"
                    opciones={HORARIOS}
                    value={valores.horario}
                    onChange={manejarCambio("horario")}
                    error={errores.horario}
                    mensajeError={errores.horario}
                />

                <Boton
                    texto={enviando ? "Enviando solicitud..." : "Confirmar reserva"}
                    tipoBoton="submit"
                    deshabilitado={enviando}
                />
            </form>

            <ModalConfirmacion
                abierto={modalLoginAbierto}
                titulo="Inicio de sesión requerido"
                mensaje="Para agendar una cita médica para tu mascota, necesitas iniciar sesión en tu cuenta de cliente."
                textoConfirmar="Ir a Iniciar Sesión"
                textoCancelar="Cerrar"
                varianteConfirmar="primary"
                onConfirmar={irAlLogin}
                onCancelar={cerrarModal}
            />
        </>
    );
}

export default FormularioReserva;