import Titulo from '../atoms/Titulo';
import FormularioPerfil from '../organisms/FormularioPerfil';
import ListaMascotasPerfil from '../organisms/ListaMascotasPerfil';
import AvisoVacunas from '../molecules/AvisoVacunas';

function TemplatePerfil(props) {
    return (
        <div className="container mt-5 mb-5">
            <Titulo texto="Mi perfil" />
            <div className="row justify-content-center">
                <div className="col-12 col-lg-9">
                    <FormularioPerfil
                        usuario={props.usuario}
                        valores={props.valores}
                        errores={props.errores}
                        onCambio={props.onCambio}
                        onCambioFoto={props.onCambioFoto}
                        mensajePerfil={props.mensajePerfil}
                        manejarSubmit={props.manejarSubmit}
                    />
                    <AvisoVacunas
                        avisos={props.avisosVacunas}
                        rutaHistorial={(mascotaId) => `/mascotas/${mascotaId}/historial`}
                    />
                    <ListaMascotasPerfil
                        mascotas={props.mascotas}
                        mostrarFormulario={props.mostrarFormularioMascota}
                        onAlternarFormulario={props.onAlternarFormularioMascota}
                        valoresMascota={props.valoresMascota}
                        erroresMascota={props.erroresMascota}
                        onCambioMascota={props.onCambioMascota}
                        manejarSubmitMascota={props.manejarSubmitMascota}
                        mensajeMascota={props.mensajeMascota}
                        mensajeMascotaEsError={props.mensajeMascotaEsError}
                    />
                </div>
            </div>
        </div>
    );
}

export default TemplatePerfil;