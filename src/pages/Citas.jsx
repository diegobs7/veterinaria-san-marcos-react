import { useState, useEffect } from 'react';
import { useTituloPagina } from '../Hooks/useTituloPagina';

import TemplateCitas from '../components/templates/TemplateCitas';
import ListaCitasUsuario from '../components/organisms/ListaCitasUsuarios';
import ModalConfirmacion from '../components/molecules/ModalConfirmacion';
import DatoResumen from '../components/molecules/DatoResumen';
import Alerta from '../components/molecules/Alerta';
import Subtitulo from '../components/atoms/Subtitulo';
import Parrafo from '../components/atoms/Parrafo';
import Boton from '../components/atoms/Boton';

import { listarCitas, cancelarCita, obtenerComprobanteCita } from '../services/citasService';
import { separarCitas } from '../utils/ClasificarCitas';
import { formatearPrecio } from '../utils/precios';

function Citas() {
    useTituloPagina('Mis Citas');
    const [citas, setCitas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    const [modalAbierto, setModalAbierto] = useState(false);
    const [idCitaSeleccionada, setIdCitaSeleccionada] = useState(null);
    const [comprobante, setComprobante] = useState(null);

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

    const verComprobante = async (idCita) => {
        try {
            const datos = await obtenerComprobanteCita(idCita);
            setComprobante(datos);
            setError('');
        } catch (e) {
            setError(e.message);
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
                <Alerta variante="danger" titulo="No se pudo completar la acción." texto={error} clasesExtras="mb-4" />
            )}

            {cargando ? (
                <Parrafo clasesExtras="text-muted">Cargando tus citas…</Parrafo>
            ) : (
                <>
                    <Subtitulo nivel="h3" texto="Próximas citas" clasesExtras="h4 mb-3" />
                    <ListaCitasUsuario
                        citas={proximas}
                        onCancelar={solicitarCancelacion}
                        onVerComprobante={verComprobante}
                    />

                    {historial.length > 0 && (
                        <>
                            <Subtitulo nivel="h3" texto="Historial" clasesExtras="h4 mt-5 mb-3" />
                            <ListaCitasUsuario
                                citas={historial}
                                onVerComprobante={verComprobante}
                            />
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

            {comprobante && (
                <>
                    <div className="modal fade show d-block" tabIndex="-1" role="dialog" aria-modal="true">
                        <div className="modal-dialog modal-dialog-centered">
                            <div className="modal-content shadow-lg border-0 rounded-4">
                                <div className="modal-header border-0 pb-0">
                                    <Subtitulo
                                        nivel="h5"
                                        texto={`Comprobante ${comprobante.codigo || ''}`}
                                        clasesExtras="modal-title fw-bold text-primary"
                                    />
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() => setComprobante(null)}
                                        aria-label="Cerrar"
                                    />
                                </div>
                                <div className="modal-body py-3">
                                    <DatoResumen
                                        etiqueta="Emitido:"
                                        valor={
                                            comprobante.fechaEmision
                                                ? new Date(comprobante.fechaEmision).toLocaleString('es-CL')
                                                : '—'
                                        }
                                    />
                                    <DatoResumen etiqueta="Dueño:" valor={comprobante.dueno || '—'} />
                                    <DatoResumen etiqueta="Mascota:" valor={`${comprobante.mascota || '—'} (${comprobante.especie || '—'})`} />
                                    <DatoResumen etiqueta="Servicio:" valor={comprobante.servicio || '—'} />
                                    <DatoResumen etiqueta="Fecha:" valor={comprobante.fecha || '—'} />
                                    <DatoResumen etiqueta="Hora:" valor={comprobante.hora || '—'} />
                                    {comprobante.descuento > 0 && (
                                        <DatoResumen etiqueta="Descuento:" valor={`${comprobante.descuento}%`} />
                                    )}
                                    <DatoResumen
                                        etiqueta="Total:"
                                        valor={comprobante.precio != null ? formatearPrecio(comprobante.precio) : '—'}
                                    />
                                    <DatoResumen etiqueta="Estado:" valor={comprobante.estado || '—'} />
                                </div>
                                <div className="modal-footer border-0 bg-light rounded-bottom-4">
                                    <Boton
                                        tipoBoton="button"
                                        variante="primary"
                                        texto="Cerrar"
                                        onClick={() => setComprobante(null)}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="modal-backdrop fade show"></div>
                </>
            )}
        </TemplateCitas>
    );
}

export default Citas;
