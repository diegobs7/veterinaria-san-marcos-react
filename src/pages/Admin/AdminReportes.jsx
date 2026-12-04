import TemplateAdmin from '../../components/templates/TemplateAdmin';
import EncabezadoAdmin from '../../components/molecules/EncabezadoAdmin';
import Alerta from '../../components/molecules/Alerta';
import FiltroPeriodoReporte from '../../components/organisms/FiltroPeriodoReporte';
import TarjetasEstadoReporte from '../../components/organisms/TarjetasEstadoReporte';
import TablaDemandaServicios from '../../components/organisms/TablaDemandaServicios';
import TablaItemsCriticos from '../../components/organisms/TablaItemsCriticos';
import PerfilAdministrador from '../../components/organisms/PerfilAdministrador';
import { useTituloPagina } from '../../Hooks/useTituloPagina';
import { useServicios } from '../../Hooks/useServicios';
import { useReporteAtenciones } from '../../Hooks/useReporteAtenciones';
import { useTotalUsuarios } from '../../Hooks/useTotalUsuarios';
import { obtenerSesion } from '../../utils/sesionAdmin';
import { demandaPorServicio } from '../../utils/demandaServicios';
import { itemsCriticos, DURACION_CRITICA_MIN } from '../../utils/itemsCriticos';

function AdminReportes() {
    useTituloPagina('Reportes y Perfil Admin');

    const { servicios } = useServicios();
    const totalUsuarios = useTotalUsuarios();
    const sesion = obtenerSesion();
    const {
        valores, onCambio, manejarSubmit, reporte, cargando, errorPeriodo, errorCarga,
    } = useReporteAtenciones();

    return (
        <TemplateAdmin>
            <EncabezadoAdmin
                titulo="Reportes del Sistema y Perfil"
                descripcion="Métricas operativas de citas por período, catálogo de servicios y datos del administrador activo."
            />

            <FiltroPeriodoReporte
                valores={valores}
                onCambio={onCambio}
                manejarSubmit={manejarSubmit}
                mensajeError={errorPeriodo}
                cargando={cargando}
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
                    <PerfilAdministrador
                        nombre={sesion?.nombre || 'Administrador'}
                        correo={sesion?.correo || 'Sin sesión'}
                        rol={sesion?.rol || 'Administrador'}
                        totalUsuarios={totalUsuarios}
                    />
                </div>
            </div>

            {reporte && (
                <TablaItemsCriticos
                    filas={itemsCriticos(servicios, reporte.porServicio)}
                    duracionCriticaMin={DURACION_CRITICA_MIN}
                />
            )}
        </TemplateAdmin>
    );
}

export default AdminReportes;