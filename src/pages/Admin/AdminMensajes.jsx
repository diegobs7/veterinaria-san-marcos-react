import TemplateAdmin from '../../components/templates/TemplateAdmin';
import EncabezadoAdmin from '../../components/molecules/EncabezadoAdmin';
import Alerta from '../../components/molecules/Alerta';
import ListaMensajesContacto from '../../components/organisms/ListaMensajesContacto';
import ListaEvaluaciones from '../../components/organisms/ListaEvaluaciones';
import { useTituloPagina } from '../../Hooks/useTituloPagina';
import { useReporteActual } from '../../Hooks/useReporteActual';
import { listarMensajesContacto } from '../../services/contactoService';
import { listarEvaluaciones } from '../../services/evaluacionService';

function AdminMensajes() {
    useTituloPagina('Mensajes y evaluaciones');

    const mensajes = useReporteActual(listarMensajesContacto);
    const evaluaciones = useReporteActual(listarEvaluaciones);
    const errorCarga = mensajes.error || evaluaciones.error;

    return (
        <TemplateAdmin>
            <EncabezadoAdmin
                titulo="Mensajes y evaluaciones"
                descripcion="Mensajes enviados desde Contacto y evaluaciones de la atención, del más reciente al más antiguo."
            />

            {errorCarga && (
                <Alerta variante="danger" titulo="No se pudo cargar la información." texto={errorCarga} clasesExtras="mb-4" />
            )}

            <div className="row g-4">
                <div className="col-12 col-lg-6">
                    <ListaMensajesContacto mensajes={mensajes.datos} cargando={mensajes.cargando} />
                </div>
                <div className="col-12 col-lg-6">
                    <ListaEvaluaciones evaluaciones={evaluaciones.datos} cargando={evaluaciones.cargando} />
                </div>
            </div>
        </TemplateAdmin>
    );
}

export default AdminMensajes;
