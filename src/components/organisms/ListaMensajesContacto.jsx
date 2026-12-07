import Subtitulo from '../atoms/Subtitulo';
import Parrafo from '../atoms/Parrafo';
import ItemMensajeContacto from '../molecules/ItemMensajeContacto';

function ListaMensajesContacto(props) {
    const mensajes = props.mensajes;

    return (
        <div className="card border-0 shadow-sm rounded-4 bg-white p-3 p-sm-4 h-100">
            <Subtitulo nivel="h3" texto="Mensajes de contacto" clasesExtras="h5 fw-bold mb-3" />

            {props.cargando ? (
                <Parrafo clasesExtras="text-muted mb-0">Cargando mensajes...</Parrafo>
            ) : !mensajes ? (
                <Parrafo clasesExtras="text-muted mb-0">No se pudo cargar la lista.</Parrafo>
            ) : mensajes.length === 0 ? (
                <Parrafo clasesExtras="text-muted mb-0">Aún no hay mensajes.</Parrafo>
            ) : (
                <ul className="list-group list-group-flush overflow-auto" style={{ maxHeight: '32rem' }}>
                    {mensajes.map((m) => (
                        <ItemMensajeContacto key={m.id} mensaje={m} />
                    ))}
                </ul>
            )}
        </div>
    );
}

export default ListaMensajesContacto;
