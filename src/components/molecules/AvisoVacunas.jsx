import Subtitulo from '../atoms/Subtitulo';
import Enlace from '../atoms/Enlace';
import { formatearFecha, textoVencimiento } from '../../utils/formatoClinico';

function AvisoVacunas(props) {
    if (!props.avisos || props.avisos.length === 0) return null;

    return (
        <section className="alert alert-warning mb-4" role="alert" aria-label="Vacunas por vencer">
            <Subtitulo nivel="h2" texto="Vacunas por vencer" clasesExtras="h5 alert-heading" />
            <ul className="mb-0 ps-3">
                {props.avisos.map((aviso) => (
                    <li key={aviso.id}>
                        <strong>{aviso.mascotaNombre}</strong>
                        {props.mostrarDueno && aviso.duenoNombre ? ` (dueño: ${aviso.duenoNombre})` : ''}
                        {`: ${aviso.nombre} ${textoVencimiento(aviso.diasRestantes)} (${formatearFecha(aviso.fechaVencimiento)}). `}
                        {props.rutaHistorial && (
                            <Enlace to={props.rutaHistorial(aviso.mascotaId)} texto="Ver historial" />
                        )}
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default AvisoVacunas;
