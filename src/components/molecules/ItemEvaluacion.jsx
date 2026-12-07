import Parrafo from '../atoms/Parrafo';
import { estrellasDe } from '../../utils/resumenEvaluaciones';

function ItemEvaluacion(props) {
    const e = props.evaluacion;
    const estrellas = estrellasDe(e.calificacion);

    return (
        <li className="list-group-item px-0">
            <div className="d-flex flex-column flex-sm-row justify-content-between gap-1">
                <span className="fs-5 lh-1" role="img" aria-label={`${e.calificacion} de 5 estrellas`}>
                    <span className="text-warning">{estrellas.llenas}</span>
                    <span className="text-body-tertiary">{estrellas.vacias}</span>
                </span>
                <span className="text-muted small text-nowrap">{new Date(e.fecha).toLocaleString('es-CL')}</span>
            </div>
            <div className="small text-break">{e.correo || 'Sin sesión iniciada'}</div>
            {e.comentario && <Parrafo clasesExtras="mb-0 mt-2 text-break">{e.comentario}</Parrafo>}
        </li>
    );
}

export default ItemEvaluacion;
