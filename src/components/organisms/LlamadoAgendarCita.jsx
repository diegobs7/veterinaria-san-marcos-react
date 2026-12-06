import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Subtitulo from '../atoms/Subtitulo';
import Parrafo from '../atoms/Parrafo';
import Boton from '../atoms/Boton';
import Enlace from '../atoms/Enlace';
import Alerta from '../molecules/Alerta';
import { obtenerSesion } from '../../utils/sesionAdmin';

function LlamadoAgendarCita() {
    const navigate = useNavigate();
    const [mostrarAviso, setMostrarAviso] = useState(false);

    // Las citas se agendan desde el detalle de un servicio y solo con sesión iniciada
    const manejarClic = () => {
        if (obtenerSesion()) {
            navigate('/servicios');
        } else {
            setMostrarAviso(true);
        }
    };

    return (
        <section className="fondo-clinica rounded-4 p-4 p-md-5 mt-5 mb-5 text-center">
            <Subtitulo nivel="h3" texto="Agenda la visita de tu mascota" clasesExtras="h4 mb-2" />
            <Parrafo clasesExtras="mb-3">Elige el servicio y el horario que mejor te acomode.</Parrafo>
            <Boton tipoBoton="button" variante="light" texto="Agendar una cita" onClick={manejarClic} />

            {mostrarAviso && (
                <div className="mt-4">
                    <Alerta
                        variante="warning"
                        titulo="Necesitas una cuenta para agendar."
                        texto="Inicia sesión o crea una cuenta para reservar la hora de tu mascota."
                        clasesExtras="mb-3"
                    />
                    <div className="d-flex flex-wrap justify-content-center gap-2">
                        <Enlace to="/login" texto="Iniciar sesión" clasesExtras="btn btn-light" />
                        <Enlace to="/registro" texto="Crear cuenta" clasesExtras="btn btn-outline-light" />
                    </div>
                </div>
            )}
        </section>
    );
}

export default LlamadoAgendarCita;