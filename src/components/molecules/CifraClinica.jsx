import Subtitulo from '../atoms/Subtitulo';
import Parrafo from '../atoms/Parrafo';

function CifraClinica(props) {
    return (
        <div className="text-center">
            <Subtitulo nivel="h3" texto={props.valor} clasesExtras="display-6 fw-bold titulo-clinica mb-0" />
            <Parrafo clasesExtras="text-muted small mb-0">{props.etiqueta}</Parrafo>
        </div>
    );
}

export default CifraClinica;