import Subtitulo from '../atoms/Subtitulo';
import Parrafo from '../atoms/Parrafo';

// Encabezado de las páginas del panel: alineado a la izquierda, igual que Solicitudes
function EncabezadoAdmin(props) {
    return (
        <div className="mb-4">
            <Subtitulo nivel="h2" texto={props.titulo} clasesExtras="h4 fw-bold text-dark mb-1" />
            {props.descripcion && (
                <Parrafo clasesExtras="text-muted mb-0">{props.descripcion}</Parrafo>
            )}
        </div>
    );
}

export default EncabezadoAdmin;