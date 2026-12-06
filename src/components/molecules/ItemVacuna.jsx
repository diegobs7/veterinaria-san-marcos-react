import Parrafo from '../atoms/Parrafo';
import Boton from '../atoms/Boton';
import Badge from '../atoms/Badge';
import DatoResumen from './DatoResumen';
import { formatearFecha } from '../../utils/formatoClinico';

function ItemVacuna(props) {
    const v = props.vacuna;
    const vencida = props.hoy && v.fechaVencimiento < props.hoy;

    return (
        <li className="list-group-item">
            <div className="d-flex justify-content-between align-items-start gap-2">
                <Parrafo clasesExtras="fw-bold">
                    {v.nombre} {vencida && <Badge variante="secondary" texto="Vencida" />}
                </Parrafo>
                {props.onEliminar && (
                    <Boton
                        tipoBoton="button"
                        texto="Eliminar"
                        variante="outline-danger"
                        clasesExtras="btn-sm"
                        ariaLabel={`Eliminar la vacuna ${v.nombre}`}
                        onClick={() => props.onEliminar(v.id)}
                    />
                )}
            </div>
            <DatoResumen etiqueta="Aplicada:" valor={formatearFecha(v.fechaAplicacion)} />
            <DatoResumen etiqueta="Vence:" valor={formatearFecha(v.fechaVencimiento)} />
            {v.observacion && <DatoResumen etiqueta="Observación:" valor={v.observacion} />}
            <Parrafo clasesExtras="small text-secondary">Registrada por {v.registradaPor}</Parrafo>
        </li>
    );
}

export default ItemVacuna;
