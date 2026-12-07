import Subtitulo from '../atoms/Subtitulo';
import Parrafo from '../atoms/Parrafo';
import Boton from '../atoms/Boton';
import CamposDueno from './CamposDueno';

function FormularioDuenoNuevo(props) {
    return (
        <form className="card border-0 shadow-sm rounded-4 bg-white p-3 p-sm-4" noValidate onSubmit={props.onEnviar}>
            <Subtitulo nivel="h3" texto="Datos del cliente" clasesExtras="h5 text-primary mb-1" />
            <Parrafo clasesExtras="text-muted small mb-3">
                Define una contraseña inicial y entrégasela al cliente para que pueda iniciar sesión.
            </Parrafo>

            <CamposDueno
                valores={props.valores}
                errores={props.errores}
                onCambio={props.onCambio}
                textoContra="Contraseña inicial:"
            />

            <div className="d-grid col-12 col-md-6 mx-auto mt-3">
                <Boton tipoBoton="submit" texto="Registrar cliente" variante="primary" deshabilitado={props.enviando} />
            </div>
        </form>
    );
}

export default FormularioDuenoNuevo;
