import { useState, useEffect } from 'react';
import { useTituloPagina } from '../Hooks/useTituloPagina';

import TemplateCitas from '../components/templates/TemplateCitas';
import ListaCitasUsuario from '../components/organisms/ListaCitasUsuarios';
import ModalConfirmacion from '../components/molecules/ModalConfirmacion';
import Alerta from '../components/molecules/Alerta';
import Subtitulo from '../components/atoms/Subtitulo';
import Parrafo from '../components/atoms/Parrafo';

import { listarCitas, cancelarCita } from '../services/citasService';
import { separarCitas } from '../utils/ClasificarCitas';

function Citas() {
    useTituloPagina('Mis Citas');
    const [citas, setCitas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    const [modalAbierto, setModalAbierto] = useState(false);
    const [idCitaSeleccionada, setIdCitaSeleccionada] = useState(null);

    // El backend devuelve solo las citas del dueño que tiene la sesión (lo sabe por el token)
    useEffect(() => {
        listarCitas()
            .then((lista) => setCitas(lista))
            .catch((e) => setError(e.message))
            .finally(() => setCargando(false));
    }, []);

    const solicitarCancelacion = (idCita) => {
        setIdCitaSeleccionada(idCita);
        setModalAbierto(true);
    };

    const cerrarModal = () => {
        setModalAbierto(false);
        setIdCitaSeleccionada(null);
    };

    const confirmarCancelacion = async () => {
        if (!idCitaSeleccionada) return;
        try {
            await cancelarCita(idCitaSeleccionada);
            setCitas(await listarCitas());
            setError('');
        } catch (e) {
            setError(e.message);
        } finally {
            cerrarModal();
        }
    };

    const { proximas, historial } = separarCitas(citas);

    return (
        <TemplateCitas>
            <Subtitulo
                texto="Mis Citas Médicas"
                clasesExtras="text-center text-primary fw-bold mb-5"
            />

            {error && (
                <Alerta variante="danger" titulo="No se pudieron cargar tus citas." texto={error} clasesExtras="mb-4" />
            )}

            {cargando ? (
                <Parrafo clasesExtras="text-muted">Cargando tus citas…</Parrafo>
            ) : (
                <>
                    <Subtitulo nivel="h3" texto="Próximas citas" clasesExtras="h4 mb-3" />
                    <ListaCitasUsuario citas={proximas} onCancelar={solicitarCancelacion} />

                    {historial.length > 0 && (
                        <>
                            <Subtitulo nivel="h3" texto="Historial" clasesExtras="h4 mt-5 mb-3" />
                            <ListaCitasUsuario citas={historial} />
                        </>
                    )}
                </>
            )}

            <ModalConfirmacion
                abierto={modalAbierto}
                titulo="Cancelar Cita"
                mensaje="¿Estás seguro de que deseas cancelar esta cita médica? Quedará en tu historial como cancelada."
                onConfirmar={confirmarCancelacion}
                onCancelar={cerrarModal}
            />
        </TemplateCitas>
    );
}

export default Citas;
