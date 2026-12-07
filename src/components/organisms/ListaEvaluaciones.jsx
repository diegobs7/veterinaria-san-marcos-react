import Subtitulo from '../atoms/Subtitulo';
import Parrafo from '../atoms/Parrafo';
import Badge from '../atoms/Badge';
import ItemEvaluacion from '../molecules/ItemEvaluacion';
import { promedioCalificacion } from '../../utils/resumenEvaluaciones';

function ListaEvaluaciones(props) {
    const evaluaciones = props.evaluaciones;

    return (
        <div className="card border-0 shadow-sm rounded-4 bg-white p-3 p-sm-4 h-100">
            <Subtitulo nivel="h3" texto="Evaluaciones de la atención" clasesExtras="h5 fw-bold mb-3" />

            {props.cargando ? (
                <Parrafo clasesExtras="text-muted mb-0">Cargando evaluaciones...</Parrafo>
            ) : !evaluaciones ? (
                <Parrafo clasesExtras="text-muted mb-0">No se pudo cargar la lista.</Parrafo>
            ) : evaluaciones.length === 0 ? (
                <Parrafo clasesExtras="text-muted mb-0">Aún no hay evaluaciones.</Parrafo>
            ) : (
                <>
                    <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                        <Badge variante="primary" texto={`Promedio ${promedioCalificacion(evaluaciones)} de 5`} clasesExtras="px-2 py-1" />
                        <span className="text-muted small">
                            {evaluaciones.length} {evaluaciones.length === 1 ? 'evaluación' : 'evaluaciones'}
                        </span>
                    </div>
                    <ul className="list-group list-group-flush overflow-auto" style={{ maxHeight: '32rem' }}>
                        {evaluaciones.map((e) => (
                            <ItemEvaluacion key={e.id} evaluacion={e} />
                        ))}
                    </ul>
                </>
            )}
        </div>
    );
}

export default ListaEvaluaciones;
