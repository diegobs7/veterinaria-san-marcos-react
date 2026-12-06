import Subtitulo from '../atoms/Subtitulo';
import Parrafo from '../atoms/Parrafo';
import { UBICACION_CLINICA, urlMapaIncrustado, urlMapaCompleto } from '../../utils/ubicacionClinica';

function MapaClinica() {
    return (
        <div className="row g-4 align-items-center">
            <div className="col-12 col-lg-4">
                <Subtitulo texto="Cómo llegar" clasesExtras="h3 mb-3" />
                <Parrafo clasesExtras="text-muted mb-2">📍 {UBICACION_CLINICA.referencia}</Parrafo>
                <Parrafo clasesExtras="text-muted mb-3">🕗 Lunes a domingo, de 8:00 a 22:00 hrs.</Parrafo>
                <a
                    className="btn btn-outline-primary btn-sm"
                    href={urlMapaCompleto(UBICACION_CLINICA)}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Ver mapa más grande
                </a>
            </div>
            <div className="col-12 col-lg-8">
                <div className="rounded-4 overflow-hidden shadow-sm border" style={{ height: '350px' }}>
                    <iframe
                        className="w-100 h-100 border-0"
                        title="Mapa con la ubicación de la Veterinaria San Marcos en Rancagua"
                        src={urlMapaIncrustado(UBICACION_CLINICA)}
                        loading="lazy"
                    />
                </div>
            </div>
        </div>
    );
}

export default MapaClinica;