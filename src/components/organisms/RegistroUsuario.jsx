import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Subtitulo from '../atoms/Subtitulo';
import Parrafo from '../atoms/Parrafo';
import Boton from '../atoms/Boton';
import CampoFormulario from '../molecules/CampoFormulario';
import MensajeRegistro from '../molecules/MensajeRegistro';

function RegistroUsuario(props) {
    return (
        <form className="p-4 border rounded shadow-sm bg-light" noValidate onSubmit={props.manejarSubmit}>
            <Subtitulo nivel="h2" texto="Tus datos" clasesExtras="h4 text-primary mb-1" />
            <Parrafo clasesExtras="text-muted small mb-3">
                Después de registrarte podrás agregar a tu mascota desde tu perfil.
            </Parrafo>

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
                        textoLabel="Contraseña:"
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

            <div className={`mt-2 text-center fw-bold ${props.claseMensaje}`}>
                {props.mensajeRegistro}
            </div>

            <div className="d-grid col-12 col-md-6 mx-auto mt-3">
                <Boton tipoBoton="submit" texto="Registrar" variante="primary" deshabilitado={props.enviando} />
            </div>

            <MensajeRegistro
                ruta="/login"
                textoEnlace="Iniciar sesión aquí"
                textoPregunta="¿Ya tienes una cuenta? "
            />
        </form>
    );
}

export default RegistroUsuario;
