import { useState } from 'react';
import { useParams } from 'react-router-dom';
import TemplateAdmin from '../../components/templates/TemplateAdmin';
import HistorialClinico from '../../components/organisms/HistorialClinico';
import ModalConfirmacion from '../../components/molecules/ModalConfirmacion';
import Parrafo from '../../components/atoms/Parrafo';
import Enlace from '../../components/atoms/Enlace';
import { useHistorialClinico } from '../../Hooks/useHistorialClinico';
import { useTituloPagina } from '../../Hooks/useTituloPagina';

function AdminMascotaHistorial() {
    useTituloPagina('Historial clínico de la mascota');
    const { id } = useParams();
    const h = useHistorialClinico(id);
    const [pendiente, setPendiente] = useState(null);
    const [mensajeAccion, setMensajeAccion] = useState('');

    const confirmarEliminar = async () => {
        const { tipo, itemId } = pendiente;
        setPendiente(null);
        try {
            if (tipo === 'consulta') await h.quitarConsulta(itemId);
            else await h.quitarVacuna(itemId);
            setMensajeAccion('');
        } catch (error) {
            setMensajeAccion(error.message);
        }
    };

    return (
        <TemplateAdmin>
            <Enlace to="/admin/mascotas" texto="← Volver a mascotas" />
            <div className="mt-3">
                {h.cargando && <Parrafo clasesExtras="text-muted">Cargando historial...</Parrafo>}
                {!h.cargando && h.error && <Parrafo clasesExtras="text-danger fw-bold">{h.error}</Parrafo>}
                {!h.cargando && !h.error && h.mascota && (
                    <HistorialClinico
                        mascota={h.mascota}
                        consultas={h.consultas}
                        vacunas={h.vacunas}
                        puedeRegistrar
                        mensajeAccion={mensajeAccion}
                        onRegistrarConsulta={h.agregarConsulta}
                        onRegistrarVacuna={h.agregarVacuna}
                        onEliminarConsulta={(itemId) => setPendiente({ tipo: 'consulta', itemId })}
                        onEliminarVacuna={(itemId) => setPendiente({ tipo: 'vacuna', itemId })}
                    />
                )}
            </div>
            <ModalConfirmacion
                abierto={Boolean(pendiente)}
                titulo={pendiente?.tipo === 'consulta' ? 'Eliminar consulta' : 'Eliminar vacuna'}
                mensaje="Se borrará del historial clínico y no se puede deshacer."
                textoConfirmar="Sí, eliminar"
                textoCancelar="Volver"
                onConfirmar={confirmarEliminar}
                onCancelar={() => setPendiente(null)}
            />
        </TemplateAdmin>
    );
}

export default AdminMascotaHistorial;
