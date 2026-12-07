import Subtitulo from '../atoms/Subtitulo';
import Parrafo from '../atoms/Parrafo';
import Boton from '../atoms/Boton';
import MensajeRegistro from '../molecules/MensajeRegistro';
import CamposDueno from './CamposDueno';

function RegistroUsuario(props) {
    return (
        <form className="p-4 border rounded shadow-sm bg-light" noValidate onSubmit={props.manejarSubmit}>
            <Subtitulo nivel="h2" texto="Tus datos" clasesExtras="h4 text-primary mb-1" />
            <Parrafo clasesExtras="text-muted small mb-3">
                Después de registrarte podrás agregar a tu mascota desde tu perfil.
            </Parrafo>

            <CamposDueno
                valores={props.valores}
                errores={props.errores}
                onCambio={props.onCambio}
            />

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
