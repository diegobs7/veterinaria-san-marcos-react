import Subtitulo from '../atoms/Subtitulo';
import Parrafo from '../atoms/Parrafo';

function TarjetaValor(props) {
    return (
        <div className="card border-0 shadow-sm rounded-4 h-100 p-4">
            <span className="fs-1 mb-2" aria-hidden="true">{props.icono}</span>
            <Subtitulo nivel="h3" texto={props.titulo} clasesExtras="h5 titulo-clinica" />
            <Parrafo clasesExtras="text-secondary mb-0">{props.texto}</Parrafo>
        </div>
    );
}

export default TarjetaValor;