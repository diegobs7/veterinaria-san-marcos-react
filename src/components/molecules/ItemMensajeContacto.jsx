import Parrafo from '../atoms/Parrafo';

function ItemMensajeContacto(props) {
    const m = props.mensaje;

    return (
        <li className="list-group-item px-0">
            <div className="d-flex flex-column flex-sm-row justify-content-between gap-1">
                <span className="fw-bold text-break">{m.nombre}</span>
                <span className="text-muted small text-nowrap">{new Date(m.fecha).toLocaleString('es-CL')}</span>
            </div>
            <a href={`mailto:${m.correo}`} className="small text-break">{m.correo}</a>
            <Parrafo clasesExtras="mb-0 mt-2 text-break">{m.mensaje}</Parrafo>
        </li>
    );
}

export default ItemMensajeContacto;
