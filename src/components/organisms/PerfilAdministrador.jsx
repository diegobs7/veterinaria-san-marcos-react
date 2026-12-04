import Subtitulo from '../atoms/Subtitulo';
import Enlace from '../atoms/Enlace';
import DatoResumen from '../molecules/DatoResumen';

function PerfilAdministrador(props) {
    return (
        <div className="card border-0 shadow-sm rounded-4 bg-white p-4 h-100">
            <Subtitulo nivel="h3" texto="Perfil del administrador" clasesExtras="h5 fw-bold mb-3" />
            <DatoResumen etiqueta="Nombre:" valor={props.nombre} />
            <DatoResumen etiqueta="Correo:" valor={props.correo} />
            <DatoResumen etiqueta="Rol activo:" valor={props.rol} />
            <DatoResumen etiqueta="Usuarios en sistema:" valor={props.totalUsuarios} />
            <div className="mt-3">
                <Enlace to="/perfil" texto="Editar mi perfil" clasesExtras="btn btn-outline-primary btn-sm" />
            </div>
        </div>
    );
}

export default PerfilAdministrador;