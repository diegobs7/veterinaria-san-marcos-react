import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import CampoFormulario from '../molecules/CampoFormulario';

// Campos de un dueño: los usan el registro público y el registro de clientes del personal
function CamposDueno(props) {
    return (
        <Row>
            <Col xs={12} md={6}>
                <CampoFormulario
                    id="nombre-completo"
                    textoLabel="Nombre Completo:"
                    placeholder="Nombre completo"
                    autoComplete="name"
                    value={props.valores.nombreCompleto}
                    onChange={props.onCambio('nombreCompleto')}
                    error={props.errores.nombreCompleto}
                    mensajeError={props.errores.nombreCompleto}
                />
            </Col>
            <Col xs={12} md={6}>
                <CampoFormulario
                    id="rut"
                    textoLabel="RUT:"
                    placeholder="xx.xxx.xxx-x"
                    value={props.valores.rut}
                    onChange={props.onCambio('rut')}
                    error={props.errores.rut}
                    mensajeError={props.errores.rut}
                />
            </Col>
            <Col xs={12} md={6}>
                <CampoFormulario
                    id="telefono"
                    textoLabel="Teléfono:"
                    placeholder="+569xxxxxxxx"
                    autoComplete="tel"
                    value={props.valores.telefono}
                    onChange={props.onCambio('telefono')}
                    error={props.errores.telefono}
                    mensajeError={props.errores.telefono}
                />
            </Col>
            <Col xs={12} md={6}>
                <CampoFormulario
                    id="correo"
                    textoLabel="Correo electrónico:"
                    tipo="email"
                    placeholder="correo@ejemplo.cl"
                    autoComplete="email"
                    value={props.valores.correo}
                    onChange={props.onCambio('correo')}
                    error={props.errores.correo}
                    mensajeError={props.errores.correo}
                />
            </Col>
            <Col xs={12} md={6}>
                <CampoFormulario
                    id="direccion"
                    textoLabel="Dirección:"
                    placeholder="Dirección"
                    autoComplete="street-address"
                    value={props.valores.direccion}
                    onChange={props.onCambio('direccion')}
                    error={props.errores.direccion}
                    mensajeError={props.errores.direccion}
                />
            </Col>
            <Col xs={12} md={6}>
                <CampoFormulario
                    id="contra"
                    textoLabel={props.textoContra || 'Contraseña:'}
                    tipo="password"
                    placeholder="Minimo 8 caracteres"
                    autoComplete="new-password"
                    value={props.valores.contra}
                    onChange={props.onCambio('contra')}
                    error={props.errores.contra}
                    mensajeError={props.errores.contra}
                />
            </Col>
        </Row>
    );
}

export default CamposDueno;
