import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import CampoFormulario from '../molecules/CampoFormulario';
import CampoSelector from '../molecules/CampoSelector';
import CampoTextArea from '../molecules/CampoTextArea';
import CampoRadio from '../molecules/CampoRadio';
import { ESPECIES } from '../../data/OpcionesReserva';

const SEXOS = [
    { valor: 'macho', texto: 'Macho' },
    { valor: 'hembra', texto: 'Hembra' },
];

const ESTERILIZADA = [
    { valor: 'si', texto: 'Sí' },
    { valor: 'no', texto: 'No' },
];

// Campos de una mascota: los usan el perfil del dueño y el registro de clientes del personal
function CamposMascota(props) {
    return (
        <Row className="g-3">
            <Col xs={12} md={6}>
                <CampoFormulario
                    id="nombre-mascota"
                    textoLabel="Nombre Mascota:"
                    placeholder="Nombre Mascota"
                    value={props.valores.nombreMascota}
                    onChange={props.onCambio('nombreMascota')}
                    error={props.errores.nombreMascota}
                    mensajeError={props.errores.nombreMascota}
                />
            </Col>
            <Col xs={12} md={6}>
                <CampoSelector
                    id="especie"
                    textoLabel="Especie:"
                    textoDefecto="Selecciona una especie"
                    opciones={ESPECIES}
                    value={props.valores.especie}
                    onChange={props.onCambio('especie')}
                    error={props.errores.especie}
                    mensajeError={props.errores.especie}
                />
            </Col>
            <Col xs={12} md={6}>
                <CampoFormulario
                    id="raza"
                    textoLabel="Raza:"
                    placeholder="Raza"
                    value={props.valores.raza}
                    onChange={props.onCambio('raza')}
                    error={props.errores.raza}
                    mensajeError={props.errores.raza}
                />
            </Col>
            <Col xs={12} md={6}>
                <CampoSelector
                    id="sexo"
                    textoLabel="Sexo:"
                    textoDefecto="Seleccionar una opción"
                    opciones={SEXOS}
                    value={props.valores.sexo}
                    onChange={props.onCambio('sexo')}
                    error={props.errores.sexo}
                    mensajeError={props.errores.sexo}
                />
            </Col>
            <Col xs={12} md={6}>
                <CampoFormulario
                    id="fecha-nacimiento"
                    textoLabel="Fecha de nacimiento:"
                    tipo="date"
                    value={props.valores.fechaNacimiento}
                    onChange={props.onCambio('fechaNacimiento')}
                    error={props.errores.fechaNacimiento}
                    mensajeError={props.errores.fechaNacimiento}
                />
            </Col>
            <Col xs={12} md={6}>
                <CampoRadio
                    name="esterilizada"
                    textoLabel="¿La mascota está esterilizada?"
                    opciones={ESTERILIZADA}
                    value={props.valores.esterilizada}
                    onChange={props.onCambio('esterilizada')}
                />
            </Col>
            <Col xs={12}>
                <CampoTextArea
                    id="comentario"
                    textoLabel="Comentario (Opcional):"
                    rows={2}
                    value={props.valores.comentario}
                    onChange={props.onCambio('comentario')}
                />
            </Col>
        </Row>
    );
}

export default CamposMascota;
