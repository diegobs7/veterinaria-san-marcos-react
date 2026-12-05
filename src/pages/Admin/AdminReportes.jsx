import TemplateAdmin from '../../components/templates/TemplateAdmin';
import EncabezadoAdmin from '../../components/molecules/EncabezadoAdmin';
import Alerta from '../../components/molecules/Alerta';
import FiltroPeriodoReporte from '../../components/organisms/FiltroPeriodoReporte';
import TarjetasEstadoReporte from '../../components/organisms/TarjetasEstadoReporte';
import TablaDemandaServicios from '../../components/organisms/TablaDemandaServicios';
import TarjetaPacientesNuevos from '../../components/organisms/TarjetaPacientesNuevos';
import TablaItemsCriticos from '../../components/organisms/TablaItemsCriticos';
import PerfilAdministrador from '../../components/organisms/PerfilAdministrador';
import { useTituloPagina } from '../../Hooks/useTituloPagina';
import { useServicios } from '../../Hooks/useServicios';
import { usePeriodoReporte } from '../../Hooks/usePeriodoReporte';
import { useReportePorPeriodo } from '../../Hooks/useReportePorPeriodo';
import { useTotalUsuarios } from '../../Hooks/useTotalUsuarios';
import { obtenerReporteAtenciones, obtenerPacientesNuevos } from '../../services/reporteService';
import { obtenerSesion } from '../../utils/sesionAdmin';
import { demandaPorServicio } from '../../utils/demandaServicios';
import { itemsCriticos, DURACION_CRITICA_MIN } from '../../utils/itemsCriticos';

function AdminReportes() {
    useTituloPagina('Reportes y Perfil Admin');

    const { servicios } = useServicios();
    const totalUsuarios = useTotalUsuarios();
    const sesion = obtenerSesion();
    const { valores, periodo, onCambio, manejarSubmit, errorPeriodo } = usePeriodoReporte();
    const atenciones = useReportePorPeriodo(obtenerReporteAtenciones, periodo);
    const pacientes = useReportePorPeriodo(obtenerPacientesNuevos, periodo);

    const reporte = atenciones.datos;
    const errorCarga = atenciones.error || pacientes.error;

    return (
        <TemplateAdmin>
            <EncabezadoAdmin
                titulo="Reportes del Sistema y Perfil"
                descripcion="Métricas operativas de citas y pacientes nuevos por período, catálogo de servicios y datos del administrador activo."
            />

            <FiltroPeriodoReporte
                valores={valores}
                onCambio={onCambio}
                manejarSubmit={manejarSubmit}
                mensajeError={errorPeriodo}
                cargando={atenciones.cargando || pacientes.cargando}
            />

            {errorCarga && (
                <Alerta variante="danger" titulo="No se pudo cargar el reporte." texto={errorCarga} clasesExtras="mb-4" />
            )}

            <TarjetasEstadoReporte total={reporte?.total} porEstado={reporte?.porEstado} />

            <div className="row g-4 mb-4">
                <div className="col-12 col-lg-7">
                    <TablaDemandaServicios filas={reporte ? demandaPorServicio(reporte.porServicio, servicios) : null} />
                </div>
                <div className="col-12 col-lg-5">
                    <TarjetaPacientesNuevos reporte={pacientes.datos} />
                </div>
            </div>

            <div className="row g-4">
                <div className="col-12 col-lg-7">
                    {reporte && (
                        <TablaItemsCriticos
                            filas={itemsCriticos(servicios, reporte.porServicio)}
                            duracionCriticaMin={DURACION_CRITICA_MIN}
                        />
                    )}
                </div>
                <div className="col-12 col-lg-5">
                    <PerfilAdministrador
                        nombre={sesion?.nombre || 'Administrador'}
                        correo={sesion?.correo || 'Sin sesión'}
                        rol={sesion?.rol || 'Administrador'}
                        totalUsuarios={totalUsuarios}
                    />
                </div>
            </div>
        </TemplateAdmin>
    );
}

export default AdminReportes;