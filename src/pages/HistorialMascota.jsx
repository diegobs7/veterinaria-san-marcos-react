import { useParams } from 'react-router-dom';
import TemplatePagina from '../components/templates/TemplatePagina';
import HistorialClinico from '../components/organisms/HistorialClinico';
import Parrafo from '../components/atoms/Parrafo';
import Enlace from '../components/atoms/Enlace';
import { useHistorialClinico } from '../Hooks/useHistorialClinico';
import { useTituloPagina } from '../Hooks/useTituloPagina';

function HistorialMascota() {
    useTituloPagina('Historial clínico');
    const { id } = useParams();
    const { mascota, consultas, vacunas, cargando, error } = useHistorialClinico(id);

    return (
        <TemplatePagina titulo="Historial clínico" descripcion="Consultas y vacunas registradas por la clínica.">
            <Enlace to="/perfil" texto="← Volver a mi perfil" />
            <div className="mt-3 mb-5">
                {cargando && <Parrafo clasesExtras="text-muted">Cargando historial...</Parrafo>}
                {!cargando && error && <Parrafo clasesExtras="text-danger fw-bold">{error}</Parrafo>}
                {!cargando && !error && mascota && (
                    <HistorialClinico mascota={mascota} consultas={consultas} vacunas={vacunas} puedeRegistrar={false} />
                )}
            </div>
        </TemplatePagina>
    );
}

export default HistorialMascota;
