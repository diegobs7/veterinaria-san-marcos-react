import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Subtitulo from '../atoms/Subtitulo';
import Parrafo from '../atoms/Parrafo';
import EtiquetaEspecie from '../atoms/EtiquetaEspecie';
import ItemConsulta from '../molecules/ItemConsulta';
import ItemVacuna from '../molecules/ItemVacuna';
import FormularioConsulta from './FormularioConsulta';
import FormularioVacuna from './FormularioVacuna';
import { hoyISO } from '../../utils/validaciones/ValidarClinica';

function HistorialClinico(props) {
    const { mascota, consultas, vacunas, puedeRegistrar } = props;
    const hoy = hoyISO();

    return (
        <div>
            <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                <Subtitulo nivel="h2" texto={mascota.nombre} clasesExtras="h3 text-primary m-0" />
                <EtiquetaEspecie especie={mascota.especie} />
            </div>

            {props.mensajeAccion && (
                <Parrafo clasesExtras="text-danger fw-bold mb-3">{props.mensajeAccion}</Parrafo>
            )}

            <Row className="g-4">
                <Col xs={12} lg={6}>
                    <section aria-label="Consultas">
                        <Subtitulo nivel="h3" texto="Consultas" clasesExtras="h5 mb-3" />
                        {puedeRegistrar && <FormularioConsulta onGuardar={props.onRegistrarConsulta} />}
                        {consultas.length === 0 ? (
                            <Parrafo clasesExtras="text-secondary">Aún no hay consultas registradas.</Parrafo>
                        ) : (
                            <ul className="list-group">
                                {consultas.map((c) => (
                                    <ItemConsulta key={c.id} consulta={c}
                                        onEliminar={puedeRegistrar ? props.onEliminarConsulta : undefined} />
                                ))}
                            </ul>
                        )}
                    </section>
                </Col>
                <Col xs={12} lg={6}>
                    <section aria-label="Vacunas">
                        <Subtitulo nivel="h3" texto="Vacunas" clasesExtras="h5 mb-3" />
                        {puedeRegistrar && <FormularioVacuna onGuardar={props.onRegistrarVacuna} />}
                        {vacunas.length === 0 ? (
                            <Parrafo clasesExtras="text-secondary">Aún no hay vacunas registradas.</Parrafo>
                        ) : (
                            <ul className="list-group">
                                {vacunas.map((v) => (
                                    <ItemVacuna key={v.id} vacuna={v} hoy={hoy}
                                        onEliminar={puedeRegistrar ? props.onEliminarVacuna : undefined} />
                                ))}
                            </ul>
                        )}
                    </section>
                </Col>
            </Row>
        </div>
    );
}

export default HistorialClinico;
