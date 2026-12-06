import Parrafo from '../atoms/Parrafo';
import Boton from '../atoms/Boton';
import DatoResumen from './DatoResumen';
import { formatearFecha } from '../../utils/formatoClinico';

function ItemConsulta(props) {
    const c = props.consulta;

    return (
        <li className="list-group-item">
            <div className="d-flex justify-content-between align-items-start gap-2">
                <Parrafo clasesExtras="fw-bold">{formatearFecha(c.fecha)} · {c.motivo}</Parrafo>
                {props.onEliminar && (
                    <Boton
                        tipoBoton="button"
                        texto="Eliminar"
                        variante="outline-danger"
                        clasesExtras="btn-sm"
                        ariaLabel={`Eliminar la consulta del ${formatearFecha(c.fecha)}`}
                        onClick={() => props.onEliminar(c.id)}
                    />
                )}
            </div>
            {c.diagnostico && <DatoResumen etiqueta="Diagnóstico:" valor={c.diagnostico} />}
            {c.tratamiento && <DatoResumen etiqueta="Tratamiento:" valor={c.tratamiento} />}
            {c.medicamentos && <DatoResumen etiqueta="Medicamentos:" valor={c.medicamentos} />}
            {c.proximoControl && (
                <DatoResumen etiqueta="Próximo control:" valor={formatearFecha(c.proximoControl)} />
            )}
            <Parrafo clasesExtras="small text-secondary">Registrada por {c.registradaPor}</Parrafo>
        </li>
    );
}

export default ItemConsulta;
